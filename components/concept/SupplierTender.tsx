"use client";

import { customerInfo, type CustomerInfo } from "@/lib/concept/supplierCustomers";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AFTER_DEADLINE, tenderRow, type TenderRow, type TenderState } from "@/lib/concept/supplierList";
import { OfferPanel, OfferWindow, YouSaid, saidJob, saidPrice, useOffer, type Offer } from "./SupplierOffer";
import * as Tabs from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";
import type { BriefLine, FindEntry, OfferStructure, SpecRow, SupplierTender as Tender } from "@/lib/concept/supplier";
import { Tag } from "@/components/ds/tag";
import {
  Banner,
  Button,
  Card,
  Chip,
  ChipTrack,
  DocumentList,
  Dropdown,
  Icon,
  IconButton,
  InfoDrawer,
  ResponsibilityPill,
  focusRing,
  tabListClass,
  tabTriggerClass,
} from "./ui";

/* Supplier concept · one tender as an invited supplier sees it (C3 boards, 18 Nov). */

type TabId = "overview" | "sites" | "questions";
const TABS: Array<{ id: TabId; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "sites", label: "Assets & documents" },
  { id: "questions", label: "Questions" },
];

type Question = { text: string; about: string; sent: string };

function SupplierBar({ t }: { t: Tender }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border-dark bg-white">
      <div className="mx-auto flex h-16 w-full max-w-screen-2xl items-center justify-between px-8">
        <Link
          href="/concept/supplier/tenders"
          className={cn("group inline-flex items-center gap-1.5 h8 text-text-primary", focusRing)}
        >
          <Icon name="arrow-left" size={16} />
          <span className="group-hover:underline group-hover:underline-offset-[3px]">Tenders</span>
        </Link>
        <span
          aria-label="Account"
          className="inline-flex size-8 items-center justify-center rounded-full bg-black-7 h9 text-white"
        >
          {t.supplier.initials}
        </span>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------- parent */

/** "How this tender runs" for this supplier: done, now (orange) or where it ended. */
function stagesFor(t: Tender, state: TenderState) {
  const at: Record<TenderState, number> = {
    new: 0, notStarted: 0, started: 0, sent: 0,
    shortlisted: 2, visitDates: 2, visitBooked: 2,
    notShortlisted: 1, declined: 0, missed: 0,
  };
  const ended: Record<string, string> = {
    notShortlisted: "Not shortlisted",
    declined: "You declined",
    missed: "No offer sent",
  };
  const i = at[state];
  return t.process.map((step, k) => ({
    ...step,
    done: k < i || (k === i && Boolean(ended[state])),
    now: k === i && !ended[state],
    detail:
      k === i && ended[state]
        ? ended[state]
        : k === 1 && i > 1
          ? "You're on it"
          : k < i
            ? step.detail.replace(" · now", "")
            : step.detail,
    off: Boolean(ended[state]) && k > i,
  }));
}

function Rail({ t, state }: { t: Tender; state: TenderState }) {
  const process = stagesFor(t, state);
  const about = customerInfo(t.customer);
  return (
    <aside className="flex min-h-[calc(100vh-64px)] w-[400px] shrink-0 flex-col border-r border-border-dark bg-white">
      <div className="relative overflow-hidden border-b border-status-info-border bg-status-info-bg px-8 pb-5 pt-6">
        {t.icon3d && (
          <div
            aria-hidden
            className="absolute -right-5 -top-4 flex size-[150px] items-center justify-center rounded-full bg-white/55"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.icon3d} alt="" className="size-28 object-contain" />
          </div>
        )}
        <div className="relative flex flex-col gap-1 pt-14">
          <span className="s3 text-text-tertiary">Tender · {t.service}</span>
          <h1 className="h6 text-text-primary">{t.title}</h1>
          {t.customer && (
            <p className="p7 text-text-secondary">
              For{" "}
              {about ? (
                <Button
                  type="link"
                  className="p7"
                  onClick={() => document.getElementById("about-customer")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                >
                  {t.customer}
                </Button>
              ) : (
                t.customer
              )}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-8 px-8 pb-14 pt-6">
        <Banner type="info" icon="info" title="Why you were invited" className="border-border-dark bg-bg-container-grey">
          {t.whyInvited}
        </Banner>
        <div className="flex flex-col gap-2">
          <h2 className="s3 text-text-tertiary">Key facts</h2>
          <dl className="border-t border-border-light">
            {t.facts.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-border-light py-2">
                <dt className="p6 text-text-secondary">{f.label}</dt>
                <dd className="text-right h8 text-text-primary">
                  {f.estimate && <Est />}
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="s3 text-text-tertiary">How this tender runs</h2>
          <ol>
            {process.map((step, i) => (
              <li key={step.title} className={cn("relative grid grid-cols-[12px_1fr] gap-3 pb-3.5 last:pb-0", step.off && "opacity-50")}>
                {i < process.length - 1 && (
                  <span className="absolute left-[5px] top-4 -bottom-0.5 w-0.5 bg-border-dark" aria-hidden />
                )}
                <span
                  aria-hidden
                  className={cn(
                    "relative z-10 mt-1 size-3 rounded-full",
                    step.now
                      ? "bg-brand-6 shadow-[0_0_0_3px_var(--bg-accent)]"
                      : step.done
                        ? "bg-black-7"
                        : "border-2 border-black-4 bg-white",
                  )}
                />
                <div>
                  <p className={step.now ? "h8 text-text-primary" : "p6 text-text-primary"}>{step.title}</p>
                  <p className="p7 text-text-secondary">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <section className="flex flex-col gap-2 rounded-lg border border-border-accent bg-status-warning-bg px-5 py-4">
          <h2 className="h7 text-text-primary">How CQuel is paid</h2>
          <p className="p6 text-text-secondary">{t.paid}</p>
          <div>
            <Button type="secondary" size="default">Read the Commission Form</Button>
          </div>
        </section>
      </div>
    </aside>
  );
}

/**
 * C18 (1 Dec): the customer as a card beside the job: logo (or the initial), who they are,
 * company facts, then With CQuel as two figures. Only what we hold; no empty rows.
 */
function CustomerCard({ c }: { c: CustomerInfo }) {
  return (
    <aside id="about-customer" aria-label={`About ${c.name}`} className="flex scroll-mt-6 flex-col gap-3 rounded-lg border border-border-dark bg-bg-container p-4">
      <div className="flex items-center gap-3">
        {c.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.logo} alt={`${c.name} logo`} className="size-12 shrink-0 rounded-md border border-border-dark object-cover" />
        ) : (
          <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-md bg-black-7 h6 text-white">
            {c.name[0]}
          </span>
        )}
        <div className="min-w-0">
          <p className="p7 text-text-secondary">For</p>
          <p className="h7 text-text-primary">{c.name}</p>
        </div>
      </div>
      {c.who && <p className="p6 text-text-primary">{c.who}</p>}
      {c.company.length > 0 && (
        <dl className="border-t border-border-light">
          {c.company.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-border-light py-2">
              <dt className="p6 text-text-secondary">{f.label}</dt>
              <dd className="text-right h8 text-text-primary">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {c.withCquel && (
        <div className="mt-2 flex flex-col gap-4">
          <p className="s3 text-text-tertiary">With CQuel</p>
          <div className="grid grid-cols-2 gap-4">
            {c.withCquel.map((f) => (
              <div key={f.label} className="flex flex-col gap-1">
                <span className="h6 text-text-primary">{f.value}</span>
                <span className="p7 text-text-secondary">{f.label.replace(/ on CQuel| with CQuel/, "").toLowerCase()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}


/* ----------------------------------------------------------------- offer */

function StickyOffer({ t, show, offer, after }: { t: Tender; show: boolean; offer: Offer; after?: boolean }) {
  const inProgress = offer.phase === "reading" || offer.phase === "check";
  const visible = !after && show && !offer.open && (offer.phase === "start" || inProgress);
  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed bottom-0 left-0 right-0 z-30 border-t border-border-dark bg-white shadow-[0_-8px_24px_rgba(30,40,50,0.08)] transition-transform duration-200",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-screen-2xl items-center justify-between gap-6 px-8">
        <div className="flex min-w-0 items-center gap-3">
          <ResponsibilityPill owner="you" label="Your action" />
          <div className="min-w-0">
            <p className="h8 text-text-primary">{inProgress ? (offer.resend ? "Edit your offer" : "Finish your indicative offer") : t.offer.title}</p>
            <p className="p7 text-text-secondary">
              {inProgress
                ? offer.openCount > 0
                  ? `${offer.openCount} to fill in before you send`
                  : offer.unanswered > 0
                    ? `${offer.unanswered} ${offer.unanswered === 1 ? "question" : "questions"} not answered`
                    : "Ready to send"
                : `Due ${t.round.due.replace("due ", "")} · not binding, you update it after the site visit`}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          {inProgress ? (
            <Button type="primary" size="large" onClick={() => offer.setOpen(true)}>
              Continue your offer
            </Button>
          ) : (
            <>
              <Button type="link">Decline this tender</Button>
              <Button type="primary" size="large" icon="upload" onClick={offer.begin}>
                Upload your quote
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ find */

function highlight(text: string, q: string) {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-status-warning-bg px-px text-inherit">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

function Find({
  t,
  onTab,
  onAsk,
  compact = false,
}: {
  t: Tender;
  onTab: (id: TabId) => void;
  onAsk: (q: Question) => void;
  /** In the offer window's right column: no card, an s3 label, results stacked. */
  compact?: boolean;
}) {
  const idBase = compact ? "find-w" : "find";
  const [q, setQ] = useState("");
  const [asking, setAsking] = useState(false);
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const query = q.trim();
  const results = useMemo<FindEntry[]>(() => {
    if (query.length < 2) return [];
    const words = query.toLowerCase().split(/\s+/);
    return t.findIndex.filter((e) => words.every((w) => `${e.text} ${e.source}`.toLowerCase().includes(w)));
  }, [query, t.findIndex]);

  const field = cn(
    "flex w-full items-center rounded-md border border-border-dark bg-white hover:border-black-4",
    compact ? "h-10 gap-2 px-3" : "h-11 gap-2.5 px-3.5",
  ) + " focus-within:border-black-7 focus-within:shadow-[inset_0_0_0_1px_var(--black-7)]";

  return (
    <section
      aria-labelledby={`${idBase}-h`}
      className={cn("flex flex-col gap-3", !compact && "rounded-lg border border-border-dark bg-bg-container px-5 pb-5 pt-4")}
    >
      <div className="flex items-center gap-3">
        <label id={`${idBase}-h`} htmlFor={`${idBase}-q`} className={compact ? "s3 text-text-tertiary" : "h7 text-text-primary"}>
          Find it in this tender
        </label>
        {!compact && (
          <div className="ml-auto">
            <Button type="secondary" size="default" icon="download">
              Download the brief
            </Button>
          </div>
        )}
      </div>
      <div className={field}>
        <Icon name="search" size={compact ? 16 : 20} className="text-icon-default" />
        <input
          id={`${idBase}-q`}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setAsking(false);
            setSent(null);
          }}
          placeholder={compact ? "Search the brief and files" : "Search the brief, files and answered questions"}
          className="min-w-0 flex-1 bg-transparent p6 text-text-primary outline-none placeholder:text-text-tertiary"
        />
        {q && <IconButton icon="cross" size="small" label="Clear search" onClick={() => setQ("")} />}
      </div>

      {query.length < 2 && !sent && !compact && (
        <div className="flex flex-wrap gap-2">
          {t.findSuggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQ(s)}
              className={cn("inline-flex h-8 items-center rounded-full border border-border-dark bg-white px-3 p6 text-text-primary hover:bg-black-2", focusRing)}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {query.length >= 2 && results.length > 0 && (
        <>
          <ul className="overflow-hidden rounded-md border border-border-dark bg-white">
            {results.map((r, i) => (
              <li key={r.text} className={cn(i > 0 && "border-t border-border-light")}>
                <button
                  type="button"
                  onClick={() => r.tab && onTab(r.tab)}
                  className={cn("grid w-full grid-cols-[16px_1fr_auto] items-start gap-2.5 px-3.5 py-3 text-left hover:bg-black-1", focusRing)}
                >
                  <Icon name={r.action === "download" ? "download" : "document"} size={16} className="mt-0.5 text-icon-default" />
                  <span>
                    <span className="block p6 text-text-primary">{highlight(r.text, query.split(/\s+/)[0])}</span>
                    <span className="block p7 text-text-secondary">{r.source}</span>
                  </span>
                  <span className="p7 text-text-tertiary">{r.action === "download" ? "Download" : "Open"}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="p7 text-text-secondary">
            {results.length} {results.length === 1 ? "result" : "results"} in this tender
          </p>
        </>
      )}

      {query.length >= 2 && results.length === 0 && !asking && (
        <div className={cn("flex gap-4 rounded-md border border-border-dark bg-bg-container-grey px-4 py-3.5", compact ? "flex-col items-start bg-white" : "items-center justify-between")}>
          <div>
            <p className="h8 text-text-primary">Nothing about “{query}” in this tender</p>
            <p className="p6 text-text-secondary">Ask CQuel. The answer comes back to Questions and by email.</p>
          </div>
          <Button
            type="secondary"
            size="large"
            onClick={() => {
              setDraft(query);
              setAsking(true);
            }}
          >
            Ask CQuel
          </Button>
        </div>
      )}

      {asking && (
        <div className="flex flex-col gap-3 rounded-md border border-border-dark px-4 py-3.5">
          <label className="flex flex-col gap-1">
            <span className="h9 text-text-title">Your question</span>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={3}
              autoFocus
              className="min-h-[72px] w-full resize-none rounded-md border border-border-dark px-3 py-2 p6 text-text-primary outline-none hover:border-black-4 focus:border-black-7 focus:shadow-[inset_0_0_0_1px_var(--black-7)]"
            />
          </label>
          <div className="flex items-center justify-between gap-3">
            <span className="p7 text-text-secondary">CQuel replies in Questions and by email.</span>
            <div className="flex gap-2">
              <Button type="tertiary" onClick={() => setAsking(false)}>Cancel</Button>
              <Button
                type="secondary"
                disabled={!draft.trim()}
                onClick={() => {
                  onAsk({ text: draft.trim(), about: "The whole tender", sent: "Just now" });
                  setSent(draft.trim());
                  setAsking(false);
                  setQ("");
                }}
              >
                Send question
              </Button>
            </div>
          </div>
        </div>
      )}

      {sent && (
        <div className="grid grid-cols-[18px_1fr_auto] items-center gap-2.5 rounded-md border border-border-dark px-3.5 py-3" role="status">
          <span className="inline-flex size-[18px] items-center justify-center rounded-full bg-black-7 text-white">
            <Icon name="check" size={12} />
          </span>
          <div className="min-w-0">
            <p className="h8 text-text-primary">Question sent to CQuel</p>
            <p className="truncate p7 text-text-secondary">“{sent}” · we&apos;ll email you when it&apos;s answered</p>
          </div>
          <Button type="tertiary" icon="chevron-right" iconPosition="right" onClick={() => onTab("questions")}>
            Questions
          </Button>
        </div>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------- the job */

/** "~" before an estimate. Hover shows "Estimate"; screen readers hear it. */
function Est() {
  return (
    <>
      <span aria-hidden title="Estimate" className="text-text-tertiary">~</span>
      <span className="sr-only">Estimate: </span>
    </>
  );
}

function Cells({ rows, cols }: { rows: SpecRow[]; cols: number }) {
  return (
    <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {rows.map((r) => (
        <div key={r.label} className="flex flex-col gap-1 rounded-md border border-border-dark bg-bg-container-grey px-3.5 py-3">
          <span className="p7 text-text-tertiary">{r.label}</span>
          <span className={r.note || r.estimate || r.value.length < 24 ? "flex items-center gap-2 h8 text-text-primary" : "p6 text-text-primary"}>
            <span>
              {r.estimate && <Est />}
              {r.value}
            </span>
          </span>
          {r.note && <span className="p7 text-text-secondary">{r.note}</span>}
        </div>
      ))}
    </div>
  );
}

function Chapter({ n, id, title, action, children }: { n: number; id: string; title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="overflow-hidden rounded-lg border border-border-dark bg-bg-container">
      <div className="flex items-center gap-2.5 px-5 pt-4">
        <h2 id={id} className="flex items-center gap-2.5 h7 text-text-primary">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-border-dark bg-bg-container-grey h9 text-text-secondary">
            {n}
          </span>
          {title}
        </h2>
        {action && <div className="ml-auto">{action}</div>}
      </div>
      <div className="flex flex-col gap-3 px-5 pb-5 pt-3">{children}</div>
    </section>
  );
}

function SiteMap({ t, onTab, fill }: { t: Tender; onTab: (id: TabId) => void; fill?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  /* fill: the map takes the height its column gives it; the picture is cropped (cover) and the pins follow the crop. */
  const boxRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const el = boxRef.current;
    if (!fill || !el) return;
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [fill]);
  if (!t.map) return null;
  const map = t.map;
  const place = (p: { left: number; top: number }) => {
    if (!fill || !box || !box.w || !box.h) return p;
    const k = Math.max(box.w / map.width, box.h / map.height);
    const dw = map.width * k;
    const dh = map.height * k;
    return {
      left: (((p.left / 100) * dw - (dw - box.w) / 2) / box.w) * 100,
      top: (((p.top / 100) * dh - (dh - box.h) / 2) / box.h) * 100,
    };
  };
  /* One pin per site; where a site holds several buildings, the pin shows how many and the card lists them. */
  const markers: Array<{ key: number; label: string; name: string; pin: { left: number; top: number }; items: Tender["sites"] }> = [];
  for (const s of t.sites) {
    const m = s.group ? markers.find((x) => x.name === s.group) : undefined;
    if (m) m.items.push(s);
    else markers.push({ key: s.n, label: "", name: s.group ?? s.name, pin: s.pin, items: [s] });
  }
  markers.forEach((m, i) => {
    m.label = t.sites.some((s) => s.group) ? String(i + 1) : String(m.items[0].n);
    if (m.items.length > 1) {
      m.pin = {
        left: m.items.reduce((n, s) => n + s.pin.left, 0) / m.items.length,
        top: m.items.reduce((n, s) => n + s.pin.top, 0) / m.items.length,
      };
    }
  });
  const marker = markers.find((m) => m.key === open);
  const mp = marker ? place(marker.pin) : null;
  return (
    <div
      ref={boxRef}
      className={cn("relative rounded-md border border-border-light", fill && "h-full min-h-[160px]")}
      style={fill ? undefined : { aspectRatio: `${t.map.width} / ${t.map.height}` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={t.map.image} alt="" className="absolute inset-0 size-full rounded-md object-cover" />
      {markers.map((m) => (
        <button
          key={m.key}
          type="button"
          aria-label={`Asset ${m.label}, ${m.name}`}
          aria-expanded={open === m.key}
          onClick={() => setOpen(open === m.key ? null : m.key)}
          className={cn(
            "absolute inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black-7 h9 text-white outline-none focus-visible:shadow-focus",
            open === m.key ? "size-7 shadow-[0_0_0_3px_rgba(30,40,50,.25)]" : "size-6",
          )}
          style={{ left: `${place(m.pin).left}%`, top: `${place(m.pin).top}%` }}
        >
          {m.label}
        </button>
      ))}
      {marker && (
        <div
          className="absolute z-10 flex w-64 flex-col gap-1.5 rounded-md border border-border-dark bg-white px-3.5 py-3 shadow-floating"
          style={
            mp!.left > 60
              ? { right: `calc(${100 - mp!.left}% + 22px)`, top: `${Math.max(4, Math.min(mp!.top, 40))}%` }
              : { left: `calc(${mp!.left}% + 22px)`, top: `${Math.max(4, Math.min(mp!.top, 40))}%` }
          }
        >
          <div className="flex items-start justify-between gap-2">
            <span className="h8 text-text-primary">{marker.label} · {marker.name}</span>
            <IconButton icon="cross" size="small" label="Close" onClick={() => setOpen(null)} />
          </div>
          {marker.items.length === 1 ? (
            <>
              <span className="p7 text-text-secondary">{marker.items[0].address}</span>
              <span className="p6 text-text-primary">
                {marker.items[0].system}
                {marker.items[0].systemNote ? ` · ${marker.items[0].systemNote}` : ""}
              </span>
            </>
          ) : (
            <span className="p6 text-text-primary">
              {marker.items.length} buildings: {marker.items.map((s) => s.name.replace(marker.name, "").trim() || s.name).join(", ")}
            </span>
          )}
          <Button type="tertiary" size="small" icon="chevron-right" iconPosition="right" className="self-start px-0" onClick={() => onTab("sites")}>
            {marker.items.length === 1
              ? `${marker.items[0].files.length} ${marker.items[0].files.length === 1 ? "file" : "files"}`
              : "Assets & documents"}
          </Button>
        </div>
      )}
      {t.distance && (
        <span className="absolute right-2 top-2 rounded-full border border-border-dark bg-white px-2 py-0.5 p7 text-text-secondary">
          {t.distance}
        </span>
      )}
      <span className="absolute bottom-0 left-0 rounded-bl-md bg-white/85 px-1.5 py-0.5 p7 text-text-secondary">{t.map.credit}</span>
    </div>
  );
}


/* ------------------------------------------------------- what you price (C22) */

const OFFER_WORDS: Record<OfferStructure, string> = {
  one: "one for all",
  lots: "in lots",
  perSite: "per",
  overlap: "several that overlap",
};

/** "One for all assets, in lots, or per asset. You can leave assets out." from the structures Ops enabled. */
export function offersText(t: Tender) {
  const unit = t.unitWord === "building" ? "building" : "asset";
  const parts = t.structures.map((k) => (k === "one" ? `one for all ${unit}s` : k === "perSite" ? `per ${unit}` : OFFER_WORDS[k]));
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} or ${parts[parts.length - 1]}` : parts[0];
  return `${list[0].toUpperCase()}${list.slice(1)}. You can leave ${unit}s out.`;
}

/** First three lines, then "Show n more" to open the rest in place. Lists can differ in length; they align at the top. */
function BriefList({ title, icon, lines, numbered, boxed }: { title: string; icon?: string; lines: BriefLine[]; numbered?: boolean; boxed?: boolean }) {
  const [open, setOpen] = useState(false);
  if (!lines.length) return null;
  const shown = open ? lines : lines.slice(0, 3);
  const rest = lines.length - 3;
  return (
    <div className={cn("flex min-w-0 flex-col gap-3", boxed && "rounded-md border border-border-dark bg-bg-container-grey px-4 py-3.5")}>
      <h3 className="h8 text-text-primary">{title}</h3>
      <ul className="flex flex-col gap-3">
        {shown.map((l, i) => (
          <li key={l.text} className={cn("grid items-start gap-2.5", numbered ? "grid-cols-[20px_minmax(0,1fr)]" : "grid-cols-[16px_minmax(0,1fr)]")}>
            {numbered ? (
              <span className="flex size-5 items-center justify-center rounded-full border border-border-dark bg-bg-container h9 text-text-secondary">
                {i + 1}
              </span>
            ) : (
              <Icon name={icon ?? "check"} size={16} className="mt-0.5 text-icon-default" />
            )}
            <div className="flex flex-col">
              <span className="p6 text-text-primary">{l.text}</span>
              {l.note && <span className="p7 text-text-secondary">{l.note}</span>}
            </div>
          </li>
        ))}
      </ul>
      {rest > 0 && (
        <div className={numbered ? "pl-[30px]" : "pl-[26px]"}>
          <Button type="link" onClick={() => setOpen((o) => !o)}>
            {open ? "Show less" : `Show ${rest} more`}
          </Button>
        </div>
      )}
    </div>
  );
}

/** Mandatory requirements as display chips: the first six, then "Show n more" (C24 A). */
function MustMeet({ lines }: { lines: BriefLine[] }) {
  const [open, setOpen] = useState(false);
  if (!lines.length) return null;
  const shown = open ? lines : lines.slice(0, 6);
  const rest = lines.length - 6;
  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-md border border-border-dark bg-bg-container-grey px-4 py-3.5">
      <h3 className="h8 text-text-primary">Every offer must also meet</h3>
      <div className="flex flex-wrap items-center gap-2">
        {shown.map((l) => (
          <Chip key={l.text}>{l.text}</Chip>
        ))}
        {rest > 0 && (
          <Button type="link" onClick={() => setOpen((o) => !o)}>
            {open ? "Show less" : `Show ${rest} more`}
          </Button>
        )}
      </div>
    </div>
  );
}

function WhatYouPrice({ t }: { t: Tender }) {
  const p = t.price;
  const cells: Array<{ label: string; value: string; changed?: string }> = [];
  if (p.contract) cells.push({ label: "Contract", value: p.contract });
  if (p.howYouPrice) cells.push({ label: "How you price", value: p.howYouPrice, changed: p.howYouPriceChanged });
  if (p.variants) cells.push({ label: "Variants", value: p.variants });
  if (t.structures.length) cells.push({ label: "Offers this tender takes", value: offersText(t) });
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {cells.map((c) => (
          <div key={c.label} className="flex flex-col gap-1 rounded-md border border-border-dark bg-bg-container-grey px-3.5 py-3">
            <span className="flex items-center gap-2 p7 text-text-tertiary">
              {c.label}
              {c.changed && (
                <Tag type="info" size="xsmall" dot>
                  Changed {c.changed}
                </Tag>
              )}
            </span>
            <span className="p6 text-text-primary">{c.value}</span>
          </div>
        ))}
      </div>
      {/* The three lists side by side, one column each; an empty list is left out and the others share the width. */}
      <div
        className="mt-3 grid gap-8"
        style={{ gridTemplateColumns: `repeat(${[p.covers, p.optional, p.excluded].filter((l) => l.length).length}, minmax(0, 1fr))` }}
      >
        <BriefList title="Your price covers" icon="success" lines={p.covers} />
        <BriefList title="Optional, priced separately" icon="plus" lines={p.optional} />
        <BriefList title="Not in your price" icon="minus" lines={p.excluded} />
      </div>
    </>
  );
}

/* --------------------------------------------------------------- overview */

function Overview({ t, onTab, onAsk, offer }: { t: Tender; onTab: (id: TabId) => void; onAsk: (q: Question) => void; offer: Offer }) {
  const sent = offer.phase === "sent";
  const about = customerInfo(t.customer);

  return (
    <div className="flex flex-col gap-4">
      <Find t={t} onTab={onTab} onAsk={onAsk} />

      <Chapter
        n={1}
        id="c-job"
        title="The job"
        action={
          <Button type="secondary" size="default" icon="chevron-right" iconPosition="right" onClick={() => onTab("sites")}>
            {`View ${assetsOf(t).length} assets and documents`}
          </Button>
        }
      >
        {/* Job column and customer card share one height; the map takes what is left. The button sits under the job. */}
        <div className={cn("grid gap-4", about ? "grid-cols-[minmax(0,1fr)_300px] items-stretch" : "items-start")}>
          <div className="flex min-w-0 flex-col gap-3">
            <p className="p6 text-text-primary">{t.jobLead}</p>
            {t.map && (
              <div className={about ? "min-h-[160px] flex-1" : undefined}>
                <SiteMap t={t} onTab={onTab} fill={Boolean(about)} />
              </div>
            )}
            <Cells rows={t.jobFacts} cols={t.map || about ? 2 : 4} />
          </div>
          {about && <CustomerCard c={about} />}
        </div>
        {sent && <YouSaid value={saidJob(t, offer)} />}
      </Chapter>

      <Chapter
        n={2}
        id="c-price"
        title="What you price"
      >
        <WhatYouPrice t={t} />
        {sent && <YouSaid value={saidPrice(offer, t)} />}
      </Chapter>

      <Chapter n={3} id="c-open" title="What nobody knows yet">
        <p className="p6 text-text-primary">{t.open.lead}</p>
        {/* Same list style as What you price: one column per list, empty lists left out (C23 A). */}
        <div
          className="mt-1 grid gap-3"
          style={{ gridTemplateColumns: `repeat(${[t.open.finding, t.open.visit, t.open.risks].filter((l) => l.length).length}, minmax(0, 1fr))` }}
        >
          <BriefList title="CQuel is finding out" icon="pending" lines={t.open.finding} boxed />
          <BriefList title="You check at the site visit" icon="location" lines={t.open.visit} boxed />
          <BriefList title="Risks to cover in your offer" icon="alert" lines={t.open.risks} boxed />
        </div>
        {sent && (
          <YouSaid
            label="You assumed"
            value={t.quote.assumed}
            note="Read from your quote. When CQuel gets the answers, this says whether your assumption holds."
          />
        )}
      </Chapter>

      <Chapter n={4} id="c-choose" title="How the customer chooses">
        <div className="mt-1 grid grid-cols-2 gap-3">
          <BriefList title="The customer compares, most important first" lines={t.choose.compares} numbered boxed />
          <MustMeet lines={t.choose.must} />
        </div>
        <p className="mt-1 p7 text-text-secondary">
          {t.contractLine} CQuel&apos;s commission is in the{" "}
          <Button type="link" className="p7">Commission Form</Button>.
        </p>
      </Chapter>

    </div>
  );
}

/* ------------------------------------------------------ sites & documents */

/** One asset of the tender: a site, or a group of buildings sharing an asset (Hamm). */
export function assetsOf(t: Tender) {
  const out: Array<{ key: string; name: string; address: string; rows: Tender["sites"] }> = [];
  for (const s of t.sites) {
    const key = s.group ?? s.name;
    const hit = out.find((a) => a.key === key);
    if (hit) hit.rows.push(s);
    else out.push({ key, name: key, address: s.address, rows: [s] });
  }
  return out;
}

/** "8 homes · 46 kW" → [8, 46], when a row says both. */
export function homesKw(system: string): [number, number] | null {
  const m = system.match(/(\d+)\s*homes?\s*·\s*([\d.]+)\s*kW/);
  return m ? [Number(m[1]), Number(m[2])] : null;
}

/** The asset window (C16, 25 Nov): what the brief says about one asset, without leaving the tender. */
function AssetDrawer({ t, assetKey, onPick, onClose }: { t: Tender; assetKey: string | null; onPick: (key: string) => void; onClose: () => void }) {
  const assets = assetsOf(t);
  const index = assets.findIndex((a) => a.key === assetKey);
  const asset = assets[index];
  if (!asset) return <InfoDrawer open={false} onClose={onClose} title="" items={[]} />;
  const grouped = asset.rows.length > 1 || Boolean(asset.rows[0].group);
  const sums = asset.rows.map((s) => homesKw(s.system));
  const totals = sums.every(Boolean)
    ? sums.reduce<[number, number]>((acc, x) => [acc[0] + x![0], acc[1] + x![1]], [0, 0])
    : null;
  const unit = t.unitWord === "building" ? "Buildings" : "Sites";
  const items = grouped
    ? [
        { label: unit, value: String(asset.rows.length) },
        ...(totals
          ? [
              { label: "Homes", value: String(totals[0]) },
              { label: "Heat load", value: `${totals[1]} kW` },
            ]
          : []),
      ]
    : [{ label: "System", value: asset.rows[0].system }];
  const brief = t.sharedDocs.filter((d) => d.name === "Brief");
  const files = [...asset.rows.flatMap((s) => s.files), ...brief];
  return (
    <InfoDrawer
      open
      band
      onClose={onClose}
      footer={
        <Button
          type="strong"
          icon="chevron-right"
          iconPosition="right"
          href={`/concept/supplier/tenders/${t.id}/assets/${encodeURIComponent(asset.key)}`}
        >
          Open asset page
        </Button>
      }
      eyebrow={`Asset ${index + 1} of ${assets.length}`}
      title={asset.name}
      subtitle={asset.address}
      onPrev={index > 0 ? () => onPick(assets[index - 1].key) : undefined}
      onNext={index < assets.length - 1 ? () => onPick(assets[index + 1].key) : undefined}
      items={items}
    >
      {grouped && (
        <section className="mt-6">
          <h3 className="s3 text-text-tertiary">{unit}</h3>
          <ul className="mt-2 border-t border-border-light">
            {asset.rows.map((s) => {
              const note = (s.systemNote ?? "").replace(/^Existing:\s*/, "");
              const aside = note.match(/\(([^)]+)\)\s*$/)?.[1];
              const existing = aside ? note.replace(/\s*\([^)]+\)\s*$/, "") : note;
              return (
                <li key={s.n} className="border-b border-border-light py-3">
                  <p className="h8 text-text-title">{s.name}</p>
                  <p className="mt-0.5 p7 text-text-secondary">
                    {[s.system, existing].filter(Boolean).join(" · ")}
                  </p>
                  {aside && <p className="mt-0.5 p7 text-text-primary">{aside[0].toUpperCase() + aside.slice(1)}</p>}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {!grouped && asset.rows[0].systemNote && (
        <p className="mt-3 p7 text-text-secondary">{asset.rows[0].systemNote}</p>
      )}
      {files.length > 0 && (
        <section className="mt-6">
          <h3 className="s3 text-text-tertiary">Files</h3>
          <div className="mt-2 border-t border-border-light">
            <DocumentList docs={files} />
          </div>
        </section>
      )}
    </InfoDrawer>
  );
}

function SitesAndDocs({ t }: { t: Tender }) {
  const [openAsset, setOpenAsset] = useState<string | null>(null);
  // Single-asset tenders: the row already says it all, so no window.
  const many = assetsOf(t).length > 1;
  /* Columns with nothing in them are left out: "In the brief" when no asset has its own lines, Documents when no asset has files. */
  const withBrief = t.sites.some((s) => s.brief?.length);
  const withFiles = t.sites.some((s) => s.files.length);
  const cols = cn(
    withBrief && withFiles && "grid-cols-[minmax(200px,300px)_minmax(180px,260px)_minmax(200px,1fr)_minmax(140px,200px)_auto]",
    withBrief && !withFiles && "grid-cols-[minmax(200px,320px)_minmax(180px,280px)_minmax(220px,1fr)_auto]",
    !withBrief && withFiles && "grid-cols-[minmax(200px,320px)_minmax(180px,260px)_minmax(140px,220px)_minmax(110px,1fr)]",
    !withBrief && !withFiles && "grid-cols-[minmax(200px,320px)_minmax(180px,1fr)_auto]",
  );
  return (
    <div className="flex flex-col gap-4">
      <AssetDrawer t={t} assetKey={openAsset} onPick={setOpenAsset} onClose={() => setOpenAsset(null)} />
      <div className="flex items-start gap-4">
        {t.map && (
          <div className="min-w-0 flex-1">
            <SiteMap t={t} onTab={() => undefined} />
          </div>
        )}
        <Card
          className={t.map ? "w-[400px] shrink-0" : "min-w-0 flex-1"}
          title={
            <>
              Documents for all assets <span className="font-normal text-text-tertiary">{t.sharedDocs.length}</span>
            </>
          }
          right={<Button type="link" ariaLabel={`Download all ${t.fileCount} files`}>Download all</Button>}
          bodyClassName="px-4 py-0"
        >
          <DocumentList docs={t.sharedDocs} />
        </Card>
      </div>
      <Card
        title={
          <>
            Assets <span className="font-normal text-text-tertiary">{t.sites.length}</span>
          </>
        }
        right={<span className="p7">{t.sitesHint}</span>}
        bodyClassName="p-0"
      >
        <div className={cn("grid items-center gap-x-10 border-b border-border-light px-4 py-2 pl-8", cols)}>
          <span className="s3 text-text-tertiary">Asset</span>
          <span className="s3 text-text-tertiary">System</span>
          {withBrief && <span className="s3 text-text-tertiary">In the brief</span>}
          {withFiles && <span className="s3 text-text-tertiary">Documents</span>}
          <span />
        </div>
        {t.sites.map((s, i) => (
          <div
            key={s.n}
            className={cn(
              "grid min-h-14 items-center gap-x-10 px-4 py-3 pl-8 hover:bg-black-1",
              cols,
              i < t.sites.length - 1 && "border-b border-border-light",
            )}
          >
            <div className="min-w-0">
              <p className="h8 text-text-title">{s.n} · {s.name}</p>
              <p className="p7 text-text-secondary">{s.address}</p>
            </div>
            <div className="p6 text-text-primary">
              {s.system}
              {s.systemNote && <span className="block p7 text-text-tertiary">{s.systemNote}</span>}
            </div>
            {withBrief && (
              <ul className="flex min-w-0 flex-col gap-1">
                {(s.brief ?? []).map((l) => (
                  <li key={l.text} className="p7 text-text-primary">
                    {l.text}
                    {l.note && <span className="text-text-tertiary"> · {l.note}</span>}
                  </li>
                ))}
              </ul>
            )}
            {withFiles &&
              (s.files.length ? (
                <div className="min-w-0">
                  <p className="flex items-center gap-1 p6 text-text-primary">
                    {s.files.length} {s.files.length === 1 ? "file" : "files"}
                    <IconButton icon="download" label={`Download files for ${s.name}`} />
                  </p>
                  <p className="truncate p7 text-text-tertiary">
                    {s.files.map((f, j) => (j === 0 ? f.name : f.name.toLowerCase())).join(", ")}
                  </p>
                </div>
              ) : (
                <span />
              ))}
            <div className="flex justify-end">
              {many && (
                <Button type="tertiary" icon="chevron-right" iconPosition="right" onClick={() => setOpenAsset(s.group ?? s.name)}>
                  View asset
                </Button>
              )}
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

/* --------------------------------------------------------------- questions */

function Questions({ t, questions, onAsk }: { t: Tender; questions: Question[]; onAsk: (q: Question) => void }) {
  const [about, setAbout] = useState(t.questionTopics[0]);
  const [text, setText] = useState("");
  return (
    <div className="flex flex-col gap-4">
      <Card title="Ask a question" bodyClassName="flex flex-col gap-3 p-4">
        <div className="flex max-w-[360px] flex-col gap-1">
          <span className="h9 text-text-title">About</span>
          <Dropdown
            ariaLabel="About"
            value={about}
            onValueChange={setAbout}
            options={t.questionTopics.map((q) => ({ value: q, label: q }))}
          />
        </div>
        <label className="flex flex-col gap-1">
          <span className="h9 text-text-title">Your question</span>
          <textarea
            className="min-h-[88px] w-full resize-none rounded-md border border-border-dark bg-white px-3 py-2 p6 text-text-primary outline-none placeholder:text-text-tertiary hover:border-black-4 focus:border-black-7 focus:shadow-[inset_0_0_0_1px_var(--black-7)]"
            rows={4}
            placeholder="For example: is the export limit known for Boulevard Hotel?"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </label>
        <div className="flex items-center justify-between gap-3">
          <span className="p7 text-text-secondary">CQuel replies here and by email. If only the customer knows, CQuel asks them first.</span>
          <Button
            type="secondary"
            size="large"
            disabled={!text.trim()}
            onClick={() => {
              onAsk({ text: text.trim(), about, sent: "Just now" });
              setText("");
            }}
          >
            Send question
          </Button>
        </div>
      </Card>
      <Card
        title={
          <>
            Questions and answers <span className="font-normal text-text-tertiary">{questions.length}</span>
          </>
        }
        bodyClassName={questions.length ? "px-4 py-0" : undefined}
      >
        {questions.length === 0 ? (
          <p className="p6 text-text-tertiary">No questions yet</p>
        ) : (
          <ul>
            {questions.map((q, i) => (
              <li key={`${q.text}-${i}`} className={cn("flex items-start justify-between gap-4 py-3", i > 0 && "border-t border-border-light")}>
                <div className="min-w-0">
                  <p className="h8 text-text-title">{q.text}</p>
                  <p className="p7 text-text-secondary">{q.about} · sent {q.sent.toLowerCase()}</p>
                </div>
                <span className="p7 text-text-tertiary">Waiting for CQuel</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------- page */

export function SupplierTender({ t }: { t: Tender }) {
  const row = tenderRow(t.id);
  const state: TenderState = row?.state ?? "new";
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const raw = search.get("tab");
  const tab: TabId = raw === "sites" || raw === "questions" ? raw : "overview";
  const [questions, setQuestions] = useState<Question[]>([]);
  const setTab = (id: TabId) => {
    router.replace(id === "overview" ? pathname : `${pathname}?tab=${id}`, { scroll: false });
    window.scrollTo({ top: 0 });
  };
  const ask = (q: Question) => setQuestions((cur) => [q, ...cur]);
  const offer = useOffer(t, state);
  const offerRef = useRef<HTMLElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const el = offerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowSticky(!e.isIntersecting), { rootMargin: "-64px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const onTab = setTab;
  const onAsk = ask;

  return (
    <div className="min-h-screen bg-[linear-gradient(to_right,white_50%,var(--bg-container-grey)_50%)]">
      <SupplierBar t={t} />
      <div className="mx-auto flex w-full max-w-screen-2xl items-stretch bg-bg-container-grey">
        <Rail t={t} state={state} />
        <main className="min-w-0 flex-1 px-8 pb-28 pt-6">
          {/* The offer is the page's main action: above the tabs, on every tab (C18, 1 Dec). */}
          <div className="mb-10">
            <OfferPanel t={t} offer={offer} cardRef={offerRef} state={state} row={row} />
          </div>
          <Tabs.Root value={tab} onValueChange={(v) => setTab(v as TabId)}>
            <Tabs.List className={cn(tabListClass, "mt-2")} aria-label="Tender sections">
              {TABS.map((item) => (
                <Tabs.Trigger key={item.id} value={item.id} className={tabTriggerClass}>
                  {item.label}
                  {item.id === "questions" && questions.length > 0 ? ` (${questions.length})` : ""}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            <Tabs.Content value="overview" className="mt-6 outline-none">
              <Overview key={t.id} t={t} onTab={setTab} onAsk={ask} offer={offer} />
            </Tabs.Content>
            <Tabs.Content value="sites" className="mt-6 outline-none">
              <SitesAndDocs t={t} />
            </Tabs.Content>
            <Tabs.Content value="questions" className="mt-6 outline-none">
              <Questions t={t} questions={questions} onAsk={ask} />
            </Tabs.Content>
          </Tabs.Root>
      <StickyOffer t={t} show={showSticky} offer={offer} after={AFTER_DEADLINE.includes(state)} />
      <OfferWindow
        t={t}
        offer={offer}
        find={
          <Find
            t={t}
            compact
            onAsk={onAsk}
            onTab={(id) => {
              offer.setOpen(false);
              onTab(id);
            }}
          />
        }
        onFullBrief={() => {
          offer.setOpen(false);
          setTab("overview");
          window.setTimeout(() => document.getElementById("c-job")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
        }}
      />
        </main>
      </div>
    </div>
  );
}
