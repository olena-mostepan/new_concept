<!-- Generated from the Obsidian vault (04-design-system), version 69 + vault edits, 21 Dec 2026.
Source of truth: the vault. Edit the notes there, then run _scripts/export_design_system.py; don't edit by hand.
In this folder: README.md (rules), components.md (every component), tokens.json, types.md (props), decisions.md (decisions and settled preferences). -->

CQuel helps property portfolios buy and deliver energy projects: solar, heat pumps, EV charging, LED. The product is calm and black-and-white, and has one loud colour. Orange means **this needs you, or this is where you are**. Use these rules for every customer and ops screen. The Figma file "Cquel. V3" is the source: its variables, text styles and components match the tokens and components here.

## The one rule: orange means "this needs you, or this is where you are"

- `brand-6` (#D93F0B) and its light accent (`bg-accent`, `border-accent`) appear only for two things.
- **What needs the customer:**
  - the `primary` Button (only on pages where the customer acts);
  - the `accent` "Your action" pill;
  - a need that is with the customer;
  - a delivery phase waiting on them ("Confirm dates").
- **Where the customer is, or what's new:**
  - the ChangedDot (changed in 7 days);
  - the tab dot: the current service on the package and asset pages, or something new in a tab elsewhere;
  - the active tab underline;
  - the selected service filter card on a programme page (4px top bar);
  - the `now` display Chip: the step, phase or service where work is under way (light accent, darker border, orange dot);
  - the History dot of an event that still waits on the customer.
- **On Ops data screens:** the 6px dot on a blocked asset (its row in the Assets table and under "To fix" in the AssetWindow); the light accent on the Blocking group's pill while it has open items ("1 open") and on the SelectionBar ("2 selected" in `accent-hover`). StateMarks, the assistant mark and the UPDATED highlight are ink and grey. Found values are light yellow (`bg-warning`): waiting for Ops.
- Everything else is ink and greys: done and later chips, the pipeline bar, checkboxes, progress, hover fills and the black focus ring. Orange never means "the pointer is here".
- **The one black pill** is the selected filter Chip. Tag `strong` stays retired.
- **Dark means go there; orange means do this.** The `strong` Button (`black-7` fill) is the one way on from a page; the `primary` Button is the one action that moves the work on.
- At most one `primary` Button per screen or panel.
- **Orientation pages** (Overview, assets, programmes, services, an asset page, a package Overview) carry no action buttons in rows; rows are links that end in a chevron. They have no `primary` Button: at most one `strong` Button takes its place ("Open EV charging · Voltreny package ›"). Exception: the Pilot dashboard's PlanCard carries `primary` "Agree plan" (the customer's first and only action; 26 Nov).
- Status colours (`status-*`) are for state, never for who something is with, and never a solid fill.

## Content fundamentals

- **Sentence case** everywhere: buttons, pills, headings ("View programme", "Suppliers' action", "Needs your decision"). Capitals only for `s3` column labels.
- **British English**, € or £ in the account's currency, dates as "13 Oct", no weekdays.
- **Services are the customer's language.** Headlines count projects in services and programmes ("137 projects in progress across 2 programmes"). A package goes through its own services, as phases; a service it finished is "passed through", and only a package with every service done is "completed".
- **Words on customer screens:**
  - **asset**: a building or site in the portfolio ("Find an asset", "Assets › Kervelstraat 14", "36 assets"). Never call an asset a "building". "Building" means one building inside an asset (21 Dec 2026).
  - **package**: a group of projects bought and delivered together, the backend's name too since 11 Dec ("Open EV charging · Voltreny package", "Your action: 3 packages"). Never "workstream" in the UI.
  - **project**: one asset × one solution.
  - **programme** (11 Dec 2026, was "batch"): assets grouped around one goal; it holds one or more packages ("View programme", "137 projects in progress across 2 programmes"). German: "Programme" too, as "Asset" stays "Asset". The old Ops "Programmes" and "Programme batches" are now "Legacy programme" and "Legacy programme batch" in Django, read-only; they never show in the UI.
  - **Services**, in route order (11 Dec 2026, the backend's names): **Assessing › Scoping › Tendering › Contracting › Delivery**. The route is one line: Contracting always comes after a supplier is chosen. A service a project skips is "Not required" (a package whose supplier is already selected goes straight to Contracting and shows Tendering as not required). Pricing is gone: a firm price from one supplier is Tendering with one supplier, a quick price is Assessing. Surveys are activities now, not steps. Steps per service: see Steps. Contracting's steps (Product Glossary, 21 Dec 2026): Introductions · Due diligence · Customer approval · Contract negotiation; they can run in parallel, and the end state is a signed contract. Still to confirm: the German service names (in German copy, Scoping is "Leistungsumfang", never "Planung") and a 3D illustration for Contracting (it borrows Pricing's).
- **Ops screens say package and asset too** (10 Nov): the Ops package page, the Ops asset page, the Fix assets and Edit asset data windows, and every data screen use **package** and **asset**, the same as the customer screens. The old ops words (**property**, **workstream**) stay only where an existing Ops tool still shows them, until that tool moves to the backend's new names (11 Dec 2026: Property → Asset, Workstream → Package, Portfolio batch → Programme).
- **Ops data words** are fixed. Use them exactly:
  - **Required**: a check that blocks the asset's next step. **Recommended**: a check that helps but never blocks.
  - **Blocking the next step** and **Recommended, missing**: the two group headers, with a count ("Blocking the next step · 1").
  - **Blocked since**: the date the oldest required item became open.
  - **To fix** and **Done**: the two groups of assets in the Fix assets window ("To fix · 3", "Done · 0").
- **Ops rows say what is there and what is missing**, never who acts: no "you", "customer" or Your action labels on Ops data rows ("Roof area · to confirm" / "420 m² found in Dachplan_Halle_A.pdf").
- **Responsibility** on customer screens is only "Your action". Nothing marks CQuel's or suppliers' action; ops screens keep all four labels ("Your action", "CQuel's action", "Suppliers' action", "Done"). With a count, the label comes first: "Your action: 2", never "2 your action".
- **Every line says something specific.** A next step is one "main / detail" pair that ends with a date: "Choose a supplier" / "results sent 13 Oct". No "waiting N days" counts.
- **No invented future dates or data.** Estimates are labelled ("Est. Nov"). Things not booked yet say so ("Booked · date to confirm"). Nothing the platform doesn't hold: no benchmarks, no "savings".
- **Missing information is taken care of, not broken.** Say who is getting it ("CQuel's action · asked 16 Oct"), not "Missing".
- No emoji and no exclamation marks.
- **Search finds assets:** the placeholder is "Address or city" on Assets and on every service page.
- **Every control has a visible label.** Search fields, dropdowns and inputs carry a label above them (FormField, SearchField, FilterSelect). A placeholder is a hint, never the label. A filter's default value names what it covers: "All programmes", "All services".
- **Orange is a mark, never a strong fill.** On progress bars and summaries it's a 6px dot or the Your action pill, never a bar, a band or a block of orange text. The only orange grounds are the light accent (`bg-accent`) on the Your action pill and the `now` chip, and the 4px bar on the selected service filter card.

## Colour

- Text on `bg-container` and `bg-container-grey` uses four tiers:
  - `text-primary`: body and headings.
  - `text-title`: SemiBold row titles and form labels. It reads heavy but sits a step off black.
  - `text-secondary`: meta and second lines.
  - `text-tertiary`: column labels, counts, placeholders and upcoming steps. It is the lightest grey allowed for text, at 4.8:1.
- Never use `black-4` or lighter for text.
- `border-dark` is the border for every card, input, table and secondary button. `border-light` divides inside a card.
- `bg-container-grey` is the page background. Cards are `bg-container` (white).
- Status is three tones per state. `status-*-bg` is the ground, `status-*-mark` is for dots, icons and borders (3:1), and `status-*-text` is for words (4.5:1).
- Legacy primitives (`green-*`, `dark-green-*`, `blue-6`, `amber-6`) belong to old marketplace screens. Don't use them in new work.

## Type

- Schibsted Grotesk in two weights: 400 for reading and 600 (SemiBold) for emphasis. Never Bold, Medium or ExtraBold.
- Product screens use this subset:

| Style | Size / line height | Use |
| --- | --- | --- |
| `h4` | 24/32 | Page title |
| `h5` | 20/28 | Section |
| `h6` | 18/26 | Programme or group name |
| `h7` | 16/20 | Card title, table group header |
| `h8` | 14/20 | Row titles, values, labels, buttons |
| `p6` | 14/20 | Body and cells; stepper labels (the current one in `h8`) |
| `h9` | 12/16 | Pills, small buttons |
| `p7` | 12/16 | Meta, hints, dates |
| `s3` | 12/16, capitals, +4% tracking | Column labels |
| `h3` | 32/40 | Key figures only |

- `h1`, `h2` and `p1`–`p5` are for the landing page, PDFs and email only.
- Numbers in tables and key figures use tabular figures.
- **Heavier but lighter.** When something must read as structure without shouting, it goes SemiBold in a lighter grey. That covers column labels (`s3` in `text-tertiary`), row titles (`h8` in `text-title`) and form labels.

## Spacing, radius, borders and shadows

- Spacing comes only from `space-*` (4, 8, 12, 16, 20, 24, 32, 40, 48, 56…). Round off-scale values to the nearest step.
- Standard measures:
  - Page side padding is `space-32` (16 on phones), and cards sit `space-16` apart.
  - Card padding is 16, with a 12/16 header.
  - Table cells are padded 12/16, with 32 on the left of the first column for the changed dot.
  - Labels sit 4 from their content, and fields stack 12 apart.
- **Fields, one size:** every field is 40 high (32 for `small`). The text you type or pick and the placeholder are `p6` (14/20) in the product font: search, dropdowns, inputs and textareas alike. Every field label is `h9` (12, SemiBold) in text-title, 4 above, in forms and filter bars. The one exception is the Overview hero search, which is larger because it's the page's main action. Never let a browser default (button font, 13px, serif) show through.
- Radius:
  - `radius-sm` (4): checkboxes and Small buttons.
  - `radius-md` (8): buttons, inputs, check cards and needs panels.
  - `radius-lg` (12): cards and drawers.
  - `radius-image` (10): photos and the Overview hero search.
  - `radius-full`: pills, dots and circles.
- Cards sit flat with a `border-dark` line and no shadow. Only floating things cast one: `elevation-floating` for menus, popovers and tooltips, `elevation-overlay` for drawers and modals, on the `bg-scrim`.
- **Keyboard focus** is a black ring, for accessibility: 2px `black-7` with a 2px white gap (`focus-ring`, `0 0 0 2px #fff, 0 0 0 4px black-7`), `:focus-visible` only, never on a mouse click, never orange. The white gap keeps it readable on the orange primary button and on grey panels. It goes on buttons, icon buttons, links, the Back link, tabs (the orange underline stays inside it), chips, cards you can click, checkboxes and radios.
  - **Fields** (inputs, the search field, Dropdown triggers): a 2px `black-7` border whenever focused, mouse too, since a field is always focused while you type. No halo.
  - **Table rows and menu rows never get a ring or border.** A focused link row gets the `black-2` fill and its name underlined. In a menu, the row under the pointer or arrow keys gets the `black-2` fill; the menu's field already carries the focus.
- **Hover and pressed stay in each element's own colour family.** Orange never means "the pointer is here".
  - Primary (orange): hover `brand-7`, pressed `brand-8`.
  - Secondary, tertiary and icon buttons, filter chips, service filter cards, the FactSelect value: hover `black-2`, pressed `black-3`.
  - Danger: hover `danger-1`, pressed `danger-2`.
  - Table rows: hover `black-1`. Menu rows: `black-2`.
  - Inactive tabs: text to `text-primary` and a `black-3` underline. Links and the Pager: text darkens or underlines, no fill.
  - Fields and summary cards: border to `black-4`. The selected filter chip stays black.
- **Menus:** the chosen row is `h8` with a 16px `check` at the right, no fill. A row may carry a second line in `p7` text-secondary.
- Off-scale gaps use `space-2` and `space-6`; nothing else sits between the steps.

## The concept pieces

- **Chips** (Chip). One component, two looks.
  - **Display** (24px, not clickable) marks where something is: done (white, grey border, round black tick), now (light accent, darker border, orange dot) and later (dashed outline). One look on white and on grey: a later chip's fill is the surface it sits on (`--cq-surface`), so the track line stops at its edge. Two sizes: 24px for steps and delivery phases, `big` 32px (`h8`) for a package's services (PackageCard, package Overview card), so the services read as the level above the steps. A display chip is never clickable.
  - **Filter** (32px, a button): white with a grey count; black with white text when selected. Used for Assets by solution (FilterChips).
- **Package tabs** (Tabs): one row is the package page's whole navigation: Overview, then the content tabs that have data, in service order. Never two tab rows on a page.
- **Service filter cards** (ServiceCards, programme page): All, then each service with projects, with its count. They filter the Assets table below. White; the selected card has a 4px orange top bar; borders never turn dark.
- **Steps** (one service of a package, or of one asset; the step lists are in the Steps README): chips on a track. Done steps are done chips, steps with work under way are now chips with the count ("Installation · 1") and when it started under them, later steps are dashed. A 2px `border-dark` line joins them. Assets that haven't started sit on a plain chip with "3 awaiting start". On a package Overview there are no descriptions, needs panels or buttons.
- **Page headers** (PageHeader) are one component for programme, package and asset pages: breadcrumb, TypeLabel ("PROGRAMME", "PACKAGE", "ASSET" with an "i" that shows the definition), the title in `h4`, then a facts row (label over value, two lines only). The gaps are fixed: 24 · 4 · 16, and 24 below. No meta line, no "See info", no details grid, no staff names on customer screens.
  - Facts: Programme: Goal · Solution · Assets · Packages · Target. Package: Programme · Solution · Assets · Supplier. Asset: Package · In package · Programme · City · Use (the building type), where Package is a FactSelect that picks which package the page shows. A fact with no value is left out.
  - Aside: the package page's StatusCard ("This package is in Delivery" with the 3D service icon and "See delivery ›"); the asset's site photo (260×164, only when we hold one); nothing on a programme.
  - On the breadcrumb row, a Pager steps through the package's assets ("‹ name · 1 of 6 in this package · name ›") when the asset page was opened from a package.
  - InfoDrawer has one use: the supplier asset window (26 Nov; see Supplier screens).
- **Service icons** (ServiceIcon): five 3D illustrations, one per service, plus three supplier figures (`cash`, `projects-in-delivery`, `invoices-ready`; 26 Nov). In StatusCard (116), PackageCard (72), and on supplier pages: the Overview figure cards (FigureCard, 64), "Won through CQuel" and the Delivery "Cash picture" (HighlightCard, `cash`). Never in tabs, chips, tables, filters or nav.
- **Momentum** (TrendChart, dashboards): Started is the one orange line (2.5px, soft orange fill under it); Finished is ink, dashed. Hover shows a dashed guide, the orange point with a white ring and accent halo, the month label in ink, and a floating tooltip with each series' key and value.
- **Asset page: one package at a time, like the package page.** An asset's data belongs to a project (this asset in one package), so the header's Package fact (FactSelect) picks the package. Under the header, one tab row scoped to that package: Overview, then each service the asset went through, the current one with the dot.
  - **Overview:** one **PackageCard** (display chips, the service icon, "This asset is in <service>", the strong "Open package ›", and a grey panel "<Service> at this asset" with this asset's steps), then History and Documents.
  - **A service tab:** a Card "<Service> at this asset" with its date (or "From <package> · <date>"), the steps, then the asset's figures in a DetailsGrid.
  - Never on the asset page: offer counts, the brief, supplier matching, other assets.
- **Delivery phases** follow the product's delivery view: Start → Design & survey → Installation → Commissioning → Handover → Complete. Every date says where it comes from: Start's is "Contract start date", "Contract signed", "LOI signed" or "From invoice · date to confirm"; others "Site check report", "From invoice · date to confirm" or "Estimate". PhaseStepper draws them as chips on a track with the date and its source under each; in table rows, one chip for the phase the asset is in. A phase waiting on the customer shows "Confirm dates" with the orange dot.
- **Overview: Needs your decision** (NeedsDecision): its own card, three packages newest first, with "See all n" when there are more. Only when something is with the customer.
- **Lists filtered by one value** (Assets by solution) use FilterChips above the FilterBar instead of a select.
- **Tables** on service pages: groups Needs your decision / In progress / Passed through (Delivery: Completed). Only the first column is SemiBold. The whole row is a link with a chevron at the end; no View or action buttons on customer screens. Rows changed in the last 7 days show the ChangedDot and sort first.

## Moves

An asset joins or leaves a package (split, moved to another package, continued, tendered again). One wording on every page, with the package name and no reasons.

| Where | Wording |
|---|---|
| IN PACKAGE (package Assets table) and In package (asset fact) | Since <date> · Joined <date> · On hold since <date> · Left <date> · <how> |
| <how> | split · moved · continued · tendered again · not chosen · dropped |
| Second line (package table only) | the other package's name; never a reason |
| History (Timeline) events | "Joined package", "Left package · <how>", "On hold"; detail line: the package name |
| Programme Packages tab, HOW IT CAME | "From <package> · <how>", or "Started <date>"; a closed package: "Closed · <n> at the start" |

- **No reasons on screen.** A reason only appears if someone has recorded one, and the demo data has none.
- **Never** "migrated", "transferred", "reallocated" or "removed".
- **Programme page:** two tabs, "Assets (<n>)" and "Packages (<n>)". ServiceCards count assets and filter only the Assets tab; "Dropped" and "Moved out" cards appear only when there are any, in text-tertiary. Closed packages fold into one "<n> closed" row on the Packages tab. Recent activity sits under the tabs.
- **A closed package's StatusCard:** "This package is / Closed · <date>", grey icon, no button.

## Ops asset setup and editing

The Ops package page, the Ops asset page, the AssetWindow (Fix assets, Edit asset data) and the assistant. They keep the customer pages' structure and add the pieces below. Example throughout: package Solar PV · Assessing, Flagship sites, 6 assets.

- **Checks:** each service has a list of checks per solution. **Required** blocks the asset's next step; **Recommended** helps and never blocks. An asset is **blocked** while any required item isn't Done; **Blocked since** is the date the oldest required item became open. Item states: Done, to confirm, files disagree, no file, Not available (RequirementRow).
- **Pieces:** StatusCard with `fix` ("3 assets need fixing first", "Fix 3 assets"); the **OpsAssetsTable** (status, Required and Recommended tallies, rows that open in place, FilterChips opening on All, selection with the SelectionBar); the **AssetWindow**, a full-screen workspace (side list · checklist · Documents column) with RequirementGroup and RequirementRow (FoundValue inside), the drop zone, DocumentList and **DocPreview**; the asset page's Data card (a read-only Table); AssistantPanel, AssistantButton and UpdatedHighlight.
- **Workspace (11 Nov 2026):** the AssetWindow is full screen, not a modal: top bar with Close, title and Done; the side list, the checklist (at most 880, centred) and Documents scroll on their own. Below 1180 Documents slides in from the right ("Documents · n"); below 760 one column with an asset picker. Files and the drop zone live in the Documents column; View (`eye`) opens a file there, and a found value's View opens it at the value's page with the words highlighted.
- **Saving:** every change is saved by its own button: "Use 420 m²", "Save 820 m²", "Not available", or an upload. Nothing autosaves; Done only closes. Closing a window with an unsaved edit asks first ("You have an unsaved change. Close without saving it?").
- **A value read from a file is never used until Ops confirm it,** and values that disagree are never chosen for Ops, by the window or by the assistant.
- **Look: a checklist** (Olena, 10 Nov, direction A, from the previous app; UI review 10 Nov). Each item is a row with a 20px round StateMark (ink with a white tick when Done, a dashed empty ring when not, grey with a dash when Not available; round because it is a status, never a control), the name in `h8` and a `p7` line. Section labels are `s3` capitals in text-tertiary with the pill at the right end ("1 open", "3 missing", "3 files"). A found value is a light yellow box with the warning-coloured `info` icon: "Found 420 m² in Dachplan_Halle_A.pdf, page 2", the file's words, and Use / Enter another on the right.
- **Alignment:** a row is a grid of 20 (mark) · text · actions. Actions sit at the right end, centred against the name and its line: Edit and Undo, the item's upload and Not available, the input with Save. A found value or the edit box opens under the name, starting at the text column. On narrow screens the actions drop under the name.
- **Buttons,** one `primary` per screen or panel:
  - `primary` (orange): the one action that moves work on: "Start estimates for 2" in the SelectionBar, and "Save <value>" in an open edit.
  - `primary` also for Done at the right end of the AssetWindow's top bar (Olena, 10 Nov): it closes the job Ops came to do. In an open row of the Assets table, "Fix this asset" is the primary; "Edit data" is `secondary`.
  - `strong` (dark): "Fix 3 assets" in the StatusCard.
  - `soft` (grey fill, no border; new 10 Nov): per-item actions on white rows ("Upload bills or meter data", "Not available", Save next to a missing value, "Another value").
  - **`soft` never sits on a grey or tinted surface** (FoundValue, the edit box, the upload row, grey panels). There the button is `secondary`: "Use 420 m²", "Enter another", "Upload documents", Cancel in the edit box, "Choose a type".
  - `tertiary`: Edit (with the `edit` icon) and Undo on the right of a row.
  - **Cancel always sits next to Save,** in the same button group.
  - "Use <value>" stays `secondary`: several items can wait at once, and orange on each would make a column of orange buttons. The edit's "Save <value>" is the primary because only one edit is open at a time; its label follows what is typed.
- **Editing:** while an item is open for editing it still counts as Done; the asset doesn't turn blocked, and the side list and table don't change until Save or Cancel. A value item (address, usable roof area, roof covering) opens the edit box; a file item (consumption data, plans, roof drawings) opens its upload with Cancel. After saving a change on an asset that had moved on, its Estimate step line reads "Roof area changed · check the estimate".
- **History:** every saved change becomes a Timeline event with the old value ("Usable roof area changed · 820 m² · from Kervelstraat_roof_2026.pdf · was 860 m²", "Usable roof area added · 1,150 m² · from Roof_layout_HH.pdf"), whoever made it, the assistant included.
- **Side list lines:** the first blocking item ("Roof area · to confirm"); "Nothing blocking" for an asset with nothing open; "Ready for Estimate" for a ready asset in Fix assets.
- **Workspace, create layout (12 Nov 2026):** New programme uses the same full-screen frame as Fix assets: content (at most 880, aligned left) | side column 380 on `black-1` with the programme's fields and its ChosenList. The action ("Create programme") is in the top bar; while it's disabled a hint before it says what's missing, one thing at a time. Finding assets: AssetPicker (Search, From files), UploadRow with the site-list wording, InlineForm (Add manually). Below 1024 one column; below 640 the close check wraps under the title and the hint hides. No Stepper and no Continue / Back footer on creation flows.
- **Assistant button:** on Ops package and asset pages it sits in the DetailBar before Questions (inline, 36 high, no shadow). The assistant keeps the ink colours; no blue in the system.
- **Documents** on the asset page list the files, with no drop zone. Files come in through Upload documents, an item's own upload, the drop zone in the AssetWindow's Documents column, or the assistant.

## Pilot dashboard (26 Nov 2026)

The customer dashboard for a pilot, built in the prototype's customer version (Pilot account, Dashboard → Pilot), reworked after Philippa's test (`claude/research-philippa-pilot-test-2026-11-26.md`).

- **When:** a customer with one programme whose plan is proposed or just agreed. It lasts while the programme has one active package, or all its packages sit in the same service. When packages split across services, or a second programme arrives, the customer gets the Mature dashboard.
- **Layout:** two columns on the same left and right edges as the app header (`max-w-screen-2xl`, 40 each side on large screens), 32 between them. Below 1024 the left column moves on top.
  - **Left:** the programme, PilotRail (360, white, a `border-dark` line on the right; the white runs to the window's left edge): header band, Goal, facts (Solution · Packages · Plan proposed), Assets (AssetList).
  - **Right:** the page title "Welcome back, <name>" (`h4`), then the work, cards 16 apart, in this order: **PlanCard** (with RouteGates) → **Packages** (Card with PackageTiles) → **What we still need** | **Documents** (two columns, one below 1024).
  - Not on this page: Recent activity, a map, "What we have" (now Documents).
- **PlanCard** is the one card that needs you: proposed has the 4px `brand-6` bar, "Your action", `primary` "Agree plan"; agreed has no bar or pill and a `strong` "Open Assessing ›".
- **RouteGates:** services as display chips, the customer's decisions ("You agree the plan", "You decide: go on or stop") as StageList dots; every label `p7`, only the current gate `h9`.
- **Packages:** tiles, solid for included, dashed for optional; the `s3` label says which ("IN THIS PLAN", "OPTIONAL · YOU DECIDE LATER", after agreeing "ASSESSING · STARTED 19 OCT"). Optional packages don't start on Agree plan.
- **What we still need** (proposed; right meta "After you agree the plan") / **What we need from you** (agreed; right the "Your action" pill): NeedsPanel `bare`, "<asset> · <why> · asked 19 Oct" (the date only once agreed). Only the included packages' needs.
- **Documents:** TickList, "from CQuel · 13 Oct" or "received 6 Oct", newest first, right meta "<n> files"; past five, the newest five and "See all" (not built yet).
- **Small rules:**
  - Dates on received files carry a verb: "received 6 Oct".
  - The programme page of a proposed plan sends the customer to the dashboard.
  - Asset page header facts: Use (the building type) after City.
  - Asset names are addresses; the type line says what the building is.
- **German:** "Plan freigeben" (Agree plan), "Plan für {0} freigeben", "Sie geben den Plan frei" (You agree the plan), "Sie entscheiden: weiter oder Stopp", "IN DIESEM PLAN", "OPTIONAL · ENTSCHEIDUNG SPÄTER", "erhalten am {0}", "von CQuel · {0}", "<Service> öffnen" (Open Assessing; the German service names are still to confirm).

## Supplier screens

What an invited or working supplier sees: the **Overview** (their home), the **Tenders** list and one tender at a time (Overview, Assets & documents, Questions), and **Delivery** (their jobs, one job page each). Example: Solar PV on 3 roofs in Blackpool, for Blackpool Pleasure Beach. Updated for C3 (18 Nov 2026): the tender is the parent, the process and the supplier's own steps are told apart, finding and asking are one field, the job has a real map, and the page reads as a short story.

- **Same system.** The same tokens, type and orange rule: orange means "this needs you": the OfferCard's top bar, the Your action pill, the `now` chip, the current stage dot.
- **Responsibility** is only "Your action", as on customer screens.
- **Page layout** (settled with Olena, 18 Nov):
  - **Top bar:** full window width, white, a `border-dark` line under it, 64 high, sticky. Its content (Back to Tenders, the avatar) sits in the page column with 32 padding.
  - **Page column:** at most 1536 wide (`max-w-screen-2xl`), centred. Inside it the 400 TenderRail on the left and the main column on the right (`bg-container-grey`, padding 24/32/112).
  - **Wide screens:** the left margin is white, continuing the rail; the right margin is `bg-container-grey`, continuing the main column. No other colour shows in the margins.
  - The rail's header band stops at the rail's edge. It doesn't run into the left margin (tried and dropped).
- **Rail:** what the tender is, why you were invited (a `neutral` Banner with the `info` icon), up to four facts, how the tender runs (StageList), **About the customer** (C15, 24 Nov: the company, then With CQuel; the customer name in the header links to it; public facts only, checked and dated by Ops, no empty or negative rows; no section and no link without customer details), how CQuel is paid (InfoCard `warm`). No status and no action in the rail.
- **Overview, in this order:**
  1. OfferCard: "Send an indicative offer", due date, "Upload your quote" (`primary`), Decline under it, and the supplier's own steps (Upload your quote · Check what we read · Send it).
  2. FindField: "Find it in this tender"; nothing found becomes a question to CQuel.
  3. Chapter 1 The job: lead line, the SiteMap beside four InfoCells (3fr : 2fr, cells 2 × 2), the seafront note and "Assets & documents · 3 assets, 7 files ›".
  4. Chapter 2 What you price: Included · Not included · Send us.
  5. Chapter 3 What nobody knows yet: CQuel is asking the customer · Checked at the site visit.
  6. Chapter 4 How the customer chooses: Price · Timing · Quality (InfoCells with icons), then the contract line with a link to the Commission Form.
  - **Without a map** (24 Nov): The job shows its facts as 4 InfoCells in one row, and Assets & documents shows the documents card full width.
  - StickyActionBar: a full-width bar fixed to the bottom of the window (72 high, content in the 1536 column) with the offer's action while the OfferCard is out of view. Never both at once.
- **The indicative offer (C4–C5 18 Nov, window 19 Nov, check stage 24 Nov):** the Overview keeps the OfferCard (start · in progress · sent); the flow itself is in the **OfferWindow**, a full window like the Ops AssetWindow. In the check phase it has three columns: the **OfferNav** on the left (240, white, `border-dark` rule: Your files · What we read · Questions · Also in your offer, with rows under What we read and Questions; it follows the scroll), the offer in the middle, the brief on the right (AboutCard for the selected row, FindField `compact`, the brief in short).
  - **Page sections** in nav order, each an OfferSection with a RequirementGroup header: **Your files** (QuoteFiles; more than 5 show 4 and "Show all 11 files") · **What we read** (RequirementRows with flags; only a missing unit blocks sending) · **Questions** (QuestionRows, closed until answered; sending with questions open is allowed for now) · **Also in your offer**. Footer: the status line and "Send your offer".
  - **Check rows:** Assets (Checkbox list grouped by location, "All here" / "None here"; left-out assets grey "Left out", never amber) · How you're offering (Radio list of the structures Ops enabled, "We read this" on the one we read) · If only some buildings are awarded (only for one offer for all; Yes / No) · Prices (**VariantTable** for a quote with variants: buildings down, variants across, conditions once above, location rows with lot and count once, Total a year; **PriceList** for lots, per asset, overlapping offers; "Total price" for one price) · Terms · Start · Duration · Warranties. Edit opens the grey edit box (Save `primary`, Cancel `secondary`).
  - **Variants:** only the variants the brief defines (suppliers can't add their own). A required one missing is a Flag on Prices; an optional one not offered is a `p7` line under the table.
  - **Removed (24 Nov):** "What this tender needs" and the Variants row. Missing required documents are questions answered by an upload ("Upload certificates", "Upload COP table"); scope Tags (white, `border-dark`, xsmall): Building · Once for the tender · Per heat pump model.
  - **Brief changes:** CQuel emails invited suppliers; the UI shows only a "Changed <date>" tag on the changed line. No brief levels in the UI.
  - **After sending** the card shows "What the customer compares" (Price · Speed · Quality InfoCells, flagged or changed; with variants the VariantTable with every asset, "Not offered: open to other suppliers") and "Your answers"; each chapter gets an `own` InfoCell (You said). Every change after sending notifies CQuel. The StickyActionBar offers "Upload your quote" or "Continue your offer" and hides while the window is open and after sending.
- **The Tenders list (19 Nov, C11 option B without the preview pane):** the supplier's home is the Tenders list: every tender they're invited to, in one list. It uses the same layout as the customer and ops service lists; there is no separate list pattern for suppliers. Options A (grouped list), B with a preview pane and C (invitation cards on top) stay on the canvas for reference only.
  - **Header:** as the customer app header: the company's first letter in a 32px `black-7` square (`h8`, white), the "Powered by CQuel" pill (`p7`, `border-dark`, `bg-container-grey`), the supplier's name in `h5`, the round avatar on the right (32, `border-dark`, `bg-container-grey`, `h9`). No Questions link and no primary button. The nav row under it uses the same nav links (active: `h8`, 2px `brand-6` underline); only sections with content show: **Overview · Tenders · Delivery** (26 Nov; Questions, Surveys, Contracts come later). The same header on every supplier page. The tender page keeps the DetailBar supplier variant; its back link "Tenders" goes to this list.
  - **Page:** PageHeader "Tenders" with the ChangedDot key ("Changed in the last 7 days"), no facts row. FilterBar with one select: Search ("Tender or customer"), Solution (FilterSelect, only solutions the supplier has tenders in), YourActionOnly (`label` "Your action only"), Clear filters once anything is set.
  - **Groups:** one white card per group, in this order: **Needs you · In progress · Closed**; empty groups are hidden. Needs you: anything the supplier must do (new invitation, offer not sent, offer started, sign the Commission Form, add visit dates). In progress: offer sent, visits booked, waiting on the customer or CQuel. Closed: not shortlisted, declined, deadline passed with nothing sent; rows muted (`text-tertiary`), as in "Passed through".
  - **Table** (24 Nov): TENDER · ASSETS · STAGE (ENDED AT in Closed) · NEXT STEP (OUTCOME in Closed) · pill (120) · chevron (16); grid `1.6fr 64px 0.7fr 1.1fr 120px 16px`, gap 24. The assets count is back (it matters to suppliers); no Solution column, no buildings line. Rows follow the Table rules: the whole row is the link, the name in `h8` text-title with the customer under it in `p7` text-tertiary when we have it. STAGE is the tender's own stage (Indicative offer · Shortlist · Site visit · Final offer). **No solution icons in rows**; the Solution filter stays. NEXT STEP is a main / detail pair in the offer card's words; the main line is `h8` when the row needs the supplier, `p6` otherwise. Only Needs you rows carry the "Your action" pill; nothing else is coloured. ChangedDot marks a new invitation not opened yet, in the 32 left padding.
  - **Row states:**

    | State | Group | Next step / Outcome |
    |---|---|---|
    | Invited, not opened | Needs you | Indicative offer due 9 May / New invitation (+ ChangedDot) |
    | Invited, opened, nothing uploaded | Needs you | Indicative offer due 9 May / Not started |
    | Offer started, not sent | Needs you | Finish your offer / due 9 May |
    | Offer sent, before the deadline | In progress | Offer sent / you can change it until 9 May |
    | Shortlisted, form not signed | Needs you | Sign the Commission Form |
    | Form signed, visit dates missing | Needs you | Add visit dates / 2 of 3 assets |
    | Visits booked | In progress | Site visit 14 May |
    | Not shortlisted | Closed | Not shortlisted / feedback from CQuel |
    | Declined | Closed | You declined / 26 Apr |
    | Deadline passed, nothing sent | Closed | No offer sent / deadline was 20 Dec |
  - **Open:** does "Not for us" ask why? Do unanswered invitations expire? Final offer and winning states aren't designed yet.
- **Two kinds of progress, never alike:** the tender's stages (StageList, dots on a vertical line, in the rail, the same for everyone) and the supplier's own steps (Steps chips on a horizontal track, in the OfferCard).
- **Assets & documents:** "Documents for all assets" (DocumentList in a Card, "Download everything" in the header) and the Assets table with per-asset download and "View asset ›". The list of assets lives here, not under the map.
  - **The asset window** (26 Nov; only in tenders with more than one asset): "View asset ›" opens InfoDrawer with `band`: "Asset 1 of 4", the asset name (`h6`), the address, Previous / Next and Close; facts (Buildings · Homes · Heat load, or System for one site); Buildings and Files sections; footer `strong` "Open asset page ›". Not built: "Also in your tenders" (only tenders the supplier is invited to, hidden when none).
- **Asset page in a tender** (26 Nov, `/tenders/<tender>/assets/<asset>`): only what the brief holds; the tender stays the only place to offer. DetailBar "← Tender". PageHeader: breadcrumb Tenders › <tender> › <asset> with the Pager ("‹ prev · 1 of 4 in this tender · next ›"), TypeLabel ASSET, facts Address · Customer · Buildings · Homes · Heat load. Cards: **Buildings** (Table: Building · Size · Existing system, a note as a second line) and **Documents**. It must not look like the tender page: no rail.

### Supplier Overview (26 Nov)
`/supplier`, the supplier's home.
- PageHeader "Overview". A row of five cards: **Won through CQuel** (HighlightCard, the corner `cash` icon in its white circle; Agreed and Signed as two `h3` figures), then four **FigureCards**: Projects in delivery · To invoice, next 90 days · Invoices ready to raise · Active tenders (figure and label bottom left, 3D icon 64 top right, the whole card a link). No coloured icon tiles.
- Under them, two columns: **Invoices coming up** (Card with "See all"; InvoiceList, rows link to the job page) and **Recent activity** (Card; the EmptyState line "No recent activity yet." until the platform records events).

### Supplier Delivery list (26 Nov)
`/supplier/delivery`. Same data, review flow and windows as today; only the drawing is the system's.
- PageHeader "Delivery".
- **Cash picture:** HighlightCard `side`: `s3` "Cash picture"; the sentence in `h6` weight 400 with the two amounts SemiBold ("Based on this picture, you'll invoice **£x** over the next 3 months and owe CQuel **£y** commission."); a `p7` text-secondary note; the `cash` icon 116 on the right. No buttons.
- **Your jobs:** one Card with JobList (rows, no column header; checking mode as in JobList).

### Supplier asset page in delivery: the job page (26 Nov)
`/supplier/delivery/<job>`. Today's job page in the system; behaviour unchanged.
- DetailBar "← Delivery". PageHeader: breadcrumb Delivery › <asset>, TypeLabel ASSET, facts Solution · Size · Customer · City, the photo 260×164. Tabs: only those with content (Delivery today).
- **Key figures:** three KeyCards: Invoiceable now (the one card that needs you: 4px `brand-6` bar while there is money to invoice; no orange fill, no pill) · Job value · CQuel's commission.
- **Delivery phases:** Card with DeliveryPhases (chips, "% · amount", one date line that carries confidence, one `primary` on the current stage when it needs you).
- **Payment stages and dates:** Card with "Edit plan" (`secondary` small) and PaymentStages.
- **Additional invoices:** Card with the link Button "Provide an additional invoice" and a `p6` text-secondary body.
- **Not yet in the system:** the delivery flow's modals (change date, upload invoice, edit plan) still use the old styles.
- **Questions:** questions sent from the FindField or the Questions form ("About" Select, "Your question" Textarea, "We reply here and by email.", `secondary` "Send question", disabled until there is text). The tab shows a count once there are any: "Questions (1)". Empty: "No questions yet".

### Words (C3)
- One name per thing: **indicative offer** (the stage), **your quote** (the file), **Commission Form** (the document: "Read the Commission Form", never "See the terms"). Never "first price".
- Tender, **asset** (24 Nov: supplier screens say asset wherever they said site: labels, columns, "View asset", "Assets & documents"; a supplier never sees "package" or "programme"), final offer, site visit, commission. British English; the currency follows the tender (€ for Hamm).
- Inside a multi-building asset, one property is a **building** (agreed 21 Dec 2026).
- **Each fact once on a page:** the rail holds the headline facts, the job chapter holds what is special about this job, the OfferCard holds the deadline.
- Write for any number of assets: "every asset", not "the three assets".

### Decided rules
- **The one card that needs you** (17 Nov): a 4px `brand-6` top bar, with the Your action pill and the page's `primary` Button. At most one per page (the OfferCard). The selected service filter card keeps its own 4px bar.
- **Status colours stay for state** (17 Nov). Plain information goes on Banner `neutral` or a plain Card. C3 sets two exceptions on the supplier page, both kept (Olena, 18 Nov): the TenderRail header band (`status-info-bg`, the tender as parent) and InfoCard `warm` ("How CQuel is paid"). "Why you were invited" is a `neutral` Banner with the `info` icon, not the blue info ground.
- **The info ground for plain information that should stand out** (26 Nov): besides the TenderRail band, `status-info-bg` + `status-info-border` with an `s3` label in `status-info-text` is allowed on supplier pages for the Overview "Won through CQuel" card and the Delivery "Cash picture" card (HighlightCard), and the asset window's header (InfoDrawer `band`). Never orange for these: orange stays "needs you".
- **Grey boxes need borders** (18 Nov): InfoCells and grey panels take a 1px `border-dark`.
- **Row actions on supplier screens:** supplier tables may carry actions in rows (download, "View asset ›"). Customer tables keep "no action buttons in rows".
- **No tabular figures for money** (24 Nov): `tabular-nums` spreads the commas in Schibsted Grotesk and reads as monospace.
- **Pins are never orange:** a selected map pin is "selected", not "needs you".

### Accessibility (for the build)
- Map pins are real buttons with names; the SitePopover's Close is reachable by keyboard; "Sites & documents" is the text alternative to the map.
- FindField's title is its label; results are buttons; the Sent row is a `status` region.
- The Decline link is 14px, not 12.
- The StickyActionBar is `aria-hidden` and can't be clicked while it's off screen.

### Not decided yet
- Should open questions block Send? Today no.
- Can suppliers see a customer's other open tenders ("What could follow")? Do Ops switch it per customer? Which projects count as "Tenders with CQuel" (from Brief Ready, or Draft too)?
- `soft` buttons: the DS asks for `soft` on white rows; the concept build has none yet and uses `secondary`.
- Expected ranges (who sets them, e.g. panel warranty at least 25 years): ask David and Ops; the build uses David's figures.
- Reply time for questions, and whether answers that change the brief go to every supplier, are still to confirm with Ops.
- Later: "How to pitch to this customer" as its own block in the rail.
- **Tabular figures** (26 Nov): Schibsted's tabular comma puts a wide gap in "£124,800". Amounts and `h3` key figures use normal figures (`font-variant-numeric: normal`) for now. To decide: keep tabular only for columns of plain integers, or fix the font feature.
- **An icon on `link` Buttons:** the link Button drops its icon; "Provide an additional invoice" wants the `upload` icon.
- **Job names in `text-title`** (a step off black): kept as the row-title rule unless decided otherwise.

## Page furniture

- **Two kinds of page, two tops.**
  - **Section pages** (Overview, Assets, the five service lists; ops Portfolio and Workstreams): the app header and the section nav.
    - **Header:** the customer's own logo when we hold it, otherwise their initial on a black-7 square with white text, never orange. Then "Powered by CQuel" and the account name. On the right: Questions, the avatar.
    - **Nav:** Overview · Assets | SERVICES · the five services. The active item has the 2px `brand-6` underline; a dot after a service shows something in it changed.
  - **Detail pages** (programme, package, asset, ops programme: anything opened from a list): the **DetailBar** instead. Back on the left, the same tools on the right, no logo and no section nav. Back returns to where you came from (or up one level if you landed there directly); the breadcrumb under it shows where the page sits. Never both bars on one page.
- **Breadcrumbs follow the levels:** "Overview › <programme>", "Overview › <programme> › <package>" (wherever it was opened from), "Overview › <programme> › <package> › <asset>" from a package or "Assets › <asset>" from the Assets list.
- **PageHeader** with **Breadcrumbs**, then the page's cards 16 apart. (The header's 24 bottom gap sits above the first tab row or card.) Lists of more than 10 end in a **ListFooter**.
- **SummaryCard** for counts at the top of a list; **ServicesBar** for the Overview's Services card.
- **ActivityList**, **DocumentList** and, on asset pages, **Timeline** ("History"): date first, newest first, an orange dot only on an event that still waits on the customer.
- **Buttons with icons:** a 16px icon on the left for actions; on the right only the chevron, on a button that goes to another page. **IconButton** for icon-only actions (Close, Download, More), always with a label that becomes its tooltip.
- **EmptyState** for anything with nothing to show, and **Banner** for errors and page-level messages.
- **Dropdowns** (Select, FilterSelect, FactSelect) all open the one CQuel menu: white, `border-dark`, `radius-md`, floating shadow. The chosen row is SemiBold with no fill; the row under the pointer or keyboard gets the light accent. Never the browser's menu (no blue). The field's arrow is the `chevron-down` icon, vertically centred, 12 from the right.
- **Progress** and **PlanTrack** are unused for now.
- **Modal** for one short task (confirm a date). The AssetWindow is not a Modal: it is a full-screen workspace. **Tooltip** on every icon-only button.
- **Theme:** light only, for now. There are no dark tokens; don't add half of one.

## Iconography

- Use the CQuel icon set under Icons through the Icon component, not lucide or emoji.
- The icons are drawn on a 24 grid with about a 2px line, rounded caps and a single colour. Every shape uses `icon-dark` (#4D5761) in Figma, and the SVG files carry that ink.
- Sizes are `icon-16` (buttons, inputs, table rows), `icon-20` (card headers, menus) and `icon-24` (empty states).
- Recolour with the icon roles: `icon-strong` beside a title, `icon-default` for muted icons, `icon-disabled`, `icon-white` on dark fills, and `icon-active` (orange) only for something that needs the customer.
- Icon-only buttons are square (40, 32 or 24) and always have a tooltip.
- **3D illustrations** (ServiceIcon, SolutionIcon3D) are not icons. They stay out of tabs, chips, tables, filters and nav. Allowed: StatusCard, PackageCard, the TenderRail band, package tiles, and on supplier pages the Overview figure cards (64, top right), the "Won through CQuel" card and the Delivery "Cash picture" card (`cash`). Files are 234×234 PNG (2× the largest use), about 30–55 KB; the Overview uses trimmed copies (asset group "Overview") scaled to one visual area. On a tinted card the illustration sits in a soft white circle (white at 55%) cut off by the card's top-right corner, with the text in front of it.

## Logo

- Use `cquel-logo.svg` from Logos, the CQuel wordmark. Use it as provided: never redraw it, recolour it or put it on a coloured ground. Keep at least the height of the "l" clear around it, and keep it 80px wide or larger.
- Its oranges (#FF4700 and #E9571F) belong to the logo only. Product UI orange is always `brand-6`.
- `cquel-compact.svg` is the old green compact mark. Don't use it.
