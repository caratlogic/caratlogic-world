## Summary

An accounts receivable ageing report groups unpaid invoice balances by how far they are past their contractual due dates. For diamond traders, the useful next step is to turn those buckets into a collection queue. Review the open amount, dispute status, payment promises and any evidence that a recent receipt has not been applied. Assign each actionable invoice to a person and give it a next review date. Keep diamonds still out on approval and invoices not yet due out of the overdue collection total.

## Choose the right report for the job

An aged receivables report answers a practical question: at a chosen cut-off, how much remains due, and how long has each overdue balance been outstanding since its due date? It is different from a sales report, which records business done over a period, and a stock report, which may show where stones currently sit. A substantial sale can appear in recent sales while its payment is still within terms. A parcel out for inspection may not represent a receivable at all. Keep those events separate so neither sales nor stock movement gets mistaken for cash to collect.

Age by payment due date if the decision is when to follow up for a late invoice. Ageing from the invoice date serves a different purpose. On 30 November, an invoice issued 45 days earlier with 60-day terms could still be current. Treating all invoices made more than 30 days ago as late would put the wrong pressure on that account and bury invoices that actually need attention. The [Microsoft Dynamics 365 customer ageing report documentation](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging) distinguishes the date used to age balances from the date used to determine open balances and identifies due date as one available ageing basis. This guide uses the same snapshot date for both.

Start with a manageable set of buckets: current or due today, 1 to 30 days overdue, 31 to 60, 61 to 90 and 91 or more. Calculate days past due as the cut-off date minus the due date for overdue lines. An invoice due on the cut-off is current in this model. Keep entries without a reliable due date in an exception list until someone verifies the agreed terms. They are not automatically current, and a guessed date can make an account look more or less delinquent than it is.

## Reconcile the open amount before ranking it

Show what is outstanding, not what was invoiced at the start. Begin with the approved invoice amount due and deduct payments and credit notes correctly applied by the cut-off under the report's stated basis. Make balances and any exceptions traceable to the invoice, payment or credit. A customer who has paid most of a high-value invoice should not be contacted for the original total. Conversely, do not subtract a claimed transfer or an unassigned credit simply because it looks like it belongs to the account.

Where a cleared receipt exists but has not yet been matched to an invoice, show it alongside the ageing as an exception and have an authorised person resolve it. There may be a remittance reference covering several invoices or another legal entity with a similar name. If the customer says payment was sent, verify it rather than removing the balance from the report. During that check, an operator can suspend a standard reminder without making an unsupported change to the amount.

Define the order of operations for a historical snapshot. If accounts applied a receipt after month-end, do not assume today's open balance was the balance at month-end. Reconstruct as of the selected date using approved posting and allocation records; confirm the policy for late entries and reopened periods with finance. Two reports can legitimately differ if one reports the original close and the other includes corrections. Save the report parameters and extraction time so someone can explain which view was used.

## Worked example: four invoices at 30 November 2026

Assume AR-044 is a fictional diamond dealer's report. All amounts are open or payable in EUR, and the example includes no foreign-exchange effects. The first invoice was issued for EUR 4,800; an applied cleared payment of EUR 1,800 leaves EUR 3,000. The other entries are shown directly at their open amounts. The bucket depends on the agreed due date, not the date on which a stone was dispatched.

| **Invoice** | **Open balance** | **Due date** | **Ageing and status** |
|---|---|---|---|
| A | EUR 3,000 | 20 November 2026 | 10 days overdue; undisputed |
| B | EUR 1,200 | 15 October 2026 | 46 days overdue; delivery evidence disputed |
| C | EUR 7,500 | 5 December 2026 | Current; not yet due |
| D | EUR 900 | 20 August 2026 | 102 days overdue; verified and prior promise missed |

The total open receivables are EUR 12,600. The overdue part is EUR 5,100 because A, B and D are past due. The undisputed portion of the overdue total is EUR 3,900; B remains overdue and visible, but its EUR 1,200 follows a dispute workflow. C is the largest line. It still does not belong in an overdue total or an ordinary overdue reminder list. A customer may appreciate an early check for missing bank details or invoice references for a significant payment, but mark that as preparation, not collection of a late balance.

The small D balance is not necessarily the least important. It is valid, seriously overdue and the previous promise has passed. Give it to the collections lead for an internal exception review. Ask the account owner to follow up A as the larger, clean overdue balance. Route B to the person who can obtain dispatch or delivery evidence and agree a decision date. C stays current. This yields four actions rather than a one-size-fits-all sequence.

## Build an action queue beside the ageing report

Once the balance and date are reliable, group cases by the decision they need. The first group comprises undisputed balances with a clear next action: a respectful routine follow-up, checking a dated promise, or a review with the account owner. A second group is blocked by evidence, such as a disagreement over the stones or quantities received. A third is blocked by reconciliation, such as a likely unapplied transfer. Keep overdue flags intact in all three while limiting the reminders that would distract the team from resolving the real problem.

For each case record the customer and legal entity, the invoice reference, open amount, currency, due date and bucket. Add the collection owner, latest contact summary, dispute status, promised amount and date if one exists, and one next action with a deadline. “Waiting for customer” is not a useful action on its own. “Account owner checks whether the remittance arrived by Thursday and brings any mismatch to finance” gives the team a decision point. Mark the status once, in a place colleagues can find, so the salesperson and accounts team do not both send an uncoordinated reminder.

For a business that uses multiple currencies, retain the original transaction currency. If management needs an equivalent amount to sort the queue, show which rate and date were used, and keep that management conversion separate from the number due in the customer's currency. Do not add euro and dollar face values directly. If one buyer group deals with the business through two entities, group them for commercial visibility if useful but do not silently offset receivables or credits across separate accounts.

## Use evidence before escalating a case

An old balance may be the clearest issue on the page, but the best first move depends on why it is old. A missed payment promise on a confirmed invoice warrants internal review. A long-standing dispute with missing delivery evidence needs an evidence owner before the next message. A short overdue balance with a material amount and no dispute can justify early attention even when it is not the oldest. The report helps expose choices; it does not authorise holds, penalties, legal demands or collections referrals. Those decisions belong with the people who own company policy and any applicable requirements.

Use a simple review rhythm. At the start, reconcile the largest balances and recent receipts; then check promised dates and overdue exceptions. Once owners have worked the list, measure cases resolved, credible promises made or kept, and balances that moved between buckets. A falling overdue figure can mean collection, a valid credit or a reclassification, so do not present it as money recovered unless the bank and ledger evidence agree. If the same customer repeatedly falls overdue for administrative reasons, fix the purchase-order, invoice delivery or remittance process rather than treating every episode as a new emergency.

Consider split terms with distinct due dates. For example, an approved agreement can make separate instalments due in different months. Where the system records that schedule and can tie each amount to the invoice, age each outstanding instalment by its own due date. If the source contains only one due date but the agreement shows several, mark the exception and verify what the report can support. Do not rewrite an agreed due date after a payment promise without an authorised change to terms. A promise is evidence of intended payment, not automatically a new contractual due date.

## Avoid treating stock on memo as an invoice

An outgoing memo can put diamond stock with a customer or broker for approval. Follow its return deadline and verify custody, but do not include it in overdue receivables simply because the memo is late. If acceptance later leads to an issued invoice, start receivables ageing using that invoice and its payment terms. Document the conversion so a reviewer can distinguish the earlier stock exposure from the later money due. Where only part of a parcel is accepted, confirm that the invoice applies to the right items and that pending or returned stones remain in their correct workflow.

The [Carat Logic financial operations page](/features/invoicing-transactions) describes sales invoices, credit notes, payment allocation, customer balances and separate memo processes. To evaluate a workflow, bring an anonymised invoice list, a partial payment, a disputed line and a memo to a [Carat Logic demo](/contact-us?tab=demo). Check which statement or export can supply due dates, open amounts and payment records in your setup. If your team needs custom buckets, collection ownership fields or a scheduled snapshot, ask to see those requirements tested instead of assuming the first available export covers them.

## Check the queue before relying on it

Choose a sample that can expose mistakes. For one invoice, tie the open amount to its invoice and applied payment. For another, verify that the correct due date was carried from the terms, especially if someone edited it later. Take one disputed item and confirm it remains in the exposure total but does not get an inappropriate standard reminder. Follow a current large balance to confirm it has not been put in the overdue queue. Finally, tie the report totals back to the same-period receivables data for the same entities, and document any separate treatment of credits or unresolved items.

Have finance and sales look at the same sample together. Finance should be able to reproduce the balance; sales should be able to tell whom to contact and why. If the total is correct but the action is unclear, the report still needs work. Decide who logs payment promises, who supplies documents when a buyer disputes delivery, and who closes a task when a receipt is applied. A useful queue helps both teams make the next decision without requiring them to rebuild the numbers each morning.

Keep a small decision log for cases that are paused. A collector might note that a balance is still open at month-end, the delivery dispute is assigned to operations, and standard follow-up is suspended until a named person reviews the carrier proof. The next report should carry the financial balance forward if it remains open and the queue should show that a decision is due. If the case disappears from one view without resolution, the team can mistake a filter change for an improvement. Review the exceptions alongside the headline total.

## Frequently asked questions

### What is an accounts receivable ageing report?

It is a dated view of open receivables organised into time buckets. A due-date version shows which amounts are current and which have passed their agreed payment dates.

### Should I age invoices by issue date or due date?

Use due date when prioritising late payment follow-up. Ageing by issue date can answer a different reporting question, but an old invoice is not necessarily late if its terms have not expired.

### What happens when part of an invoice has been paid?

Include the remaining open amount after verified applied payments and approved credits as of the cut-off. Keep the original invoice amount and adjustments available for reconciliation.

### Is a disputed invoice still overdue?

It can be overdue by date while disputed by status. Keep it visible in the overdue exposure if still open, but route it to the dispute owner rather than treating it as a clean collection case.

### Do I contact the oldest or the largest balance first?

Use age and amount with payment history and the issue blocking resolution. In the example, D needs internal review because a promise was missed; A is the larger clean balance for ordinary follow-up.

### How do I handle an invoice with no reliable due date?

Put it on an exception list and check the agreement or approved terms with the person responsible. Do not assign a bucket based on an assumed date.

### Should a cleared but unapplied receipt reduce an invoice on the report?

Do not guess at which invoice it settles. Record the reconciliation exception and confirm the allocation. Show credits separately where necessary to explain a customer-level net position.

### Should overdue memo goods appear in aged receivables?

No, not merely because a return date has passed. Track memo custody and overdue return separately; include the receivable when a valid invoice exists and meets the report's scope.

### Does an aged balance tell me how much cash I will receive this month?

No. It shows unpaid amounts and lateness at a point in time. Cash forecasting also needs expected payments, promises, dispute resolution and settlement evidence.

### How can I tell if the collection queue is working?

Check whether valid actions are assigned and closed, promises are kept, unresolved exceptions fall and actual receipts match finance records. An improved ageing total alone does not prove money was collected.
