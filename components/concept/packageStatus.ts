import { service, type ServiceId, type Workstream } from "@/lib/concept/model";
import { closedOnDate, isClosed, isCompleted, short } from "@/lib/concept/derive";
import { t, type Lang } from "@/lib/concept/i18n";
import { offersIn } from "./TenderWorkstream";

export type PackageTabId =
  | "estimates"
  | "survey"
  | "brief"
  | "tender-results"
  | "contract"
  | "delivery";

export function packageStatusService(w: Workstream): ServiceId {
  if (w.ending) return w.service;
  if (isClosed(w)) {
    const last = w.phases[w.phases.length - 1];
    return last?.service ?? w.service;
  }
  if (isCompleted(w)) return "delivery";
  return w.service;
}

export function packagePrimaryTab(w: Workstream): PackageTabId {
  if (isCompleted(w)) return "delivery";
  switch (w.service) {
    case "assessing":
      return "estimates";
    case "scoping":
      return "survey";
    case "tendering": {
      const received = offersIn(w.tender?.offers);
      return received > 0 ? "tender-results" : "brief";
    }
    case "contracting":
      return "contract";
    case "delivery":
      return "delivery";
  }
}

const CTA: Record<
  ServiceId,
  { label: string; tab: PackageTabId }
> = {
  assessing: { label: "See estimates", tab: "estimates" },
  scoping: { label: "See scope", tab: "survey" },
  tendering: { label: "See offers", tab: "tender-results" },
  contracting: { label: "See contract", tab: "contract" },
  delivery: { label: "See delivery", tab: "delivery" },
};

export function packageStatusCta(w: Workstream, lang: Lang = "en") {
  const sid = packageStatusService(w);
  const base = CTA[sid];
  const tab = sid === "tendering" ? packagePrimaryTab(w) : base.tab;
  return { label: t(lang, base.label), tab };
}

export function packageStatusHeadline(
  w: Workstream,
  lang: Lang = "en",
  _continuedTo?: Workstream,
) {
  // Every closed package reads the same: "This package is / Closed · date".
  const closedOn = closedOnDate(w);
  if (isClosed(w) && closedOn) {
    return {
      lead: t(lang, "This package is"),
      name: t(lang, "Closed · {0}", short(closedOn, lang)),
    };
  }
  if (isCompleted(w)) {
    return {
      lead: t(lang, "This package is complete"),
      name: null as string | null,
    };
  }
  return {
    lead: t(lang, "This package is in"),
    name: t(lang, service(w.service).label),
  };
}

export function assetStatusHeadline(w: Workstream, lang: Lang = "en") {
  if (isCompleted(w)) {
    return {
      lead: t(lang, "This asset is complete"),
      name: null as string | null,
    };
  }
  return {
    lead: t(lang, "This asset is in"),
    name: t(lang, service(w.service).label),
  };
}
