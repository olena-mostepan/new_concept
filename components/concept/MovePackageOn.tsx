"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { getBuilding } from "@/lib/concept/derive";
import { SERVICES, service, type ServiceId, type Workstream } from "@/lib/concept/model";
import { cn } from "@/lib/utils";
import { Banner, Button, Icon, focusRing } from "./ui";
import { OpsModal } from "./ops-asset/opsUi";
import { useConcept } from "./store";
import { useHrefs } from "./useHrefs";
import { useConceptI18n } from "./useConceptI18n";

/** The next service on this package's route that hasn't started. */
export function nextServiceOf(w: Workstream): ServiceId | undefined {
  const order = SERVICES.map((s) => s.id);
  const here = order.indexOf(w.service);
  return w.phases
    .filter((ph) => order.indexOf(ph.service) > here && ph.state === "planned")
    .sort((a, b) => order.indexOf(a.service) - order.indexOf(b.service))[0]?.service;
}

/** Live assets on the service's last step (e.g. Estimates · Decision): they can move on. */
export function readyToMoveOn(w: Workstream) {
  const last = service(w.service).steps.length - 1;
  return w.projects.filter((p) => !p.left && !p.dropped && p.step >= last && p.decision !== "no");
}

/** DS Input / Textarea: border-dark, hover black-4, focus a 2px black-7 border, no halo. */
const fieldClass =
  "w-full rounded-md border border-border-dark bg-bg-container px-3 p6 text-text-primary outline-none placeholder:text-text-tertiary hover:border-black-4 focus:border-2 focus:border-black-7 focus:px-[11px]";

/**
 * Ops: "Move to <service>" on a package whose assets finished the current service,
 * and its centred window (OpsModal, like End package).
 */
export function MovePackageOnButton({ w }: { w: Workstream }) {
  const { account, movePackageOn } = useConcept();
  const { t, words } = useConceptI18n();
  const hrefs = useHrefs();
  const router = useRouter();
  const to = nextServiceOf(w);
  const ready = readyToMoveOn(w);
  const live = w.projects.filter((p) => !p.left && !p.dropped);
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!to || !ready.length) return null;
  const toLabel = t(service(to).label);
  const fromLabel = t(service(w.service).label);
  const start = () => {
    setChosen(ready.map((p) => p.buildingId));
    setNote("");
    setOpen(true);
  };
  const close = () => setOpen(false);
  const save = () => {
    const id = movePackageOn(w.id, { to, buildingIds: chosen, note });
    setOpen(false);
    if (id) router.push(hrefs.workstream(id));
  };
  const toggle = (id: string, on: boolean) =>
    setChosen((list) => (on ? [...list, id] : list.filter((x) => x !== id)));
  const all = chosen.length === live.length;
  const staying = live.length - chosen.length;

  return (
    <>
      {/* Ellipsis: it opens a window first, like "End package…". */}
      <Button type="primary" size="large" onClick={start}>
        {t("Move to {0}…", toLabel)}
      </Button>
      {mounted &&
        createPortal(
          <OpsModal
            open={open}
            width={480}
            title={t("Move to {0}", toLabel)}
            subtitle={`${w.name} · ${fromLabel}`}
            onClose={close}
            footer={
              <div className="flex justify-end gap-2">
                <Button type="tertiary" size="large" onClick={close}>
                  {t("Cancel")}
                </Button>
                <Button type="primary" size="large" disabled={!chosen.length} onClick={save}>
                  {t("Move to {0}", toLabel)}
                </Button>
              </div>
            }
          >
            <div className="flex max-h-[70dvh] flex-col gap-4 overflow-y-auto px-6 py-5">
              <fieldset className="flex flex-col gap-2">
                <div className="mb-1 flex items-baseline justify-between gap-3">
                  <legend className="h9 text-text-title">
                    {t("Assets to move on")} · {chosen.length}
                  </legend>
                  <Button
                    type="link"
                    className="p7"
                    onClick={() => setChosen(chosen.length ? [] : ready.map((p) => p.buildingId))}
                  >
                    {chosen.length ? t("Clear") : t("Select all")}
                  </Button>
                </div>
                {ready.map((p) => {
                  const b = getBuilding(account, p.buildingId);
                  const on = chosen.includes(p.buildingId);
                  const line = [
                    b?.city,
                    p.estimate ? `€${p.estimate[0]}–${p.estimate[1]}k` : "",
                    p.decision === "go" ? t("Customer said go") : "",
                  ]
                    .filter(Boolean)
                    .join(" · ");
                  return (
                    <label
                      key={p.buildingId}
                      className={cn(
                        // CheckCard: padding 12, radius-md; selected 1.5px black-7, with a DS Checkbox.
                        "flex cursor-pointer items-start gap-3 rounded-md p-3",
                        on ? "border-[1.5px] border-black-7" : "border border-border-dark hover:bg-black-2",
                      )}
                    >
                      <input
                        type="checkbox"
                        className="peer sr-only"
                        checked={on}
                        onChange={(e) => toggle(p.buildingId, e.target.checked)}
                      />
                      <span
                        aria-hidden
                        className={cn(
                          "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] peer-focus-visible:shadow-focus",
                          on ? "border-black-7 bg-black-7 text-white" : "border-black-6 bg-white",
                        )}
                      >
                        {on && <Icon name="check" size={12} />}
                      </span>
                      <span className="min-w-0">
                        <span className="block h8 text-text-primary">{b?.name ?? p.buildingId}</span>
                        <span className="block p7 text-text-secondary">{line}</span>
                      </span>
                    </label>
                  );
                })}
              </fieldset>
              <label className="flex flex-col gap-1">
                <span className="h9 text-text-title">
                  {t("Note for the history")}{" "}
                  <span className="font-normal text-text-tertiary">{t("(optional)")}</span>
                </span>
                <textarea
                  className={cn(fieldClass, "min-h-[88px] resize-none py-2 focus:py-[7px]", focusRing)}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </label>
              {chosen.length > 0 && (
                <Banner
                  type="neutral"
                  title={
                    all
                      ? t("The package continues in {0} with every asset", toLabel)
                      : t("{0} moves on to {1}", `${chosen.length} ${chosen.length === 1 ? words.asset : words.assets}`, toLabel)
                  }
                >
                  {all
                    ? t("{0} ends here. Its history stays on this page.", fromLabel)
                    : t("{0} stay in {1}.", `${staying} ${staying === 1 ? words.asset : words.assets}`, fromLabel)}
                </Banner>
              )}
            </div>
          </OpsModal>,
          document.body,
        )}
    </>
  );
}
