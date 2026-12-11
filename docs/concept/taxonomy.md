# Package taxonomy — customer side

Copy of the claude.ai project doc `claude/taxonomy.md` (13 Oct 2026), with round-1 changes marked and the platform renaming of 11 Dec 2026 applied (batch → programme, workstream → package, the new services and steps).
The package is the main unit the customer sees. Everything else sits above it, inside it, or attaches to it.

In code the old names stay: a programme is `Batch` (`batchId`) and a package is `Workstream`. The UI only says programme and package.

## 1. Structure — what the customer has

```
Portfolio
├── Programmes     assets + goal
├── Packages       one service × one solution        ← main unit
└── Projects       asset × solution
                   in one package at a time
```

Programme and package are two different groupings of projects. A package can hold projects from more than one programme (seen in practice), and assets and projects can join or leave both. Round 1: in the UI, packages are always shown under their programme — they must not float on their own.

| Name | What it is | Contains |
|---|---|---|
| **Portfolio** | All of a customer's assets | Assets, programmes. Optional goal strapline (idea, not decided) |
| **Programme** | Assets grouped around one goal — the customer's original ask. Predefined by ops. Can span several solutions and hold several packages. Assets can join or leave; an asset can be in several programmes. (Was "batch" until 11 Dec 2026.) | Name, goal (free text), assets. Its solutions and packages are worked out from its projects. |
| **Asset** | One customer building or site | Name, address, coordinates |
| **Solution** | A type only, no details | Generic · Solar PV · EV Charging · Air Source Heat Pump · Lighting |
| **Package** | One run of services for one solution — "a group of assets with a plan". (Was "workstream" until 11 Dec 2026.) | Service, solution, supplier, owner, summary, requirements, brief (Tendering only), files, closed date, projects |
| **Project** | One asset × one solution. Same project while it moves through services. In one package at a time. | Asset, solution, programme, package, step, waiting on (+ reason), supplier matches, site visits |

A project's solution and its package's solution are always the same.

## 2. Process — how work moves

| Name | What it is | Contains |
|---|---|---|
| **Service** | A process CQuel runs. Set on the package. | Entry condition, steps, definition of done |
| **Step** | A stage of a service, stored on the project. Kept light. | Name, order |
| **Transition** | A project entering, moving within, moving between or leaving packages, with the reason | Project, from → to package and step, reason, moved by, moved at |

### Services and steps

The route is one line: **Assessing › Scoping › Tendering › Contracting › Delivery** (backend staging, 11 Dec 2026). A service a package skips shows "Not required". Pricing is gone: a firm price from one supplier is Tendering with one supplier; a package whose supplier is already chosen goes straight to Contracting.

| Service | Steps | Done when |
|---|---|---|
| Assessing (was Estimates) | Collecting inputs → Estimating → Issued | Estimates issued |
| Scoping (was Planning) | Finding gaps → Info requested → Checking info → Scope agreed | Scope agreed |
| Tendering (was Tender) | Preparation → Live → Analysis → Supplier chosen | Supplier chosen |
| Contracting | Introductions (more steps to come) | Contract signed |
| Delivery | Setup → Design & survey → Installation → Commissioning → Handover → Complete | Installed |

- Assessing has no Decision step: the customer's go-on-or-stop decision sits between services (pilot RouteGates), not in the steps.
- Scoping has no survey steps: surveys and site visits are activities now. Building the brief is part of Scoping.
- Tendering: Preparation covers the brief and shortlisting, Live is while suppliers price, Analysis covers responses and results.
- Contracting always comes after a supplier is chosen.
- Delivery starts with Setup (was Start).

Customers see a simple status (who it's with), not the steps; steps are drill-down. Ops keep detailed stages.

### Transition types

| Type | Meaning | Example reason |
|---|---|---|
| Enter | Project comes in from the programme | "Allocated from the programme" |
| Move | Project goes to a new package when its service changes | "Voltreny: best price and earliest start" |
| Step | Changes step inside its service (can go backwards). No reason needed. | — |
| Drop | Leaves, no next package | "Payback over 12 years; the customer will revisit with the next refurbishment" |

The customer never sees the word "transition" — they see the reason.

## 3. Attached

| Name | Attached to | Contains |
|---|---|---|
| **Survey / site visit** | Project (grouped per package). An activity, not a step. | Date, visit. No survey type is recorded on the platform. |
| **Brief** | Package — Tendering only | Requirements suppliers price against |
| **Package supplier** | Package | Supplier, status, group score, group price |
| **Supplier match** | Project | Supplier, status, relevance |
| **Deposit** | Linked to any number of programmes, packages, services — a credit | Amount, date paid, links. **Removed from the UI for now (round 1).** |

## Decided

- Step is stored on the project; keep it light.
- Assets and packages can join or leave programmes.
- Site visits at project level, grouped on the package.
- Programmes are predefined (ops), not created by customers.
- Every package has the same tab set; only tabs with content are shown.
- Suppliers may price per project or per package — project page shows its own offers only when they exist.
- Not every step change needs a reason.
- Only Tendering needs a brief.
- A supplier never sees "package" or "programme".
