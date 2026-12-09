# Karakoram Trails: Interactive Booking and Budget Planner

Web Technologies, BSCS Semester 5, Assignment 3. Name: Rumaisa Yasin  Roll no: 253  Section: ______
Live URL: ______  Repository: ______

## Explanation

HTML provides the structure, CSS the responsive appearance, and JavaScript the behaviour. JavaScript reaches the HTML through the DOM: it reads controls with `.value`, builds catalogue cards and plan rows with `createElement`, updates text with `.textContent`, and changes appearance with `.classList` and `.style`. User-entered text is never inserted with `innerHTML`.

**JavaScript placement.** Inline: the Home page "Say hello" button uses `onclick` for a welcome `alert()`. Embedded: the Home page script calculates the record count, lowest price and highest price from `data.js`. External: `planner.js` and `registration.js` handle the planner and form using `addEventListener()`. `data.js` is loaded first so the data exists before use. A visible note tells visitors the planner needs JavaScript.

**Data structure.** `data.js` holds `catalogue`, an array of nine objects (`id`, `name`, `category`, `price`, `capacity`, `description`) in three categories, plus a `CONFIG` object holding R and the derived rules. The plan is an array of `{id, qty}` objects. Key functions: `filterCatalogue()`, `findPlanIndex()` (while loop), `applyQty()`, `addToPlan()`, `calcQuote()`, `parseBudget()`, `renderCatalogue()`, `renderPlan()` and `showBudget()`.

**Parameters, return values and scope.** `calcQuote(selection)` receives the plan as a parameter and returns an object with subtotal, discount, service charge, total and distinct count. Its variables (`subtotal`, `item`, `qty`) are local to the function or loop, so nothing leaks into the global scope. Scope mistake corrected: a loop counter first declared with `var` leaked outside the loop; it now uses `let`.

**Numeric conversion.** Input values are strings, so `"2" + "3"` would give `"23"`. Quantities and the budget are converted with `Number()` before any calculation. `parseBudget()` checks `text === ""` rather than `!value`, so a budget of `0` is valid while blank, negative or non-numeric input throws an error caught by `try...catch`, which shows a helpful message.

**Business rules.** With R = 3 (roll no 253): discount 8% for three or more distinct tours, service charge PKR 160 for a non-empty plan, and maximum quantity min(capacity, 5). Additional rule: a plan may contain at most 12 seats in total. Tour operators must plan vehicles and guides around group size, so this stops one booking from consuming the whole schedule. It is enforced in `applyQty()`, which rejects any change that would push the total above 12 and explains why.

**Limitation.** The plan lives only in memory, so refreshing the planner page empties it and it is not passed to the booking form. The request form also sends nothing anywhere because there is no server.

## Assistance Declaration
(Edit this honestly.) I used AI assistance to draft the initial code structure. I read, tested and adapted every function, and I can explain and modify it.
