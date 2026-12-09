# Design note, DOM tree and development log - Rumaisa Yasin (253, R = 3)

## Design note (Travel Agency)
**Pages:** Home (hero, 3 stats, how it works) | Planner (filters + cards on the left, plan, quotation, budget on the right) | Request form (fieldsets for traveller, trip, extras).
**Record:** `{ id, name, category, price, capacity, description }`; plan item `{ id, qty }`.
**Add item pseudocode:** read qty -> convert to number -> reject if not a whole number >= 1 -> find ID in plan (while loop) -> newQty = existing + qty -> reject if newQty > min(capacity, 2+R) -> reject if total seats > 12 -> update or push -> re-render.
**Quotation pseudocode:** subtotal = sum(price x qty); if distinct >= 3 discount = subtotal x (5+R)/100 else 0; service = distinct > 0 ? 100+20R : 0; total = subtotal - discount + service.
**Additional rule:** max 12 seats per plan, because vehicles and guides are limited.

## DOM tree (plan section)
```
aside.panel                      <- parent
├── h2#plan-h  "Your plan"       <- sibling 1
├── div.table-wrap               <- sibling 2 (contains the table)
│   └── table > tbody#planBody > tr > td  "Hunza Valley Escape"   <- text node
├── dl.quote
└── button#clearPlan
```
Parent: `aside.panel`. Children: h2, div, dl, div.field, button. Siblings: `h2` and `div.table-wrap`. Text node: "Hunza Valley Escape" inside `td`.

## Development log (replace with your own real history)
- Stage 1: data.js and Home summary. Stage 2: catalogue, filters, plan. Stage 3: quotation, budget, form validation, testing.
- Bug 1: *Symptom:* quantities concatenated ("12" instead of 3) when adding twice. *Cause:* input value is a string. *Fix:* `Number()` conversion. *Test:* add Lahore 2 then 1 gives 3.
- Bug 2: *Symptom:* character count stayed old after Reset. *Cause:* reset event fires before fields are cleared. *Fix:* `setTimeout(updateCount, 0)`. *Test:* type text, Reset, count shows 0 / 200.
- Design change: first allowed unlimited seats, then added the 12-seat rule.
