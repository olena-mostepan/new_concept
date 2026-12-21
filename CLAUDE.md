# CQuel · new concept prototype

Olena (Senior Product Designer, CQuel) is redesigning the CQuel product around **packages inside programmes**. The concept lives under `/concept`: customer side first, then ops, then suppliers. The other top-level pages are older prototypes kept as reference.

Olena's rules, vocabulary and project state live in her Obsidian vault (`~/cquel-vault`, loaded through `~/.claude/CLAUDE.md`). Project note: `~/cquel-vault/03-projects/delivery.md`. If the vault isn't there, follow this file.

## Run
```bash
npm install --legacy-peer-deps
npm run dev      # http://127.0.0.1:3001/concept
npm run build    # must pass before every commit
```
If lightningcss fails on the Mac: `npm i lightningcss-darwin-arm64 --no-save --legacy-peer-deps`.
Stack: Next.js 16 (read `AGENTS.md`: APIs differ from older versions), React 19, Tailwind v4.

## Git and deploy
- Claude commits to `main` locally and pushes to `staging` only: `git push origin main:staging`. Olena pushes `main`.
- Vercel project `cq-uel/new-concept`. Never deploy to production without Olena's OK.
- Never commit `.env.local`.

## Words: UI and code differ
| UI says | Code says |
|---|---|
| programme | `Batch`, `batchId` |
| package | `Workstream`, `workstreamId` |
| asset | `Building`, `buildingId` |
| Assessing › Scoping › Tendering › Contracting › Delivery | service ids `assessing` … `delivery` |

The UI only ever shows the left column. Hierarchy: Portfolio › Programme › Package › Project (one solution on one asset). "Building" in the UI means one building inside an asset. Full list: `~/cquel-vault/02-context/vocabulary.md`.

## Where things are
| Path | What |
|---|---|
| `lib/concept/model.ts` | Types, services and steps, solutions, owner labels, `TODAY` (19 Oct 2026) |
| `lib/concept/data.ts` | Demo accounts and their programmes, packages, assets |
| `lib/concept/derive.ts`, `moves.ts`, `checks.ts` | Everything computed from the data; moving a package on |
| `lib/concept/ops*.ts` | Ops asset setup: derive, display, mutations |
| `lib/concept/supplier*.ts` | Supplier side data |
| `lib/concept/i18n/de.json` | German strings, keyed by the exact English string |
| `components/concept/store.tsx` | In-memory store; reload resets |
| `components/concept/ui.tsx` | The design system components. Concept code uses only these |
| `components/concept/hrefs.ts` | Routes and nav |
| `app/concept/customer/…` | Customer: programmes, packages, assets, projects, services |
| `app/concept/…` (no `customer`) | Ops views of the same |
| `app/concept/supplier/…` | Supplier: tenders, tender assets, delivery |
| `docs/concept/` | Taxonomy, round-1 feedback, past Cursor prompts and wireframes (history; the vault has the current state) |

## Design system
- Source of truth: the vault (`~/cquel-vault/04-design-system`). `docs/design-system/` is generated from it: never edit it by hand. Change the vault, run `python3 ~/cquel-vault/_scripts/export_design_system.py`, commit.
- Before any UI change, read `docs/design-system/README.md` and the component's section in `components.md`.
- Concept code imports only from `components/concept/ui.tsx`. Before finishing, this must print nothing:
  `grep -rn "@/components/ui/" components/concept app/concept | grep -v "components/concept/ui.tsx"`
- No one-off elements and no second variant of a component. If nothing fits, say so.
- Tokens from `app/globals.css` by design system name (`text-primary`, `brand-6`, `black-1`…`black-7`, `status-*`). No `cq-*` tokens in concept code.
- Type classes only: `h3`–`h9`, `p6`, `p7`, `s3`. Weights 400 and 600.
- Orange (`brand-6`) is a mark: "this needs you, or this is where you are". Never a fill.
- Icons: `<Icon name="…" />` from `public/icons/`. No lucide in concept code.
- Desktop only.

## Product rules
- Customers see one status only: "Your action". Ops see Your action / CQuel's action / Suppliers' action / Done. Never "With you".
- Customers read, ops write. Missing data reads as taken care of.
- Never invent future dates, data the platform doesn't hold, or tabs without content.
- Lists scale to 30+ packages. Keep tables light.
- Copy: plain and short. No em dashes. New English strings get a key in `de.json`; German value `"TODO-DE"` unless Olena gave it (the UI then falls back to English).

## Constraints
- Never request, store or enter credentials.
- This prototype doesn't write to CQuel's real systems. Changes to the Django admin are made by people.
- The written spec is the source of truth when work is handed to developers; the prototype is a reference.
