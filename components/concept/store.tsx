"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ACCOUNTS } from "@/lib/concept/data";
import type {
  CustomerDeliveryPayload,
  CustomerProject,
} from "@/lib/customer/delivery/types";
import {
  HISTORY_TODAY,
  splitDeliveryId,
  writeDelivery,
} from "@/lib/concept/delivery";
import { checkPhases } from "@/lib/concept/derive";
import {
  SERVICES,
  TODAY,
  service,
  type Account,
  type Batch,
  type Building,
  type Doc,
  type Need,
  type ServiceId,
  type SolutionId,
  type Workstream,
} from "@/lib/concept/model";
import {
  LANG_STORAGE_KEY,
  localizeData,
  type Lang,
} from "@/lib/concept/i18n";
import { usePathname } from "next/navigation";
import { isCustomerPath } from "./hrefs";
import { nPackages, WORDS } from "@/lib/concept/words";
import type { AssetCheckBundle } from "@/lib/concept/checks";
import {
  ensureOpsData,
  getBundle,
  startEstimates as startEstimatesMut,
} from "@/lib/concept/opsMutations";

/**
 * Prototype state: both accounts, the selected one, and the few writes ops and
 * customers can make. Kept in memory — a reload resets the example data.
 */
interface Store {
  accounts: Account[];
  account: Account;
  lang: Lang;
  setLang: (lang: Lang) => void;
  setAccountId: (id: string) => void;
  createBatch: (input: {
    name: string;
    goal: string;
    buildingIds: string[];
    route: ServiceId[];
    target?: string;
  }) => string;
  addBuilding: (input: Omit<Building, "id">) => string;
  updateBatch: (
    batchId: string,
    patch: Partial<Pick<Batch, "name" | "goal" | "target" | "buildingIds">>,
  ) => void;
  addWorkstreams: (input: {
    batchId: string;
    solution: SolutionId;
    services: Array<{ service: ServiceId; name: string }>;
    buildingIds: string[];
    lead: string;
    needs: Need[];
    documents: Doc[];
  }) => string[];
  updateWorkstream: (
    workstreamId: string,
    patch: {
      name: string;
      service: ServiceId;
      solution: SolutionId;
      buildingIds: string[];
      lead: string;
      needs: Need[];
      documents: Doc[];
    },
  ) => void;
  removeWorkstream: (workstreamId: string) => void;
  /** Ops: end a live package (supplier outside CQuel, or not going ahead). */
  endPackage: (
    workstreamId: string,
    ending: NonNullable<Workstream["ending"]>,
  ) => void;
  setPlanState: (batchId: string, state: Batch["planState"]) => void;
  agreePlan: (batchId: string) => void;
  /** Ops: move assets that finished a service on to the next one. Returns the new package's id. */
  movePackageOn: (
    workstreamId: string,
    move: { to: ServiceId; buildingIds: string[]; note?: string },
  ) => string | undefined;
  decide: (
    workstreamId: string,
    buildingId: string,
    choice: "go" | "no",
  ) => void;
  agreeScope: (workstreamId: string, buildingId: string) => void;
  saveDelivery: (next: CustomerDeliveryPayload | CustomerProject) => void;
  patchOpsBundle: (
    packageId: string,
    buildingId: string,
    fn: (bundle: AssetCheckBundle, account: Account) => void,
  ) => void;
  startEstimatesForAssets: (packageId: string, buildingIds: string[]) => void;
  markOpsUpdated: (packageId: string, buildingId: string, on: boolean) => void;
}

const Ctx = createContext<Store | null>(null);
const KEY = "concept-account";
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));

export function ConceptStoreProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>(() => clone(ACCOUNTS));
  const [accountId, setId] = useState(ACCOUNTS[0].id);
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get("account");
      const saved = fromUrl ?? window.localStorage.getItem(KEY);
      if (saved && ACCOUNTS.some((a) => a.id === saved)) setId(saved);
      const langParam = params.get("lang");
      const langSaved = window.localStorage.getItem(LANG_STORAGE_KEY);
      const nextLang: Lang =
        langParam === "de" || langParam === "en"
          ? langParam
          : langSaved === "de"
            ? "de"
            : "en";
      setLangState(nextLang);
      document.documentElement.lang = nextLang;
    } catch {}
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {}
    document.documentElement.lang = next;
  };

  useEffect(() => {
    const current =
      accounts.find((item) => item.id === accountId) ?? accounts[0];
    checkPhases(current);
  }, [accounts, accountId]);

  const setAccountId = (id: string) => {
    setId(id);
    try {
      window.localStorage.setItem(KEY, id);
    } catch {}
  };

  const update = (fn: (a: Account) => void) =>
    setAccounts((all) =>
      all.map((a) => {
        if (a.id !== accountId) return a;
        const next = clone(a);
        fn(next);
        return next;
      }),
    );

  const today = TODAY.split(" ").slice(0, 2).join(" ");
  const account = accounts.find((a) => a.id === accountId) ?? accounts[0];

  const store: Store = {
    accounts,
    account,
    lang,
    setLang,
    setAccountId,
    createBatch: ({ name, goal, buildingIds, route, target }) => {
      const id = `batch-${Date.now().toString(36)}`;
      update((a) => {
        a.batches.push({
          id,
          name,
          goal,
          buildingIds,
          route,
          target: target || undefined,
          planState: "draft",
          createdOn: TODAY,
        });
        a.activity.unshift({
          date: today,
          title: "Batch created",
          text: `${buildingIds.length} ${buildingIds.length === 1 ? "property" : "properties"}`,
          batchId: id,
        });
      });
      return id;
    },
    addBuilding: (input) => {
      const id = `p-${Date.now().toString(36)}`;
      update((a) => {
        a.buildings.push({ id, ...input });
      });
      return id;
    },
    updateBatch: (batchId, patch) =>
      update((a) => {
        const b = a.batches.find((x) => x.id === batchId);
        if (!b) return;
        Object.assign(b, patch);
      }),
    addWorkstreams: ({
      batchId,
      solution,
      services: chosen,
      buildingIds,
      lead,
      needs,
      documents,
    }) => {
      const ids = chosen.map(
        (item) => `ws-${Date.now().toString(36)}-${item.service}`,
      );
      update((a) => {
        const b = a.batches.find((x) => x.id === batchId);
        if (!b) return;
        chosen.forEach((item, index) => {
          if (!b.route.includes(item.service)) {
            b.route = SERVICES.map((s) => s.id).filter(
              (id) => b.route.includes(id) || id === item.service,
            );
          }
          const open = needs.filter((need) => need.label.trim());
          const ws: Workstream = {
            id: ids[index],
            batchId,
            name: item.name,
            service: item.service,
            solution,
            owner: open.length ? "you" : "cquel",
            proposed: b.planState !== "live",
            startedOn: TODAY,
            now: "",
            needs: open.map((need) => ({
              label: need.label.trim(),
              why: "",
              owner: "you",
              since: TODAY,
            })),
            documents: documents.map((doc) => ({ ...doc })),
            projects: buildingIds.map((buildingId) => ({
              buildingId,
              step: 0,
            })),
            phases:
              b.planState === "live"
                ? [{ service: item.service, state: "now", startedOn: TODAY }]
                : [{ service: item.service, state: "planned" }],
            lead,
          };
          a.workstreams.push(ws);
          a.activity.unshift({
            date: today,
            title: `${WORDS.Package} added`,
            text: `${ws.name}, ${service(ws.service).label}, ${buildingIds.length} ${buildingIds.length === 1 ? "property" : "properties"}`,
            batchId,
          });
        });
      });
      return ids;
    },
    updateWorkstream: (workstreamId, patch) =>
      update((a) => {
        const w = a.workstreams.find((item) => item.id === workstreamId);
        const b = w && a.batches.find((item) => item.id === w.batchId);
        if (!w || !b) return;
        if (!b.route.includes(patch.service)) {
          b.route = SERVICES.map((s) => s.id).filter(
            (id) => b.route.includes(id) || id === patch.service,
          );
        }
        const kept = new Set(patch.buildingIds);
        const previous = w.service;
        w.name = patch.name;
        w.service = patch.service;
        const phase = w.phases.find((item) => item.service === previous);
        if (phase) phase.service = patch.service;
        w.phases.sort(
          (a, b) =>
            SERVICES.findIndex((item) => item.id === a.service) -
            SERVICES.findIndex((item) => item.id === b.service),
        );
        w.solution = patch.solution;
        w.lead = patch.lead;
        w.needs = patch.needs
          .filter((need) => need.label.trim())
          .map((need) => ({
            label: need.label.trim(),
            why: need.why,
            owner: "you" as const,
            since: need.since || TODAY,
          }));
        w.documents = patch.documents;
        w.owner = w.needs.some((need) => !need.received)
          ? "you"
          : w.owner === "you"
            ? "cquel"
            : w.owner;
        w.projects = [
          ...w.projects.filter((project) => kept.has(project.buildingId)),
          ...patch.buildingIds
            .filter(
              (id) => !w.projects.some((project) => project.buildingId === id),
            )
            .map((buildingId) => ({ buildingId, step: 0 })),
        ];
      }),
    endPackage: (workstreamId, ending) =>
      update((a) => {
        const w = a.workstreams.find((x) => x.id === workstreamId);
        if (!w) return;
        w.ending = ending;
        w.owner = "done";
        w.needs = [];
        const title =
          ending.kind === "outside"
            ? "Package ended · supplier outside CQuel"
            : "Package ended · not going ahead";
        const day = ending.on.split(" ").slice(0, 2).join(" ");
        w.activity = [
          { date: day, title, text: ending.reason ?? "" },
          ...(w.activity ?? []),
        ];
      }),
    removeWorkstream: (workstreamId) =>
      update((a) => {
        a.workstreams = a.workstreams.filter(
          (item) => item.id !== workstreamId,
        );
      }),
    setPlanState: (batchId, state) =>
      update((a) => {
        const b = a.batches.find((x) => x.id === batchId)!;
        b.planState = state;
        if (state === "proposed") {
          b.planProposed = TODAY;
          a.activity.unshift({
            date: today,
            title: "Plan proposed",
            text: (() => {
              const n = a.workstreams.filter(
                (w) => w.batchId === batchId,
              ).length;
              return `${nPackages(n)} planned for ${b.name}.`;
            })(),
            batchId,
          });
        }
        if (state === "agreed") b.planAgreed = TODAY;
      }),
    decide: (workstreamId, buildingId, choice) =>
      update((a) => {
        const w = a.workstreams.find((x) => x.id === workstreamId);
        const row = w?.projects.find((x) => x.buildingId === buildingId);
        if (!w || !row || row.decision !== "waiting") return;
        const decisionStep = service(w.service).steps.indexOf("Decision");
        row.decision = choice;
        row.decidedOn = TODAY;
        if (decisionStep >= 0) row.step = decisionStep;
      }),
    agreeScope: (workstreamId, buildingId) =>
      update((a) => {
        const w = a.workstreams.find((x) => x.id === workstreamId);
        const row = w?.projects.find((x) => x.buildingId === buildingId);
        if (!w || !row || row.decision !== "waiting") return;
        const agreed = service(w.service).steps.indexOf("Scope agreed");
        row.decision = "go";
        row.decidedOn = TODAY;
        row.gap = undefined;
        if (agreed >= 0) row.step = agreed;
        if (agreed >= 0 && w.projects.every((p) => p.step === agreed)) {
          w.owner = "done";
          w.completedOn = TODAY;
        }
      }),
    saveDelivery: (next) =>
      update((a) => {
        const projects = "projects" in next ? next.projects : [next];
        for (const project of projects) {
          const parts = splitDeliveryId(project.id);
          const w =
            parts &&
            a.workstreams.find((item) => item.id === parts.workstreamId);
          const row = w?.projects.find(
            (item) => item.buildingId === parts?.buildingId,
          );
          if (!w || !row || !parts) continue;
          const added = writeDelivery(row, project);
          if (added)
            row.history = [
              { event: added.event, detail: "Confirmed.", date: HISTORY_TODAY },
              ...(row.history ?? []),
            ];
        }
      }),
    patchOpsBundle: (packageId, buildingId, fn) =>
      update((a) => {
        ensureOpsData(a, packageId);
        if (!a.opsAssetData![packageId]![buildingId]) return;
        let bundle = a.opsAssetData![packageId]![buildingId];
        bundle = JSON.parse(JSON.stringify(bundle));
        a.opsAssetData![packageId]![buildingId] = bundle;
        fn(bundle, a);
      }),
    startEstimatesForAssets: (packageId, buildingIds) =>
      update((a) => {
        const w = a.workstreams.find((item) => item.id === packageId);
        if (!w) return;
        startEstimatesMut(a, w, buildingIds);
      }),
    markOpsUpdated: (packageId, buildingId, on) =>
      update((a) => {
        if (!a.opsUpdatedAssets) a.opsUpdatedAssets = {};
        if (!a.opsUpdatedAssets[packageId]) a.opsUpdatedAssets[packageId] = [];
        const list = a.opsUpdatedAssets[packageId];
        if (on && !list.includes(buildingId)) list.push(buildingId);
        if (!on) a.opsUpdatedAssets[packageId] = list.filter((id) => id !== buildingId);
      }),
    movePackageOn: (workstreamId, { to, buildingIds, note }) => {
      const id = `ws-${Date.now().toString(36)}-${to}`;
      const chosen = new Set(buildingIds);
      update((a) => {
        const w = a.workstreams.find((x) => x.id === workstreamId);
        if (!w || !chosen.size) return;
        const reason = note?.trim() || undefined;
        const all = w.projects.filter((p) => !p.left && !p.dropped).every((p) => chosen.has(p.buildingId));
        // The new package: same name and solution, the next service now, earlier ones done.
        const order = SERVICES.map((s) => s.id);
        const next: Workstream = {
          id,
          batchId: w.batchId,
          name: w.name,
          service: to,
          solution: w.solution,
          owner: "cquel",
          now: "",
          startedOn: TODAY,
          needs: [],
          documents: [],
          lead: w.lead,
          from: { workstreamId: w.id, kind: "continued", on: TODAY, ...(reason ? { reason } : {}) },
          phases: w.phases.map((ph) => {
            const i = order.indexOf(ph.service);
            if (ph.service === to) return { service: ph.service, state: "now" as const, startedOn: TODAY };
            if (i < order.indexOf(to)) return { ...ph, state: "done" as const, completedOn: ph.completedOn ?? TODAY };
            return { service: ph.service, state: "planned" as const };
          }),
          projects: w.projects
            .filter((p) => chosen.has(p.buildingId))
            .map((p) => ({ buildingId: p.buildingId, step: 0, joined: { on: TODAY, from: w.id } })),
          activity: [
            { date: today, title: `Moved on from ${service(w.service).label}`, text: reason ?? `${chosen.size} ${chosen.size === 1 ? "asset" : "assets"}` },
          ],
        };
        a.workstreams.push(next);
        // The source: moved assets leave for the new package; when all went, the package ends as "continued".
        w.projects = w.projects.map((p) =>
          chosen.has(p.buildingId) ? { ...p, left: { kind: "continued" as const, to: id, on: TODAY, ...(reason ? { reason } : {}) } } : p,
        );
        if (all) {
          w.ending = { kind: "continued", to: id, on: TODAY, ...(reason ? { reason } : {}) };
          w.owner = "done";
          w.completedOn = TODAY;
          const ph = w.phases.find((x) => x.service === w.service);
          if (ph) {
            ph.state = "done";
            ph.completedOn = TODAY;
          }
        }
        w.activity = [
          { date: today, title: `Moved on to ${service(to).label}`, text: reason ?? `${chosen.size} ${chosen.size === 1 ? "asset" : "assets"}` },
          ...(w.activity ?? []),
        ];
      });
      return id;
    },
    agreePlan: (batchId) =>
      update((a) => {
        const b = a.batches.find((x) => x.id === batchId)!;
        b.planState = "live";
        if (!b.planAgreed) b.planAgreed = TODAY;
        b.planLive = TODAY;
        a.workstreams
          // Optional packages (e.g. EV charging) stay proposed: the customer decides on them later.
          .filter((w) => w.batchId === batchId && w.proposed && !(w.optional ?? /\(optional\)/i.test(w.name)))
          .forEach((w) => {
            w.proposed = false;
            w.startedOn = TODAY;
            const phase = w.phases.find((item) => item.service === w.service);
            if (phase) {
              phase.state = "now";
              phase.startedOn = TODAY;
            }
            w.owner = w.needs.some((n) => !n.received && n.owner === "you")
              ? "you"
              : "cquel";
            const open = w.needs.find((n) => !n.received);
            w.now = open?.label ?? "Estimates in progress";
          });
      }),
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useConcept() {
  const s = useContext(Ctx);
  const path = usePathname() ?? "";
  // Customer version in German: the example data reads in German too.
  const german = Boolean(s && s.lang === "de" && isCustomerPath(path));
  const account = useMemo(
    () => (s && german ? localizeData(s.account, "de") : s?.account),
    [s?.account, german],
  );
  if (!s) throw new Error("useConcept outside ConceptStoreProvider");
  return german && account ? { ...s, account } : s;
}
