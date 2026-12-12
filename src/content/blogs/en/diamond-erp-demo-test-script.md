## Summary

Test diamond ERP with a small set of fictional stones, two or more real operating roles, and a sequence your team can repeat. Find available stock, place two stones on memo, record a partial return, invoice only the accepted stone, and check the buyer-facing export after each step. Before the session, define what should happen and what evidence will count as a pass.

The most useful demo is not a tour of features. It shows whether your team can carry out work, identify a mistake, and prove who can see or change the result. Use a sandbox. Keep a short record of what passed, what depends on configuration, and what still needs a retest.

## Ask for a working session rather than a prepared tour

Tell the vendor which business operations you need to see before the meeting. Ask for a safe test environment and permission for the prospective users to carry out agreed steps themselves. Specify which roles you want represented: sales, stock operations, and finance are a useful starting point. One person can run more than one role, but each test should make clear which account or access level was used. Access approved for a supervisor cannot stand in for a normal salesperson’s view.

Keep the vendor’s overview short. Use most of the time for a scenario that exercises more than one function. A search screen can look good without showing whether the selected stone can actually be allocated. A memo can open without proving a returned item is available or that an invoiced stone disappears from a buyer list. Ask for a brief opportunity to provide the same fictional inputs to competing systems so results are comparable.

Prepare a one-page brief with requested outcomes, test records, and the expected state at each checkpoint. Ask whether any step requires an add-on, customization, third-party connection, or a product tier beyond the one you are evaluating. Mark a preconfigured demonstration as such. It can prove a feature under the displayed configuration, but not necessarily that your team can reproduce it from its own account.

## Set up the DEMO-084 sample

Use three separately identified loose diamonds, all initially eligible for sale and all in the same test location. Name the fictional case DEMO-084. Stone A is 1.02 ct, B is 0.80 ct, and C is 1.20 ct. Give them distinct internal stock IDs and sample attributes. Add a simulated customer, sample costs and prices, and one clearly identifiable private supplier field. Nothing needs to come from production. If you need to verify a device, use a test label and a device approved for the evaluation.

Make buyer-facing availability the operational decision to test. In this sequence, both A and B leave the available stock view when sent out on a memo. B comes back by partial return and is eligible only when the required receipt or condition check is accepted. A remains on the memo until converted to an invoice for the approved stone. C stays available throughout. Use agreed labels for those states; the product need not use the exact words in the example.

Separate physical custody from the business’s decision to make a stone available. A returning stone may be physically in the office while held for checks. The salesperson should not assume that checking in a package also clears a hold. For the script, decide who may approve that release and whether the product automates a restriction, requires a setting, or relies on a documented staff action. Check the actual implementation rather than asking for a verbal assurance.

## Use a 45- to 60-minute example agenda

Allow roughly ten minutes for setup and baseline, fifteen for the outgoing memo and partial return, ten for invoice conversion, ten for access and buyer exports, and the remaining time to score results and schedule retests. The sequence matters more than the time boxes. If the steps are new to your team, use a longer session rather than letting the presenter run them out of view to make the meeting finish on time.

| **Step** | **Expected sellable stock** | **Evidence** |
|---|---|---|
| Baseline search | A, B and C | Dated role-based view or test export |
| A and B sent on outgoing memo | C only | Memo lines and refreshed sales view |
| B physically returned but held | C only | Return entry and pending release status |
| B accepted and released | B and C | Release decision and refreshed availability |
| Approved A invoiced | B and C | One invoice for A and no A in sellable stock |

Write down the rule used for customer-facing output. Some dealers show external availability through a scheduled listing, others generate it directly from the current system. Test the one you expect to use and ask how to tell what point in time the output represents. If refresh from a third-party feed is not part of the environment, mark that step not tested and agree a separate verification. Do not infer speed or coverage from a demo screen.

## Test search, status and the outgoing memo

Have the sales user search by a few fields they actually use to answer a buyer. They might specify a carat interval, shape, lab, or an internal stock reference. Check they can distinguish the three sample stones and tell whether each is eligible to offer. Make a dated note of the baseline. A result may appear because an exact ID matches even if status filters exclude it from a general sellable list. Confirm the interpretation the user should apply.

Create an outgoing memo for A and B to a fictional counterparty. Check the lines, status and references before accepting the action in the sandbox. Ask another user to open the same stock view and see C as the only eligible stone under this scenario. Have someone look up A directly by its identifier so you can see how the system displays custody or restrictions without exposing data the role should not have.

Ask what happens when the same command is retried or submitted twice. In an approved sandbox, and only if the vendor permits it, perform a controlled repeat or review a recorded duplicate case. Confirm whether the result is one transaction, two transactions requiring correction, a warning, or something else. Record what happened rather than assuming all software blocks duplicates. Do not try this on a live trading system or a real buyer’s memo.

## Return one stone and convert the other to an invoice

Record B as returned while A is still with the fictional buyer. Check that only B moves and that the active memo record preserves the history for both. Inspect how the selected status appears in the sales view while B awaits assessment. The objective is to prove the exact point where B becomes eligible again. If the product has no dedicated hold step for the scenario, have the vendor explain the supported alternative and ask your team whether the extra process is reliable enough.

After the authorized test role releases B, verify it is eligible along with C. Then convert only the approved A line into an invoice. Confirm which invoice details carried over, that the item count and carat weight match A alone, and that no second invoice was created. A real invoice’s legal requirements vary; the purpose of this exercise is to prove the record and the relationship in a non-production setup, not to issue or transmit a document to a tax service or customer.

Open the invoice and inventory in separate views. Confirm that the new transaction points to the appropriate memo and stock record, that B is not charged, and that A cannot be offered as free stock. If the invoice was posted but the sales view can still offer A, capture the exact workflow and classify it by its operational impact. Ask whether the cause is an outdated export, an unresolved state, or a feature that the test did not correctly exercise. Recheck after correction instead of changing the pass condition.

## Run buyer and finance tests with their actual roles

Ask the sales user to produce the intended client output at meaningful checkpoints, not only at the end. A preview may display one set of fields while a printed view or export includes others. Confirm that acquisition costs, supplier names, and internal notes are excluded from the buyer copy. Use the finance role separately to establish that an authorized person can retrieve the cost information they need. Choosing not to show a field on a particular screen does not establish that the permission and output rules are correct.

Timestamp the output and compare stone IDs. A buyer list exposing A while it is on memo or after invoice fails the test. A list exposing B before the required release check also fails. After release, B and C should be the eligible lines in the agreed output. Do not treat a delayed feed as current just because it can display a recent timestamp. Determine what was generated, what was delivered to the test destination, and when those views were updated.

Include a role-boundary action. For example, have the sales user attempt an action the business policy reserves for a named stock owner in the sandbox, without bypassing anything. If conditions allow the role to proceed unexpectedly, record the misconfiguration or missing control. If the vendor shows a setting that could prevent it, repeat the test with the setting applied and save the result. No permissions should be assumed solely from product documentation.

## Include a second-user handoff

Repeat a short part of the scenario after changing the person at the keyboard. Give a new salesperson the original stone ID and the test customer reference, not an explanation of what is supposed to have happened. Ask them to find the memo, determine which line returned, and read the sellable view. If they cannot tell the difference between a physical receipt and a release, record where the ambiguity arises. This is especially useful for traders with an office inventory team and salespeople working from a fair or a second office.

Have the staff member in charge of stock review the same handoff from their side. They should be able to retrieve which action changed B’s state, who performed the release, and which record supports it in the test. Ask whether the report or timeline is standard or requires additional setup. Keep the evidence showing the actual role and the transaction, removing sample fields not needed for the decision.

Finally, reproduce the buyer export one more time after switching users. If two qualified sellers get different eligible lines for the same scope and time, the test must explain why before either result is accepted. Differences caused by approved permissions or distinct location scope can be valid, but not merely because the second seller opened a different shortcut.

## Record evidence and make a purchase decision

Give each test a result: pass with evidence, conditional, fail, or not tested. A conditional result might depend on a different package, a supported integration or a documented manual decision. Write down that condition, who owns it, and what retest will establish success. A fail means the observed result did not match the agreed one. “Not tested” is useful when the environment does not include the staff role, device, or destination required for the test.

Do not score every issue equally. An awkward search field is usually less serious than confirming the same diamond for two buyers. An internal note visible in a customer file can justify a purchase block even if invoice conversion works. Agree which outcomes the company needs before signing and which improvements can wait. Ask for a practical retest date if a blocker can be fixed.

Take brief written evidence, redacted screenshots where appropriate, and the references needed to repeat the run. Keep the demo owner and approver distinct where practical. A clean screenshot is strongest when another team member can follow the scenario and reproduce the result. Do not preserve any actual category file, private cost data, or contact detail unless authorized.

[Carat Logic’s diamond inventory documentation](/features/diamond-inventory) describes CSV mapping, stock search, outgoing memo, partial returns, conversion of approved memo items to an invoice, and selectable fields for stock-list exports. Set up [a Carat Logic demo](/contact-us?tab=demo) with this fictional sequence to test which capabilities fit your roles and workflow. Make the choices the business actually needs part of the session. If you need to see a particular package or integration, state that up front and verify it rather than inferring it from the public page.

## Frequently asked questions

### What should I prepare for a diamond ERP demo?

Prepare a small fictional stock set with specimen IDs and carat weights, test roles, a memo and return scenario, expected outcomes, and a place to log evidence.

### Can a 15-minute sales tour prove the system fits?

It can introduce the system, but it rarely proves stock status, memo handling, invoice conversion, and access with several roles. Ask for a hands-on follow-up with agreed outcomes.

### Why test a partial return instead of returning the entire memo?

A partial return shows whether one stone returns to the appropriate status while other lines stay open and the original transaction history remains clear.

### When should the returned diamond reappear as sellable?

When the applicable release checks in your agreed workflow have passed. Physical return alone does not automatically mean the business is ready to sell it.

### How can I verify invoice conversion?

Open the draft or test invoice and compare the selected stock ID, quantity, weight, and memo reference. Verify the approved line only and check that the invoiced item is no longer available.

### What should be on the customer stock list?

Only the approved sellable items and permitted fields. Compare it against the live test state and make sure costs, supplier details, and other restricted data do not leak.

### What does a conditional result mean?

The test can work only if an unmet condition is satisfied, such as configuring a permission or adding an integration. Record the condition, owner, and necessary retest.

### May I use real diamond or customer files in a demo?

Prefer fictional or properly redacted samples. Use the minimum approved data and keep test work separate from real customers, production stock and external submissions.

### What if the vendor says an action will work after setup?

Record it as conditional or not tested and ask for a working retest. A description of future configuration is not the same as evidence.

### Should the same script be used with different vendors?

Yes for the essential outcomes. Interfaces can differ, but using the same inputs and business expectations makes trade-offs easier to compare.
