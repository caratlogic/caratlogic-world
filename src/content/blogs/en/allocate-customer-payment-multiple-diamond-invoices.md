## Summary

When a buyer pays several diamond invoices together, record **one cleared customer receipt** and apply portions of it to the specific invoices supported by the buyer’s remittance. Match the receipt to the bank transaction once. Mark individual invoices as settled only when their remaining balances reach zero, and separately identify any amount you cannot apply. In the worked example, one EUR 2,000 receipt pays two invoices in full and EUR 100 of a third. The third invoice still has EUR 500 due, and no cash is left unapplied.

## The bank line and the invoice applications are different records

A diamond buyer sends one transfer at the end of the week. The bank shows a single deposit, but the buyer’s accounts team lists three sales invoices. There is no reason to create three cash receipts to make the amounts fit. The bank received one payment; the buyer intended three allocations. A good workflow preserves both facts.

Think of the payment as the parent record and the allocations as its children. The parent records what was actually received: payer, amount, currency, date and the evidence that identifies the bank event. Each child determines how much of that receipt is applied to a particular open invoice. Two records answer two different questions: “Did we receive the money?” and “Which invoices did it settle?” The bank match does not tell you the answer to the second question. A buyer can send instructions today for money that has not cleared, or money can arrive before you receive any instructions.

For the simplest same-currency case, use two checks. First, the amount applied across invoices plus any amount still unapplied equals the cleared receipt. Second, the opening due amount on each invoice less the amount you apply equals that invoice’s remaining balance, assuming there are no other approved adjustments. If either check fails, find the missing or duplicated entry rather than adjusting the statement by hand. Payments, credits and exchange differences may appear alongside one another in practice. Record them separately so that this arithmetic remains meaningful.

## Confirm the receipt, payer and instructions before posting

Start with a settled bank transaction or equivalent cleared receipt evidence under your finance process. Save the payment date, amount and currency, paying name, bank or provider reference and your own receipt ID. A payment screenshot, a remittance email or an “initiated” notification is not a substitute for clearing evidence. If a provider transfers cash to your bank as part of a batch, check that the underlying payment is identifiable and use your settlement reconciliation process rather than fabricating bank lines for each customer.

Next, match the payer to the correct customer account. Diamond groups may buy through more than one legal entity or location, and the name on a bank line can be shortened. Compare identifying information and the remittance details before crediting an account. If an affiliate or another party paid, follow your internal rules for verifying third-party payments and authorising any cross-account application. Do not distribute one receipt over different customers simply because they share a brand name. Stop at a verified receipt awaiting identification if the payer cannot be established.

Then capture the advice that establishes the intended invoice allocations. A good remittance identifies the invoice numbers and, where relevant, the amount to apply to each. A bank reference may name only one invoice even when the separate advice covers several. If the documents conflict, log the difference and seek clarification under your process. Preserve the source of the instructions, not just someone’s summary, so colleagues can understand why an older invoice stayed open when a newer one was paid.

Finally, check the open balances at the time of posting. The face value of an invoice may not be what remains due if a previous receipt or approved credit has already been applied. If an instruction would put more on an invoice than its current outstanding balance, do not force it closed twice. Confirm whether the buyer’s instructions arrived before another payment or adjustment posted. Keep any unresolved portion visible on the receipt without guessing where it belongs.

## Worked example: one clearing, three allocations

This fictional example uses EUR throughout, one customer account and three issued invoices. There are no fees, exchange differences, separately adjusted tax amounts or open credits. The current balances are shown below. The bank confirms **PAY-038**, one cleared receipt of **EUR 2,000**. Written remittance specifies **EUR 1,100 to INV-381, EUR 800 to INV-382 and EUR 100 to INV-383**.

| **Invoice** | **Opening due** | **Applied from PAY-038** | **Remaining due** |
|---|---|---|---|
| INV-381 | EUR 1,100 | EUR 1,100 | EUR 0 |
| INV-382 | EUR 800 | EUR 800 | EUR 0 |
| INV-383 | EUR 600 | EUR 100 | EUR 500 |
| Total | EUR 2,500 | EUR 2,000 | EUR 500 |

The amounts applied sum to EUR 2,000, so the unapplied balance on PAY-038 is zero. The revised customer balance is EUR 500, entirely on INV-383. The first two invoices are settled; the third stays open with its original identifier and a documented partial application. The bank reconciliation shows one match to the EUR 2,000 transaction, linked to PAY-038. The customer ledger shows three applications, all linked to the same payment. It does not show three bank receipts.

The remaining EUR 500 is not unapplied cash. It is a receivable: money still due against INV-383. This is the most useful distinction when explaining the account to the buyer. The inverse can happen too: if more money arrives than can be applied, the business may have unapplied cash while the named invoices are fully settled. Neither balance should be relabelled as the other to make a report look tidy.

At shift handover, give the next colleague the bank reference, payment ID and exact invoice that remains open. If the customer sends another transfer, apply it as a new cleared receipt, not an edit to PAY-038. If the customer later says the advice was mistaken, compare it with the posted applications and follow the approved reversal and reapplication procedure. Changing which invoice gets the money does not mean the bank received it again.

## What to do when the instructions are incomplete

A clean matching case has verified remittance, a confirmed payer, sufficient open balances and a single clear currency. Real cases often lack one of these. Decide whether you have evidence to apply an unambiguous part now or need to hold the full amount pending clarification. Use your approved policies; do not let a screen default decide how a customer’s money is assigned.

| **Exception** | **Useful next check** | **Avoid** |
|---|---|---|
| Payment received, no reliable invoice references | Verify customer and ask for the intended allocation or follow an explicitly authorised rule | Closing invoices on amount similarity alone |
| Advice lists several invoices but cash is short | Compare gross and net bank evidence, advice and prior applications | Writing off the difference without approval |
| Cash exceeds amounts on the named invoices | Record or retain the excess as unapplied under policy and verify instructions | Applying it to an unrelated invoice without authority |
| One named invoice has already been settled | Check the original receipt and timing of both records | Applying cash again just to mirror an old remittance |
| Another entity appears as payer | Verify identity, authorisation and which account is affected | Assuming every affiliate’s account is interchangeable |

An oldest-first rule can make sense for some accounts if it is explicitly authorised and consistently applied. It is not a safe substitute for a buyer’s conflicting instructions, an uncertain payer or a dispute. For example, the oldest item could be under review, while the customer specifically paid newer invoices in full. Check whether there is a documented arrangement and record the rule and exception. When a discrepancy affects whether a stone should be released for shipment, have the inventory or order team follow its own approved release process; the existence of any part payment is not automatically the go-ahead.

Sometimes a bank fee or FX conversion explains why the bank entry differs from the buyer’s advice. Compare the original instructed amount, bank clearing amount and relevant currencies before taking action. A shortfall may be a fee, an exchange difference or simply an underpayment. These are different explanations, not interchangeable bookkeeping labels. Follow the approved currency and charges workflow rather than silently treating the buyer’s invoice as paid in full. The example on this page intentionally uses one currency and no fees so that those issues do not obscure the allocation.

## Put a duplicate check before the first application

Repeat bank imports, new copies of remittance advice and payment notifications can all refer to the same cleared event. Before settling an invoice, search for an existing receipt under the bank or provider transaction ID when it is reliable. Where that identifier is missing or not unique, use the bank account, booking date, amount, currency, payer reference and supporting evidence as a review set. A pair of identical amounts can be two different transfers. Do not merge them or process the second one without the necessary confirmation.

If a second import contains the same payment, keep a note of the duplicate or link it to the existing receipt under your process. Do not create another receipt and then try to reverse the doubled customer balance by editing individual invoices. If the original receipt is real but one allocation is wrong, preserve the bank match and use the authorised procedure to reverse or correct the application. Inspect both the before and after balances and retain who changed it, when and why.

If a payment is reversed by the bank, that is different from reassigning a still-valid receipt. Save the reversal evidence and have finance review the cash and allocations together. Check which invoices reopened, whether any fulfilment decisions were based on the earlier settlement and what the latest customer statement should show. Do not delete the original receipt: it was a real event that was subsequently reversed. Treat the second event as part of the same evidence chain.

## Close the loop between the bank, sales ledger and customer statement

Reconcile at one chosen cut-off so a receipt confirmed late in the afternoon is not missing from one report simply because it was extracted earlier. Start with the bank side: check the single cleared transaction against the receipt and verify that no duplicate deposit was posted. Then open the customer ledger: check that all applications use the right invoice and currency, and that the sum applied and any unapplied remainder equal the receipt. Use remaining balances rather than invoice face values to determine which items still need attention.

On the customer statement, show which invoices were cleared and which remain open. If the buyer paid three references but one is absent from your ledger, identify the discrepancy before asking the customer to pay again. A simple explanation of what was received and how it was applied is more useful than re-sending three original invoices without indicating their current status. Where your system offers statement formats with both original invoice and remaining due, use the one that exposes the result clearly without sending your internal bank reconciliation data to the customer.

Make exceptions somebody’s job, not just an end-of-report figure. Give each unidentified or unapplied receipt a responsible owner, the evidence already checked and the next decision needed. A person reviewing it tomorrow should be able to tell whether the customer has an unanswered request for remittance, a suspected duplicate or an unexplained currency difference. Grouping these items together can help measure workload, but their resolution depends on the evidence behind each individual receipt.

For a multi-user handoff, capture who prepared the application and who reviewed it. If a reviewer changes the allocation, keep the reason alongside the payment so the accounts team can match the revised statement without guessing.

## How the workflow fits in Carat Logic

[Carat Logic Financial Operations](/features/invoicing-transactions) describes recording customer payments and applying one payment across relevant outstanding invoices. For a meaningful trial, bring the three-invoice example rather than checking only that the application has a payment screen. Verify that the team can see one receipt of EUR 2,000, three invoice applications and EUR 500 outstanding on INV-383, without creating three separate deposit records in your process.

At a [Carat Logic demo](/contact-us?tab=demo), ask how the allocation and customer balance appear in your intended setup and what staff do when instructions are missing. Test a repeat receipt and a misapplied payment as separate exercises. Ask which checks the product supports in your setup and which remain part of your bank reconciliation or approval process. Do not assume that public product descriptions guarantee automatic matching, particular bank integrations or a specific method of processing currency differences.

## Frequently asked questions

### Can one customer payment cover more than one diamond invoice?

Yes. Record one cleared receipt and enter the supported allocation to each invoice. Keep all the allocations linked to the same receipt.

### Do I create one bank match per invoice?

No in the ordinary single-transfer case. Match the payment to the bank transaction once; invoice applications explain how its amount was assigned.

### Can I apply less than the full amount of one invoice?

Yes, when supported by the remittance and workflow. The invoice remains open for the remaining balance.

### Is unapplied cash the same as an unpaid invoice balance?

No. Unapplied cash was received but not yet assigned. An unpaid invoice balance is money still due.

### Can I treat remittance advice as proof that cash cleared?

No. Use bank or cleared payment-provider evidence as appropriate. The advice tells you where to apply the money, not whether it arrived.

### What if there is no invoice reference?

Verify the payer and follow the approved policy for obtaining or assigning references. If you cannot support the application, keep it unapplied or pending identification under policy.

### What if the receipt is larger than the invoices listed?

Apply only the supported amounts. Keep the excess separate and verify how to handle it rather than assigning it to another invoice by default.

### Can I allocate one transfer to invoices for two different accounts?

Do not assume so. Confirm the paying entity, legal accounts and applicable authorisations before any cross-account allocation.

### What if an application was posted to the wrong invoice?

Use the approved reversal or reapplication process and preserve the original receipt and bank evidence. Recheck both invoice balances afterwards.

### How do I prevent a repeated bank import from settling invoices twice?

Check whether the bank event already has a receipt and applications before posting. Confirm transaction evidence rather than relying only on the amount.
