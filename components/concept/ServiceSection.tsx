"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  SOLUTIONS,
  service,
  type ServiceId,
  type SolutionId,
  type Workstream,
} from "@/lib/concept/model";
import {
  activeProjects,
  asPhase,
  assetMatchLine,
  assetMatchNames,
  byRecentChange,
  customerBatches,
  historyInService,
  isClosed,
  nextParts,
  noun,
  phaseOutcome,
  presentedTotal,
  priceLine,
  splitLine,
  suppliersLine,
  surveyLine,
  type PhaseRef,
} from "@/lib/concept/derive";
import { cn } from "@/lib/utils";
import {
  Icon,
  ChangedMark,
  ClearFilters,
  FilterBar,
  FilterField,
  FilterSearch,
  FilterSelect,
  PageHeader,
  YourActionOnly,
  groupTitle,
  ResponsibilityPill,
  tableRowNameCellClass,
  tableRowShellClass,
} from "./ui";
import { useHrefs } from "./useHrefs";
import { nProjects } from "@/lib/concept/words";
import { useConcept } from "./store";
import { useConceptI18n } from "./useConceptI18n";
import type { Lang } from "@/lib/concept/i18n";
import { SurveysTab } from "./SurveysTab";

const rowGrid = {
  gridTemplateColumns:
    "minmax(0,1.2fr) minmax(0,1fr) minmax(0,0.8fr) minmax(0,1.2fr) 120px 16px",
};

function serviceColumn(serviceId: ServiceId, w: Workstream, lang: Lang) {
  if (serviceId === "scoping") return splitLine(surveyLine(w));
  if (serviceId === "tendering") return splitLine(suppliersLine(w));
  if (serviceId === "contracting") return splitLine(priceLine(w));
  const estimate = presentedTotal(w, lang);
  return {
    main: estimate.count ? estimate.text : "—",
    detail: nProjects(activeProjects(w).length, lang),
  };
}

function matches(
  account: ReturnType<typeof useConcept>["account"],
  w: Workstream,
  projects: Workstream["projects"],
  batch: string,
  solution: string,
  supplier: string,
  needle: string,
) {
  if (batch && w.batchId !== batch) return false;
  if (solution && w.solution !== solution) return false;
  if (supplier && w.supplier !== supplier) return false;
  const hits = assetMatchNames(account, projects, needle);
  return hits === null || hits.length > 0;
}

export function ServiceSection({ serviceId }: { serviceId: ServiceId }) {
  const hrefs = useHrefs();
  const { account } = useConcept();
  const { lang, t, words } = useConceptI18n();
  const router = useRouter();
  const params = useSearchParams();
  const def = service(serviceId);
  const surveys = serviceId === "scoping" && params.get("tab") === "surveys";
  const q = params.get("q") ?? "";
  const batch = params.get("batch") ?? "";
  const solution = params.get("solution") ?? "";
  const responsibility = params.get("responsibility") === "you" ? "you" : "";
  const supplier = params.get("supplier") ?? "";

  const write = (next: Record<string, string>) => {
    const sp = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(next)) {
      if (value) sp.set(key, value);
      else sp.delete(key);
    }
    const query = sp.toString();
    router.replace(
      query ? `${hrefs.service(serviceId)}?${query}` : hrefs.service(serviceId),
    );
  };

  const batches = customerBatches(account);
  const needle = q.trim().toLowerCase();
  const liveAll = account.workstreams.filter(
    (w) =>
      !isClosed(w) &&
      w.service === serviceId &&
      !w.proposed &&
      w.owner !== "done",
  );
  const pastAll = historyInService(account, serviceId);
  const keep = (w: Workstream, projects: Workstream["projects"]) =>
    matches(account, w, projects, batch, solution, supplier, needle);
  const live = liveAll.filter((w) => keep(w, w.projects));
  const past = pastAll.filter((row) =>
    keep(
      row.workstream,
      row.phase.projects?.length ? row.phase.projects : row.workstream.projects,
    ),
  );
  const liveShown =
    responsibility === "you" ? live.filter((w) => w.owner === "you") : live;
  const pastShown = responsibility === "you" ? [] : past;
  const decision =
    serviceId === "assessing"
      ? liveShown.filter(
          (w) =>
            w.owner === "you" &&
            w.projects.some((p) => p.decision === "waiting"),
        )
      : liveShown.filter((w) => w.owner === "you");
  const progress = liveShown.filter((w) => !decision.includes(w));
  const groups: Array<{
    id: string;
    title: string;
    rows: Workstream[];
    past: PhaseRef[];
    outcome: boolean;
  }> = [
    {
      id: "decision",
      title:
        serviceId === "scoping"
          ? t("Needs your input")
          : t("Needs your decision"),
      rows: byRecentChange(decision),
      past: [],
      outcome: false,
    },
    {
      id: "progress",
      title: t("In progress"),
      rows: byRecentChange(progress),
      past: [],
      outcome: false,
    },
    {
      id: "passed",
      title: t("Passed through"),
      rows: [],
      past: pastShown,
      outcome: true,
    },
  ];
  const filtering = Boolean(
    q || batch || solution || responsibility || supplier,
  );
  const optionSource = [...liveAll, ...pastAll.map((row) => row.workstream)];
  const solutions = [...new Set(optionSource.map((w) => w.solution))];
  const suppliers = [
    ...new Set(
      optionSource
        .map((w) => w.supplier)
        .filter((name): name is string => Boolean(name)),
    ),
  ];
  const visitTotal = account.workstreams.reduce(
    (n, w) =>
      n + w.projects.filter((p) => p.visit && p.visit.state !== "skip").length,
    0,
  );
  const listed = liveAll.length + pastAll.length;

  return (
    <>
      <PageHeader
        title={t(def.label)}
        changedKey
      />
      {serviceId === "scoping" && (
        <div className="mt-4 flex gap-6 border-b border-border-light">
          <button
            type="button"
            onClick={() =>
              write({
                tab: "",
                q: "",
                batch: "",
                solution: "",
                responsibility: "",
                service: "",
                status: "",
                state: "",
              })
            }
            className={`-mb-px border-b-2 pb-2 p6 ${surveys ? "border-transparent text-text-secondary" : "border-brand-6 text-text-primary"}`}
          >
            {words.Packages} ({listed})
          </button>
          <button
            type="button"
            onClick={() =>
              write({
                tab: "surveys",
                q: "",
                batch: "",
                solution: "",
                responsibility: "",
                service: "",
                status: "",
                state: "",
              })
            }
            className={`-mb-px border-b-2 pb-2 p6 ${surveys ? "border-brand-6 text-text-primary" : "border-transparent text-text-secondary"}`}
          >
            {t("Surveys")} ({visitTotal})
          </button>
        </div>
      )}
      {serviceId === "tendering" && (
        <div className="mt-4 flex gap-6 border-b border-border-light">
          <span className="-mb-px border-b-2 border-brand-6 pb-2 p6 text-text-primary">
            {words.Packages} ({listed})
          </span>
          <span
            className="-mb-px cursor-default border-b-2 border-transparent pb-2 p6 text-text-secondary"
            aria-disabled="true"
          >
            {t("Briefs")} ({listed})
          </span>
        </div>
      )}
      {surveys ? (
        <div className="mt-6">
          <SurveysTab />
        </div>
      ) : (
        <>
          <FilterBar selects={serviceId === "contracting" ? 3 : 2}>
            <FilterField label={t("Search")}>
              <FilterSearch
                value={q}
                onChange={(value) => write({ q: value })}
                placeholder={t("Address or city")}
              />
            </FilterField>
            <FilterField label={t("Programme")}>
              <FilterSelect
                label={t("Programme")}
                value={batch}
                onChange={(value) => write({ batch: value })}
              >
                <option value="">{t("All programmes")}</option>
                {batches
                  .filter((b) => optionSource.some((w) => w.batchId === b.id))
                  .map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
              </FilterSelect>
            </FilterField>
            <FilterField label={t("Solution")}>
              <FilterSelect
                label={t("Solution")}
                value={solution}
                onChange={(value) => write({ solution: value })}
              >
                <option value="">{t("All solutions")}</option>
                {solutions.map((id) => (
                  <option key={id} value={id}>
                    {t(SOLUTIONS[id as SolutionId])}
                  </option>
                ))}
              </FilterSelect>
            </FilterField>
            {serviceId === "contracting" && (
              <FilterField label={t("Supplier")}>
                <FilterSelect
                  label={t("Supplier")}
                  value={supplier}
                  onChange={(value) => write({ supplier: value })}
                >
                  <option value="">{t("All suppliers")}</option>
                  {suppliers.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </FilterSelect>
              </FilterField>
            )}
            <YourActionOnly
              checked={responsibility === "you"}
              onChange={(checked) =>
                write({ responsibility: checked ? "you" : "" })
              }
            />
            {filtering && (
              <ClearFilters
                onClick={() =>
                  write({
                    q: "",
                    batch: "",
                    solution: "",
                    responsibility: "",
                    supplier: "",
                    state: "",
                  })
                }
              />
            )}
          </FilterBar>
          <div className="space-y-6">
            {groups.map((group) => {
              const count = group.outcome
                ? group.past.length
                : group.rows.length;
              if (!count) return null;
              return (
                <section
                  key={group.id}
                  className="overflow-hidden rounded-lg border border-border-dark bg-white"
                >
                  <header
                    className="border-b border-border-light py-4 pl-8 pr-6"
                  >
                    <h2 className={groupTitle}>
                      {group.title}{" "}
                      <span className="p6 text-text-tertiary">{count}</span>
                    </h2>
                  </header>
                  <div className="overflow-x-auto">
                    <div className="min-w-[760px]">
                      <div
                        className="grid items-center gap-x-6 border-b border-border-light py-2.5 pl-8 pr-6"
                        style={rowGrid}
                      >
                        <span className="s3 text-text-tertiary">
                          {words.Package}
                        </span>
                        <span className="s3 text-text-tertiary">
                          {t("Programme")}
                        </span>
                        <span className="s3 text-text-tertiary">
                          {serviceId === "scoping"
                            ? t("Surveys")
                            : serviceId === "tendering"
                              ? t("Suppliers")
                              : serviceId === "contracting"
                                ? t("Price")
                                : t("Estimate")}
                        </span>
                        <span className="s3 text-text-tertiary">
                          {group.outcome ? t("Outcome") : t("Next step")}
                        </span>
                        <span />
                        <span />
                      </div>
                      {group.outcome
                        ? group.past.map((row) => (
                            <ServiceRow
                              key={row.workstream.id}
                              account={account}
                              w={asPhase(row.workstream, row.phase)}
                              source={row.workstream}
                              serviceId={serviceId}
                              past
                              needle={needle}
                              outcome={phaseOutcome(
                                serviceId,
                                row.workstream,
                                row.phase,
                              )}
                            />
                          ))
                        : group.rows.map((w) => (
                            <ServiceRow
                              key={w.id}
                              account={account}
                              w={w}
                              source={w}
                              serviceId={serviceId}
                              needle={needle}
                            />
                          ))}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

function ServiceRow({
  account,
  w,
  source,
  serviceId,
  past,
  needle,
  outcome,
}: {
  account: ReturnType<typeof useConcept>["account"];
  w: Workstream;
  source: Workstream;
  serviceId: ServiceId;
  past?: boolean;
  needle: string;
  outcome?: { main: string; detail: string };
}) {
  const hrefs = useHrefs();
  const b = account.batches.find((item) => item.id === source.batchId);
  const { lang } = useConceptI18n();
  const column = serviceColumn(serviceId, w, lang);
  const parts = outcome ?? nextParts(source, lang);
  const muted = past ? "text-text-tertiary" : "text-text-primary";
  const yours = !past && source.owner === "you";
  const workstreamHref = hrefs.workstream(source.id, "service");
  return (
    <div
      className={cn(
        "relative grid items-center gap-x-6 border-t border-border-light py-3.5 pl-8 pr-6",
        tableRowShellClass,
      )}
      style={rowGrid}
    >
      <Link
        href={workstreamHref}
        className={cn(
          "relative z-10 min-w-0 h8 outline-none",
          tableRowNameCellClass,
          past ? "text-text-tertiary" : "text-text-title",
        )}
      >
        {past ? (
          source.name
        ) : (
          <ChangedMark w={source}>{source.name}</ChangedMark>
        )}
        {(() => {
          const hits = assetMatchNames(account, w.projects, needle);
          if (!hits?.length) return null;
          return (
            <span className="mt-0.5 block p7 text-text-secondary">
              {assetMatchLine(hits)}
            </span>
          );
        })()}
      </Link>
      {b ? (
        <Link
          href={hrefs.batch(b.id)}
          className={cn(
            "relative z-10 min-w-0 truncate p6 underline underline-offset-[3px] decoration-border-dark outline-none",
            muted,
          )}
        >
          {b.name}
        </Link>
      ) : (
        <p className={`min-w-0 p6 ${muted}`}>—</p>
      )}
      <div className="pointer-events-none min-w-0">
        <p className={`p6 ${muted}`}>{column.main}</p>
        {column.detail && (
          <p className="mt-0.5 p7 text-text-tertiary">{column.detail}</p>
        )}
      </div>
      <div className="pointer-events-none min-w-0">
        <p
          className={
            past
              ? "p6 text-text-tertiary"
              : yours
                ? "h8 text-text-primary"
                : "p6 text-text-primary"
          }
        >
          {parts.main}
        </p>
        {parts.detail && (
          <p className="mt-0.5 p7 text-text-tertiary">{parts.detail}</p>
        )}
      </div>
      <div className="pointer-events-none flex justify-end">
        {yours && <ResponsibilityPill owner="you" />}
      </div>
      <Icon name="chevron-right" size={16} className="pointer-events-none text-text-tertiary" />
    </div>
  );
}
