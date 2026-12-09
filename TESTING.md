# Testing - Rumaisa Yasin, Roll no 253
R = 3: discount 8%, service charge PKR 160, max qty = min(capacity, 5), max 12 seats per plan.

Fill the **Actual** and **Pass/Fail** columns yourself after running each test in your browser.

| # | Test | Input / action | Expected | Actual | Pass/Fail |
|---|------|----------------|----------|--------|-----------|
| 1 | Empty plan | Open planner | All money PKR 0.00, 0 items | | |
| 2 | Add existing item | Add Lahore x2, then Lahore x1 | One row, qty 3 | | |
| 3 | Quantity at maximum | Hunza (capacity 8) qty 5 | Accepted | | |
| 4 | Quantity above maximum | Hunza qty 6 | Rejected: "maximum is 5" | | |
| 4b | Capacity limit | Mohenjo-daro (capacity 3) qty 4 | Rejected: "maximum is 3" | | |
| 5a | Two items | Lahore x2 + Naran x1 | Subtotal 41000, discount 0, total 41160.00 | | |
| 5b | Three items | Add Taxila x1 | Subtotal 56000, discount 4480, total 51680.00 | | |
| 6 | Remove item | Remove Taxila | Discount returns to 0 | | |
| 7 | Mixed-case search | `  HuNzA  ` | Hunza Valley Escape shown | | |
| 8 | No matches | `xyz` | "No tours match" message | | |
| 9 | Budget = total | Plan total 41160, budget 41160 | "Exactly on budget", remaining 0.00 | | |
| 10a | Blank budget | (empty) | Invalid message | | |
| 10b | Zero budget | 0 with non-empty plan | Valid; over budget by total | | |
| 10c | Negative budget | -5 | Invalid message | | |
| 11 | Invalid form | Spaces as name, age 70, yesterday's date, no extras | Errors beside each field, no summary | | |
| 12 | Valid then Reset | Valid data, submit, Reset | Summary, errors, count (0 / 200) cleared | | |
| 13 | Clear cancelled | Click Clear, press Cancel | Plan unchanged | | |
| 14 | Group-size rule | Lahore x5, Naran x5, then Skardu x3 | Rejected (13 > 12 seats) | | |
| 15 | Filter keeps plan | Add item, filter by another category | Plan unchanged | | |

## Manual calculations
1. Lahore 6500 x 2 = 13000; Naran 28000 x 1 = 28000; subtotal 41000; 2 items so discount 0; + 160 = **41,160.00**.
2. Add Taxila 15000: subtotal 56000; 8% = 4480; 56000 - 4480 + 160 = **51,680.00**.
(Both checked against `calcQuote()` in a Node test: matched.)

## Other checks (record your results)
- Two browsers (e.g. Chrome, Firefox): differences observed: ______
- Narrow screen (360 px): ______
- Console errors: ______
- HTML validation (validator.w3.org) for the three pages: attach screenshots.
