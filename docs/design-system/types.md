<!-- Generated from the Obsidian vault (04-design-system), version 69 + vault edits, 21 Dec 2026.
Source of truth: the vault. Edit the notes there, then run _scripts/export_design_system.py; don't edit by hand.
In this folder: README.md (rules), components.md (every component), tokens.json, types.md (props), decisions.md (decisions and settled preferences). -->

# CQuel design system: component props

The props each design-system component takes, as TypeScript. Documentation only: kept in a .md file so the repo's TypeScript build ignores it.

```ts
// CQuel components — window.CQuelDS. Types are documentation.
import type { ReactNode } from 'react';

export interface ButtonProps { /** strong: dark fill, the one way on from an orientation page. primary: orange, the one action that moves the work on. */ type?: 'primary' | 'strong' | 'secondary' | 'tertiary' | 'soft' | 'link' | 'danger'; size?: 'large' | 'default' | 'small'; /** 16px (14 on small), 8 from the label. Left for actions; right only 'chevron-right' on a button that goes to another page. Never on 'link'. */ icon?: IconName; iconPosition?: 'left' | 'right'; disabled?: boolean; href?: string; onClick?: () => void; ariaLabel?: string; children: ReactNode; className?: string }
/** Square icon-only button. label is required: it's the tooltip and the screen-reader name. */
export interface IconButtonProps { icon: IconName; label: string; type?: 'secondary' | 'tertiary'; size?: 'large' | 'default' | 'small'; href?: string; onClick?: () => void; disabled?: boolean }
export interface TagProps { /** 'strong' is retired: don't use it in new screens */ type?: 'neutral' | 'outline' | 'accent' | 'strong' | 'info' | 'success' | 'warning' | 'danger'; size?: 'xsmall' | 'small' | 'big'; dot?: boolean; children: ReactNode }
export interface ResponsibilityPillProps { owner: 'you' | 'cquel' | 'suppliers' | 'done'; /** 'customer' (default) renders only owner 'you' */ audience?: 'customer' | 'ops'; children?: ReactNode }
export interface CardProps { /** the one card that needs you: 4px brand-6 top bar */ accent?: boolean; /** after the title, text-tertiary */ count?: number | string; /** p7 line under the title */ subtitle?: ReactNode; title?: ReactNode; action?: ReactNode; flush?: boolean; /** grey strip under the body: a footer line and at most one link or button */ footer?: ReactNode; children: ReactNode; className?: string }
/** Same rule as PageHeader facts: label p7 tertiary, 2, value p6; min 160 wide, 40 apart, 16 between rows. detail: optional p7 third line, cards only. */
export interface DetailsGridProps { /** in the grey panel under an s3 label */ panel?: boolean; label?: string; items: { label: string; value: ReactNode; detail?: ReactNode; href?: string }[] }
export interface KeyFigureProps { value: ReactNode; label: string; size?: 'big' | 'default' }
export interface TableColumn { key: string; label?: string; width?: string; /** Ops: blocking {item, state, detail} | recommended {count, names} | check boolean */ type?: 'title' | 'text' | 'twoLines' | 'owner' | 'chevron' | 'action' | 'number' | 'blocking' | 'recommended' | 'check' | 'files' | 'button'; actionLabel?: string; /** twoLines: main line in h8 */ emphasis?: boolean }
/** A 'title' cell may be a string or {main, detail}: detail is a p7 text-tertiary meta line ("Flagship sites · 6 assets"). */
export interface TableProps { title?: string; count?: number; /** accessible name when there's no title */ label?: string; /** text when there are no rows */ empty?: string; columns: TableColumn[]; rows: (Record<string, any> & { id?: string; changed?: boolean; href?: string; muted?: boolean; /** Ops: only ready rows */ selectable?: boolean; label?: string })[]; /** right of the title: FilterChips */ aside?: ReactNode; /** above the column labels: the SelectionBar */ toolbar?: ReactNode; selectable?: boolean; selected?: string[]; onSelect?: (ids: string[]) => void }
export interface ChangedDotProps {}
export interface FormFieldProps { label: string; hint?: string; error?: string; width?: number | string; children: ReactNode }
export interface InputProps { value?: string; defaultValue?: string; placeholder?: string; type?: string; size?: 'default' | 'small'; error?: boolean; disabled?: boolean; search?: boolean; /** shown inside on the right: 'm²' */ unit?: string; ariaLabel?: string; onChange?: (e: any) => void }
/** Opens the CQuel menu, never the browser's. onChange gets {target:{value}}. */
export interface SelectProps { options: (string | { value: string; label: string })[]; value?: string; defaultValue?: string; placeholder?: string; size?: 'default' | 'small'; error?: boolean; disabled?: boolean; onChange?: (e: { target: { value: string } }) => void; onValueChange?: (value: string) => void }
export interface TextareaProps { value?: string; defaultValue?: string; placeholder?: string; rows?: number; error?: boolean; disabled?: boolean; onChange?: (e: any) => void }
export interface CheckboxProps { checked?: boolean; /** p6 */ label: ReactNode; /** p7 text-secondary */ detail?: ReactNode; /** left out: the label in text-tertiary */ muted?: boolean; onChange?: (e: any) => void }
export interface RadioProps { name?: string; checked?: boolean; /** p6; may hold a Tag ("We read this") */ label: ReactNode; /** p7 text-secondary */ detail?: ReactNode; onChange?: (e: any) => void }
export interface CheckCardProps { title: string; line?: string; selected?: boolean; onClick?: () => void }
export interface Need { title: string; line?: string; owner: 'you' | 'cquel' | 'suppliers' | 'received' }
/** Chips on a track. state 'now' with count > 0 reads "Label · n"; line is one p7 line under the chip. */
export interface StepsProps { steps: { label: string; state?: 'done' | 'now' | 'next'; count?: number; line?: string }[] }
export interface NeedsPanelProps { /** inside a Card: no box, full width, line in text-secondary */ bare?: boolean; needs: Need[] }
/** source: where the date comes from. Start: 'Contract start date' | 'Contract signed' | 'LOI signed' | 'From invoice · date to confirm'. Other phases: 'Site check report' | 'From invoice · date to confirm' | 'Estimate'. */
export interface PhaseStepperProps { /** 'compact': one Chip for the phase the asset is in (table rows) */ size?: 'default' | 'compact'; phases: { name: string; state?: 'done' | 'now' | 'next' | 'needs-you'; date?: string; source?: string; action?: string }[] }
/** Unused for now. */
export interface ProgressProps { value: number; max: number; label?: string }
/** Unused for now. */
export interface PlanTrackProps { done: 0 | 1 | 2 | 3 | 4 }
export interface FilterFieldProps { label: string; children: ReactNode }
export interface SearchFieldProps { label?: string; placeholder?: string; value?: string; defaultValue?: string; width?: number; onChange?: (e: any) => void }
export interface FilterSelectProps { label: string; allLabel?: string; options: (string | { value: string; label: string })[]; value?: string; defaultValue?: string; onChange?: (e: { target: { value: string } }) => void; onValueChange?: (value: string) => void }
export interface FilterBarProps { children: ReactNode; onClear?: () => void; aside?: ReactNode }
/** The programme page's service filter: All, then each service with projects. */
export interface ServiceCardsProps { options: { id: string; label: string; count: number; done?: number }[]; value?: string; onChange?: (id: string) => void; label?: string }
export interface TabsProps { /** current: the package's/asset's current service (orange dot, 'Current service'). isNew: something unseen (orange dot, 'New'). Never both. */ tabs: { id: string; label: ReactNode; current?: boolean; isNew?: boolean }[]; value?: string; onChange?: (id: string) => void }
export interface InfoDrawerProps { /** the asset name, h6 (no '· info') */ title: string; /** header on the info ground (supplier asset window) */ band?: boolean; /** s3 text-tertiary, 'Asset 1 of 4' */ eyebrow?: string; /** the address, p6 text-secondary */ subtitle?: string; onPrev?: () => void; onNext?: () => void; /** label left p6 text-secondary, value right h8 */ items: { label: string; value: ReactNode }[]; /** DrawerSections: Buildings, Files */ children?: ReactNode; /** one strong Button, 'Open asset page ›' */ footer?: ReactNode; open?: boolean; inline?: boolean; onClose?: () => void }
export interface DrawerSectionProps { title: string; children?: ReactNode }
export interface FilterChip { /** '' is the All chip */ id: string; label: string; count?: number }
export interface FilterChipsProps { options: FilterChip[]; value?: string; onChange?: (id: string) => void; label?: string }
/** Retired: use PageHeader kind 'asset'. */
export interface AssetFact { label: string; value: ReactNode }
export interface AssetHeaderProps { title: string; /** "<postcode> <city> · <programme>" */ meta?: ReactNode; /** at most 6 shown */ facts?: AssetFact[]; /** site photo we hold; omit for none (no placeholder) */ photo?: { src: string; alt?: string } }
/** One per project on the asset page: the package, its services as display chips, the strong Open package button, and this asset's own data for the current service as children. */
/** Retired: use PackageCard. */
export interface PackageStripProps { name: string; service?: ServiceId; completed?: boolean; services?: { label: string; lead: 'done' | 'now' }[]; href?: string; onOpen?: () => void; title?: string; aside?: string; children?: ReactNode }
export interface PagerProps { index: number; total: number; prev?: { label: string; href?: string; onClick?: () => void }; next?: { label: string; href?: string; onClick?: () => void }; /** default "in this package" */ context?: string; /** default "asset" */ noun?: string }
export interface NeedsDecisionRow { id?: string; href?: string; changed?: boolean; package: { main: string; detail?: string }; next: { main: string; detail?: string } }
export interface NeedsDecisionProps { rows: NeedsDecisionRow[]; total?: number; limit?: number; title?: string; /** right slot, e.g. "5 packages" */ countLabel?: string; nameLabel?: string; seeAllHref?: string; onSeeAll?: () => void }
export type IconName = 'access-cap' | 'add-building' | 'alert' | 'arrow-left' | 'arrow-right' | 'battery-storage' | 'building' | 'calendar' | 'check' | 'chevron-down' | 'chevron-left' | 'chevron-right' | 'chevron-up' | 'cross' | 'document' | 'download' | 'edit' | 'ev-charging' | 'eye' | 'external-link' | 'filter' | 'heat-pump' | 'info' | 'led' | 'more' | 'plus' | 'search' | 'solar' | 'trash' | 'upload' | string;
/** The CQuel icon set, recoloured with currentColor. Set CQuelDS.iconBase = '/icons/' to load '<name>.svg' from your own folder. */
export interface IconProps { name: IconName; size?: 16 | 20 | 24; /** icon role token: 'strong' | 'default' | 'disabled' | 'white' | 'active' */ role?: string; /** give a label only when the icon carries meaning on its own */ label?: string; src?: string; className?: string }
export interface Crumb { label: string; href?: string }
export interface BreadcrumbsProps { items: Crumb[] }
/** Programme, package and asset pages. Gaps fixed: crumbs 24 · type label 4 · title 16 · facts; 24 below. Facts with no value are dropped. */
export interface PageHeaderProps { crumbs?: Crumb[]; /** right of the breadcrumbs, e.g. a Pager */ crumbAside?: ReactNode; kind?: 'programme' | 'package' | 'asset'; title?: ReactNode; facts?: ({ label: string; value: ReactNode } | { label: string; select: FactSelectProps })[]; /** package: StatusCard; asset: the site photo; programme: none */ aside?: ReactNode }
export interface TypeLabelProps { kind: 'programme' | 'package' | 'asset' }
/** 11 Dec 2026: the backend's ids. The old ids ('indicative' | 'scope' | 'tender' | 'pricing') still work as aliases. */
export type ServiceId = 'assessing' | 'scoping' | 'tendering' | 'contracting' | 'delivery';
/** 3D service illustration. Only in StatusCard (116) and PackageCard (72). */
export interface ServiceIconProps { service: ServiceId | 'cash' | 'projects-in-delivery' | 'invoices-ready'; /** 116 (StatusCard, Cash picture), 72 (PackageCard), 64 (Overview figure cards) */ size?: number; /** the Overview's trimmed copies (one visual area): cash, projects-in-delivery, invoices-ready, pricing, tender */ trimmed?: boolean; /** no drop shadow (on a tinted card or in a circle) */ flat?: boolean }
/** Package page aside: 'This package is in <service>' and the strong 'See …' button. */
export interface StatusCardProps { service?: ServiceId; href?: string; onClick?: () => void; completed?: boolean; /** 'This package is Closed · <closedOn>', grey icon, no button */ closed?: boolean; closedOn?: string; /** Ops: '<n> assets need fixing first' and the strong 'Fix <n> assets' button instead of the service button */ fix?: { count: number; href?: string; onClick?: () => void } }
/** Detail pages' top bar: Back on the left, account tools (children) on the right. Replaces the app header and section nav. */
export interface DetailBarProps { /** supplier variant: initials on black-7, the only thing on the right */ avatar?: string; backHref?: string; onBack?: () => void; backLabel?: string; children?: ReactNode }
export interface SummaryCardProps { label: string; value: ReactNode; line?: string; /** makes it a filter toggle */ onClick?: () => void; pressed?: boolean }
export interface ListFooterProps { total: number; limit?: number; open: boolean; onOpen: () => void; /** shown after the total when open: "assets" */ noun?: string }
export interface EmptyStateProps { children?: ReactNode; text?: string; action?: ReactNode; /** adds card padding */ inCard?: boolean }
export interface BannerProps { /** 16px icon instead of the dot, in the status text tone */ icon?: IconName; type?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'; title?: string; children?: ReactNode; action?: ReactNode }
export interface ActivityListProps { items: { title: string; text?: string; date: string; aside?: string }[]; empty?: string }
/** type: the file type tag ("PDF", "3 PDF", "12 XLS"). action: Download (download icon) or View (chevron, for a set). */
export interface DocumentListProps { items: { name: string; type?: string; meta?: string; action?: 'Download' | 'View'; href?: string; onClick?: () => void; /** View (eye) before Download */ onView?: () => void; viewHref?: string; /** Ops: a file still being read, or one we couldn't type */ state?: 'reading' | 'unknown'; onChooseType?: () => void }[]; empty?: string }
/** Date first. you: the event still waits on the customer (orange dot). year: shown above the first event of each year. */
export interface TimelineProps { items: { event: string; detail?: string; date: string; year?: string; you?: boolean }[]; empty?: string }
export interface ServicesBarProps { services: { id: string; label: string; count: number; line?: string; href?: string }[]; completed?: { count: number; line?: string } }
export interface ModalProps { open: boolean; title: string; subtitle?: string; children: ReactNode; /** buttons, right-aligned: tertiary Cancel, then the primary */ footer?: ReactNode; onClose: () => void; inline?: boolean; /** px */ width?: number; /** body without padding */ flush?: boolean; /** under the subtitle, e.g. a progress line */ headExtra?: ReactNode }
export interface TooltipProps { content: ReactNode; children: ReactNode; /** 'definition': sentences, up to 300 wide; only for TypeLabel */ variant?: 'label' | 'definition' }
export interface YourActionOnlyProps { checked: boolean; onChange: (checked: boolean) => void; label?: string }
/** Display chip (no onClick, never clickable): 24px (size 'big': 32px, for a package's services), lead done (white, border, tick) | now (accent, dot) | next (dashed); same look on white and grey. Filter chip (onClick): 32px, black when selected. */
export interface ChipProps { children: ReactNode; lead?: 'done' | 'now' | 'next'; /** Display chips only: 'big' is 32px, for a package's services. */ size?: 'default' | 'big'; count?: number; selected?: boolean; onClick?: () => void }

/** Momentum: cumulative lines over months. One accent series (brand-6 + soft fill); others ink, dashed. Hover shows a guide, ringed dots and a tooltip. */
export interface TrendChartProps { labels: string[]; longLabels?: string[]; series: { name: string; values: number[]; accent?: boolean }[]; height?: number; active?: number; label?: string }
/** The asset's Package fact: plain with one option, a menu with several (live first, 'Earlier' group for closed ones). */
export interface FactSelectProps { options: { id: string; name: string; line?: string; earlier?: boolean }[]; value?: string; onChange?: (id: string) => void; label?: string }
/** Asset page Overview: the selected package. Display chips, 'This asset is in <service>' + Open package, and the current service's steps for this asset as children. Omit service for a package the asset has left. */
export interface PackageCardProps { name?: string; service?: ServiceId; completed?: boolean; services?: { id: ServiceId; label: string; lead: 'done' | 'now' }[]; href?: string; onOpen?: () => void; title?: string; aside?: string; children?: ReactNode }

/* ---------- Ops asset setup (v42) ---------- */
export interface FoundValueProps { value: string; file: string; page?: number | string; /** the file's own words */ quote?: string; /** View: eye IconButton, opens the DocPreview at the page */ viewHref?: string; onView?: () => void; /** actions on the right: Use, Enter another */ children?: ReactNode }
/** edit: a value item's edit box; editfile: a file item's upload + Cancel. Both still count as done. */
export type RequirementState = 'open' | 'done' | 'confirm' | 'disagree' | 'nofile' | 'missing' | 'na' | 'edit' | 'editfile';
export interface RequirementRowProps { /** OfferWindow nav target */ id?: string; /** edit.kind: 'value' | 'list' (assets: items {id, label, detail?, group?}, leftOut, noun, title) | 'radio' (options {value, label, detail?, read?}) | 'fields' */ /** C5: warning lines under the value */ flags?: string[]; /** C5: anything under the name (e.g. a SegmentedChoice) */ children?: ReactNode; /** OfferWindow: the selected row */ selected?: boolean; onSelect?: () => void; /** C4: overrides the line under the name */ line?: string; /** missing: the input (420) under the name */ inputBelow?: boolean; /** done/open without Edit; open shows action */ readonly?: boolean; action?: ReactNode; hint?: string; name: string; state: RequirementState; required?: boolean; value?: string; source?: string; unit?: string; found?: FoundValueProps; options?: FoundValueProps[]; uploadLabel?: string; placeholder?: string;
  edit?: { /** C4: 'value' = value, Save, Cancel; 'list' = sites checklist */ kind?: 'value' | 'list' | 'fields'; fields?: { key: string; label: string; unit?: string; value?: number | string }[]; placeholder?: string; items?: { id: string | number; label: string }[]; selected?: (string | number)[]; noun?: [string, string]; title?: string; value?: string; sources?: string[]; source?: string; /** "860 m² · from Kervelstraat_plans.pdf, page 1" */ was?: string; /** shown when the asset has moved on */ warning?: { title: string; text: ReactNode } };
  onUse?: (found?: FoundValueProps) => void; onEnterAnother?: () => void; onUpload?: () => void; onNotAvailable?: () => void; onSave?: (value?: string) => void; onUndo?: () => void; onEdit?: () => void; onCancel?: () => void }
/** s3 header with a count: "Blocking the next step · 1" */
export interface RequirementGroupProps { label: string; count?: number; /** after the count: 'open', 'missing', or ['file', 'files'] */ countLabel?: string | [string, string]; /** pill text instead of the count */ pill?: string; /** Blocking group: accent pill while count > 0 */ urgent?: boolean; children: ReactNode }
/** The drop row only. List files with DocumentList. */
export interface UploadRowProps { onUpload?: () => void; label?: string; /** wording variant, e.g. New programme: 'Drop a site list or plans here' */ title?: string; hint?: string; /** the button's icon, e.g. 'upload' */ icon?: IconName }
/** Fix assets / Edit asset data: a full-screen workspace (side list 280/240 · checklist max 880 · Documents 340). Below 1180 Documents slides in; below 760 one column with an asset picker. dirty: asks before closing. */
export interface AssetWindowProps { open?: boolean; /** preview: draw in place, not full screen */ inline?: boolean; height?: number; mode?: 'fix' | 'edit'; title: string; subtitle?: string; groups: { label: string; count?: number; items: { id: string; name: string; line?: string; toFix?: boolean }[] }[]; value?: string; onSelect?: (id: string) => void; showAll?: { count: number; href?: string; onClick?: () => void }; asset: { name: string; meta?: string; link?: { label: string; href?: string; onClick?: () => void } }; documents?: { items: DocumentListProps['items']; onUpload?: () => void; /** a file open in the Documents column */ preview?: DocPreviewProps }; dirty?: boolean; /** preview states */ confirming?: boolean; docsOpen?: boolean; onDone?: () => void; onClose?: () => void; children: ReactNode }
/** A file open in the Documents column. highlight: only when opened from a FoundValue. */
export interface DocPreviewProps { file: string; label?: string; page: number; pages: number; highlight?: { page: number; value: string; quote: string; before?: string; after?: string }; onBack?: () => void; onPrev?: () => void; onNext?: () => void; onGoTo?: (page: number) => void; /** the rendered page; a placeholder sheet without it */ children?: ReactNode }
export type TallyState = 'no file' | 'to confirm' | 'files disagree' | 'not entered';
export interface OpsAssetRow { id: string; name: string; city?: string; status: 'blocked' | 'ready' | 'started'; statusLabel?: string; blockedSince?: string; required: { total: number; missing: { name: string; state: TallyState }[] }; recommended: { total: number; missing: string[] }; items?: { required?: { name: string; line?: string; state: 'done' | 'open' | 'na' }[]; recommended?: { name: string; line?: string; state: 'done' | 'open' | 'na' }[] }; files?: string[]; href?: string }
/** The Ops package page's Assets table: tallies, rows open in place, filter opens on All, blocked rows first. */
export interface OpsAssetsTableProps { rows: OpsAssetRow[]; title?: string; selected?: string[]; onSelect?: (ids: string[]) => void; selectionAction?: (ids: string[]) => { label: string; type?: 'primary' | 'strong'; onClick?: () => void }; filter?: '' | 'blocked' | 'ready'; defaultFilter?: '' | 'blocked' | 'ready'; onFilter?: (v: string) => void; defaultOpen?: string[]; onFix?: (id: string) => void; onEdit?: (id: string) => void; onOpenAsset?: (id: string) => void; empty?: string }
export interface SelectionBarProps { count: number; action?: { label: string; type?: 'primary' | 'strong'; onClick?: () => void }; onClear?: () => void }
export interface AssistantMessage { from: 'me' | 'assistant'; text: string; file?: string; changes?: string[]; note?: string; onUndo?: () => void }
/** Rough first release: a 400 side panel on the current package. */
export interface AssistantPanelProps { messages: AssistantMessage[]; hint?: string; placeholder?: string; onClose?: () => void; onAttach?: () => void }
export interface AssistantButtonProps { onClick?: () => void; label?: string; /** in the DetailBar: static, 36 high, no shadow */ inline?: boolean }
/** 2px ink outline on a changed cell plus an UPDATED tag. */
export interface UpdatedHighlightProps { children: ReactNode }
/** The assistant's mark: ink circle with the idea icon. */
export interface AiMarkProps { size?: 'default' | 'small'; inverse?: boolean }
/** Round status mark (never a control): done ink with a tick; open dashed ring; na grey dash. */
export interface StateMarkProps { state: 'done' | 'open' | 'na'; size?: number }
/** The full-screen workspace, create layout: content (max 880, aligned left) | side column 380. Below 1024 one column. AssetWindow is the fix/edit layout. */
export interface WorkspaceProps { open?: boolean; inline?: boolean; height?: number; title: string; subtitle?: string; action: { label: string; onClick?: () => void; disabled?: boolean }; /** what's missing while the action is disabled, one thing at a time */ hint?: string; dirty?: boolean; question?: string; closeLabel?: string; confirming?: boolean; onClose?: () => void; side: ReactNode; sideLabel?: string; children: ReactNode }
/** Choose assets from many. The whole row toggles. */
export interface AssetPickerProps { items: { id: string; name: string; place?: string; type?: string }[]; selected: string[]; onToggle: (id: string) => void; onAll?: (on: boolean) => void; empty?: string; noun?: [string, string]; inLabel?: string }
/** What's in the thing being made, in the side column. */
export interface ChosenListProps { title: string; items: { id: string; name: string; place?: string; isNew?: boolean }[]; onRemove?: (id: string) => void; empty?: string; countLabel?: [string, string]; icon?: IconName }
/** A small form that adds an item to a list. */
export interface InlineFormProps { intro?: string; action: { label: string; icon?: IconName; onClick?: () => void; disabled?: boolean }; /** shown while the action is disabled */ needed?: string; /** confirmation after adding (role=status) */ done?: string; children: ReactNode }
/** Supplier tender page (C3): the left column, the tender as parent. No status or action. */
export interface TenderRailProps { /** C15: About the customer, after How this tender runs; the customer name becomes a link to it */ about?: { name: string; who?: string; company?: { label: string; value: string }[]; withCquel?: { label: string; value: string }[]; follow?: string }; solution?: 'solar-pv' | 'heat-pump' | 'ev-charging' | 'led' | string; iconSrc?: string; service: string; title: string; customer?: string; why?: ReactNode; facts?: { label: string; value: ReactNode; note?: string }[]; stages?: StageListProps['stages']; paid?: ReactNode; formLink?: { label?: string; href?: string; onClick?: () => void } }
/** How the tender runs, for everyone. Only in the TenderRail. One 'now' at most. */
export interface StageListProps { stages: { title: string; detail?: string; state?: 'done' | 'now' | 'next' }[]; label?: string }
/** Label | value rows for values that are sentences. */
export interface SpecListProps { /** key facts rows: label left, value right, ~ for estimates */ facts?: boolean; rows: { label: string; value: ReactNode; note?: string; estimate?: boolean }[]; /** 140 label column in a half-width card */ narrow?: boolean; labelWidth?: number | string }
/** How the supplier is chosen. Pass items for the row of three. */
export interface CriteriaTileProps { icon?: IconName; title?: string; text?: string; items?: { icon: IconName; title: string; text?: string }[] }
/** "Go to another tab": a plain white card row. */
export interface LinkRowProps { title: string; text?: string; onClick?: () => void; href?: string }
/** A real map with numbered pin buttons and a SitePopover; pins match the Sites table. */
export interface SiteMapProps { image?: string; width?: number; height?: number; credit?: string; sites: { n: number; name?: string; address?: string; size?: string; files?: number; left: number; top: number }[]; distance?: string; onFiles?: (n: number) => void; defaultOpen?: number; water?: { width?: string; label?: string }; label?: string }
/** 3D illustration per solution. Only in the TenderRail header. */
export interface SolutionIcon3DProps { /** optional package tile: greyscale at 70% */ muted?: boolean; solution: 'solar-pv' | 'heat-pump' | 'ev-charging' | 'led' | string; src?: string; size?: number }
/** Plain information with one secondary action. */
export interface InfoCardProps { tone?: 'warm'; title: string; children?: ReactNode; action?: { label: string; href?: string; onClick?: () => void } }
/** The supplier's indicative offer, upload to sent, in one card. Only start/reading/check need you. */
export interface OfferCardProps { /** sent, with variants: What the customer compares as a VariantTable with every asset */ compareTable?: VariantTableProps; state?: 'start' | 'progress' | 'reading' | 'check' | 'sent'; progressText?: string; onContinue?: () => void; compare?: { label: string; items: InfoCellProps[] }[]; answers?: { title: string; done: boolean; line?: string; onAnswer?: () => void }[]; viewLabel?: string; editing?: boolean; id?: string; cardRef?: any; due?: string; title: string; text?: string; action?: { label: string; icon?: IconName; onClick?: () => void; href?: string }; onDecline?: () => void; declineHref?: string; file?: { name: string; meta?: string }; progress?: number; onCancel?: () => void; onReplace?: () => void; children?: ReactNode; openCount?: number; onSend?: () => void; onCancelEdit?: () => void; summary?: InfoCellProps[]; reads?: { ok: boolean; title: string; text?: string; action?: { label: string; onClick?: () => void; href?: string } }[]; onView?: () => void; viewHref?: string; onEdit?: () => void; sentText?: string; steps?: { label: string; note?: string }[] }
/** Full-width bar fixed to the window's bottom while the OfferCard is out of view. */
export interface StickyActionBarProps { targetId?: string; show?: boolean; title: string; line?: string; onDecline?: () => void; declineHref?: string; action: { label: string; icon?: IconName; onClick?: () => void; href?: string }; rootMargin?: string; inline?: boolean }
/** Find it in this tender; nothing found becomes a question. */
export interface FindFieldProps { /** OfferWindow's right column: no card, s3 label, no pills */ compact?: boolean; index: { text: string; source: string; action?: 'open' | 'download'; onClick?: () => void }[]; suggestions?: string[]; onAsk?: (text: string) => void; onOpenQuestions?: () => void; title?: string; placeholder?: string; defaultQuery?: string; defaultAsking?: boolean; defaultSent?: string }
/** A story card: "<n> <title>". */
export interface ChapterProps { n?: number; title: string; children: ReactNode }
/** A small grey box inside a Chapter. Pass items and cols for the row. */
export interface InfoCellProps { /** C5: out of the expected range (warning ground) */ flag?: string; /** C5: the old value, struck through */ was?: string; /** what the supplier said: blue, cite icon, label 'You said' by default */ own?: boolean; label?: string; value?: ReactNode; note?: string; sentence?: boolean; icon?: IconName; items?: InfoCellProps[]; cols?: number }
/** 2–4 options side by side (Days / Weeks; Yes / No / Not sure yet). A radiogroup. */
export interface SegmentedChoiceProps { label: string; options: (string | { value: string; label: string })[]; value?: string | null; onChange?: (value: string) => void }
/** A warning line with the alert icon: outside the expected range. Never blocks. */
export interface FlagProps { children: ReactNode }
/** The offer's drop row and file list. */
export interface QuoteFilesProps { files: { name: string; kind?: string; meta?: string }[]; reading?: boolean; /** after sending: download buttons, no drop row */ readOnly?: boolean; /** drop row title, default 'Drop your quote here' */ title?: string; defaultAll?: boolean; onUpload?: () => void; onRemove?: (name: string) => void; onDownload?: (name: string) => void }
/** A red question on the supplier's quote. */
export interface QuestionRowProps { question: { key?: string; title: string; asks?: string; read: string; quote?: string; source?: string; sourceHref?: string; onSource?: () => void; question: string; kind: 'text' | 'yesno'; followUp?: string; followUpPlaceholder?: string; /** scope Tag(s): 'Building' | 'Once for the tender' | 'Per heat pump model' */ scope?: string | string[]; /** the answer is a file: the button label, e.g. 'Upload certificates' */ upload?: string }; answer?: { text?: string; choice?: string; wrong?: string }; answerLine?: string; onSave?: (a: { text: string; choice?: string; wrong?: string }) => void; onAttach?: () => void; /** question.upload */ onUpload?: () => void; id?: string; selected?: boolean; onSelect?: () => void; defaultOpen?: boolean; defaultText?: string; defaultChoice?: string; defaultWrongOpen?: boolean }
/** "About <item> in the brief". No card when the brief says nothing. */
export interface AboutCardProps { title: string; quote?: string; source?: string; note?: string }
/** The supplier's offer in a full window, the brief on the right. */
export interface OfferWindowProps { open?: boolean; inline?: boolean; height?: number; phase?: 'start' | 'reading' | 'check'; editing?: boolean; tenderTitle?: string; due?: string; openCount?: number; unanswered?: number; status?: string; about?: AboutCardProps; find?: FindFieldProps; brief?: { facts?: SpecListProps['rows']; asks?: string[]; notKnown?: string; onFullBrief?: () => void; fullBriefHref?: string }; onClose?: () => void; onSaveClose?: () => void; onSend?: () => void; onCancelEdit?: () => void; /** check phase: the left nav (OfferNav sections); ids are the page's section and row ids */ nav?: OfferNavProps['sections']; navActive?: string; children?: ReactNode }
/** A titled part of the OfferWindow; `also` renders "Also in your offer". */
export interface OfferSectionProps { id?: string; title?: string; /** RequirementGroup pill: '11 files', '4 of 4', '3 to answer' */ pill?: string; urgent?: boolean; /** p7 line under the section */ foot?: string; also?: string[]; children?: ReactNode }
/** Offer window left column (check phase): sections in page order, rows under What we read and Questions. */
export interface OfferNavProps { sections: { id: string; label: string; count?: string; urgent?: boolean; rows?: { id: string; label: string; done: boolean }[] }[]; active?: string; onGo?: (id: string) => void; label?: string }
/** Buildings down, the offer's variants across. Totals sum only rows in the offer. */
export interface VariantTableProps { unit?: string; noun?: [string, string]; currency?: string; variants: { key: string; offer: string; term: string; note?: string; wholeOnly?: boolean; prices: Record<string, string> }[]; groups: { name?: string; lot?: string; rows: { id: string; name: string; offered?: boolean }[] }[]; showLeftOut?: boolean; totalLabel?: string; /** optional brief variants not offered */ notOffered?: string[]; caption?: string }
/** A single-price breakdown (lots, per asset, overlapping offers). */
export interface PriceListProps { rows: { label: string; detail?: string; price: string }[]; total?: { label: string; value: string }; note?: string }
/** v65 · Pilot dashboard (26 Nov) */
/** CQuel's services as display chips, the customer's decisions as dots between them. */
export interface RouteGatesProps { services: { id: string; label: string; caption: string }[]; /** after the customer agrees: the first gate done, the first service now */ agreed?: boolean; agreeLabel?: string; agreedLabel?: string; decideLabel?: string; label?: string }
/** The pilot's one card that needs you. */
export interface PlanCardProps { state?: 'proposed' | 'agreed'; /** '13 Oct' */ date?: string; title: string; line?: string; onAgree?: () => void; agreeLabel?: string; onAsk?: () => void; askHref?: string; /** agreed: the strong "Open Estimates ›" */ open?: { label: string; href?: string; onClick?: () => void }; services?: RouteGatesProps['services'] }
export interface PackageTilesProps { tiles: { name: string; optional?: boolean; /** s3 label; default 'In this plan' / 'Optional · you decide later' */ label?: string; solution?: 'solar-pv' | 'heat-pump' | 'ev-charging' | 'led' | string; assets?: string; gives?: string; href?: string; onClick?: () => void; goLabel?: string }[] }
export interface AssetListProps { assets: { id?: string; n?: number; name: string; type?: string; /** the package it's in; none: name in text-tertiary, nothing on the right */ package?: string; href?: string; onClick?: () => void }[] }
/** The "What we have" look: RoundTick, name, where it came from. Newest first. */
export interface TickListProps { items: { label: string; line?: string }[]; /** default 5; more shows "See all" */ max?: number; onSeeAll?: () => void; seeAllHref?: string }
export interface PilotRailProps { name: string; city?: string; assetCount?: number; inPackage?: number; goal?: string; facts?: { label: string; value: string }[]; assets?: AssetListProps['assets'] }
/** v67 · Supplier Overview, Delivery (26 Nov) */
/** Plain information that should stand out, on the info ground (Won through CQuel, Cash picture). Never orange. */
export interface HighlightCardProps { label: string; /** 'cash' */ icon?: string; /** corner: in the soft white circle cut off by the top-right corner (Won through CQuel); side: on the right (Cash picture, 116) */ iconPlacement?: 'corner' | 'side'; iconSize?: number; children?: ReactNode }
/** A supplier Overview figure: figure h3 and label p7 bottom left, the 3D icon (64) top right; the whole card is a link. */
export interface FigureCardProps { value: string; label: string; icon?: 'projects-in-delivery' | 'pricing' | 'invoices-ready' | 'tender' | 'cash'; href?: string; onClick?: () => void }
/** A key figure on the delivery job page: s3 label, h3 value, p7 line. */
export interface KeyCardProps { label: string; value: string; line?: ReactNode; /** the 4px brand-6 bar: Invoiceable now, while there is money to invoice */ needsYou?: boolean }
export interface InvoiceListProps { rows: { job: string; /** 'stage · date' or 'stage · overdue' */ line: string; stuck?: boolean; amount: string; href?: string; onClick?: () => void }[] }
export interface DeliveryPhasesProps { stages: { name: string; lead?: 'done' | 'now' | 'next'; /** '40% · £124,800' ('≈' for plan amounts) */ amount?: string; /** '1 Jul' · 'Likely 28 Jul' · 'Est. 20 Aug' · 'Overdue since 28 Jul' */ date?: string; overdue?: boolean; onDate?: () => void; /** the current stage: 'Upload invoice' or 'Yes, raise it' (primary) */ action?: { label: string; onClick?: () => void } }[] }
export interface PaymentStagesProps { rows: { stage: string; pct: string; amount: string; commission: string; date: string; onDate?: () => void; status: 'paid' | 'issued' | 'stuck' | 'next' | 'estimate'; /** only when an invoice disagrees with the plan */ conflict?: { text: string; onUse?: () => void; onKeep?: () => void } }[] }
export interface JobListProps { rows: { job: string; href?: string; line?: string; /** 'No movement in n days' in status-danger-text */ stuck?: boolean; money?: string; settled?: boolean; stages: { name: string; lead?: 'done' | 'now' | 'next'; date?: string; onDate?: () => void }[]; onProvide?: () => void }[]; /** checking mode: the index of the row being checked */ checking?: number; onLooksFine?: () => void; onChangeDate?: () => void; onSkip?: () => void }
```
