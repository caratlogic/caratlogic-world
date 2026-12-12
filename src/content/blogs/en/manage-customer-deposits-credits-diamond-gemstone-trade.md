## Summary

Record a cleared customer deposit once, link it to the correct customer and reservation, and keep its unused balance visible until it is applied, refunded or otherwise resolved under the agreed terms. A customer credit can come from a separate approved event that did not bring in new cash. Check the origin, currency, restrictions and available amount before using either balance against an invoice. In the worked example, an earlier EUR 600 deposit and an eligible EUR 150 credit reduce a EUR 1,400 diamond invoice to EUR 650 due. Both source balances fall to zero, but no money moves at the bank when the balances are applied.

## Start with how the customer balance came to exist

A buyer reserves a diamond and sends money before the sale is finalised. The same account has a credit left from a previous adjustment. When the new invoice is ready, the buyer wants to use both. The correct result might be a lower balance due, but there are two very different pieces of evidence behind it. One is a prior bank receipt. The other is an approved account credit. If staff see both as generic money in a wallet, they can misstate cash, apply a restricted deposit to another order or accidentally give the buyer an adjustment twice.

Use separate event types for each source. A deposit is an advance payment when the business has verified receipt and the agreement supports that classification. A customer credit is a balance arising from a separately documented event, for example an eligible unused amount from an approved earlier adjustment. A refund is a payment out; it is not the same as recording a credit on the account. An application connects an already recorded source to the invoice it offsets. It is not a new payment from the customer.

| **Event** | **What it establishes** | **What it does not establish** |
|---|---|---|
| Cleared deposit | The business received money, with a known payment reference | That a sale is complete or that the money can be used on any order |
| Eligible customer credit | An approved account balance exists with a defined source | That new funds arrived or that the balance is refundable in cash |
| Application to invoice | A specified amount has been used against a specified invoice | That the bank received a second payment |
| Refund | Money went back through an authorised transaction | That every similarly described credit must be paid out |

This is an operational distinction, not a universal accounting or tax conclusion. Local rules, the contract and your accountant’s policy can determine when a deposit invoice is needed and how advance payments or credits are booked or reported. Keep the original facts and supporting documents so finance can apply the correct policy. Do not infer the accounting treatment from the button label or from the word “deposit” in an email.

## Set the reservation terms before accepting a deposit

Identify the legal customer, the order or reservation and the exact goods. For an individually tracked stone, retain its stock reference or other reliable identifier; for a parcel, use the tracking unit your business can verify. Record the amount agreed, the currency, who authorised it and any restrictions on moving the balance to another order. Keep the reservation deadline and the terms for cancellation, refund or release available to sales and finance. These terms should exist before the customer asks whether to switch the deposit to a different diamond.

Compare the expected deposit with the actual payment. A promise to transfer funds or a payment screenshot might tell you what the customer intends. It does not confirm a cleared receipt. Use the bank or provider evidence appropriate to your process and capture a unique reference. If the payer differs from the account holder, verify the relationship and the authority to credit that customer before using the money. A matching amount or surname is insufficient.

Keep the reservation and deposit decisions distinct. A stock hold controls whether staff can offer a stone to another buyer. A deposit record explains money already received. A stock reservation might be released while a refund decision is pending; a payment can also remain on account after a reservation is changed by agreement. Do not assume that removing the stock hold cancels or refunds the deposit. Record each event when it actually happens and link it to the related order.

## Check the customer's credit is real, eligible and unused

Open the originating record before applying an account credit. Verify the approved event, legal customer, currency, approved amount and how much has already been used or refunded. If a credit note was previously applied to another invoice, it might no longer be available. If the new invoice already incorporates the price reduction, using the same amount as a separate credit would give the customer the benefit twice. Check the invoice lines and credit history side by side to avoid this.

Terms can also limit use. A credit might be valid only against one legal entity, one currency or one order. An available number in an account summary is not itself authorisation to use it on a different buyer profile. When a customer group uses several billing accounts, verify which entity owns the balance and which entity an invoice charges. Escalate proposed cross-account or cross-currency use. Do not assume an adjustment can move between customers just because they share an owner, a parent company or a buyer.

If you cannot trace a historic credit, put it into an exception queue rather than silently zeroing it or granting it on a new order. The colleague investigating should know where the figure was observed, what was already checked and which approval or source document is missing. A verified balance can subsequently be released for the correct use; an unexplained entry should not be allowed to reduce an invoice until there is evidence for it.

## Worked example: apply two prior balances without new cash

The following fictional order is for one legal customer, in EUR. Dates are illustrative. On 3 November, the wholesaler verifies one bank receipt of **EUR 600** and records deposit **DEP-039** against diamond reservation **R-039**. A separate eligible, unused balance of **EUR 150**, **CRE-039**, is already on the same customer account from a prior approved adjustment. It did not create a new bank transaction. The approved invoice **INV-039** is **EUR 1,400**, and the prior EUR 150 has not been reflected in it already. No tax or currency conversion is calculated in this example.

On 12 November, the team approves and records two applications to INV-039. One uses DEP-039 and the other uses CRE-039. Keep the date and identifiers of the original events, rather than replacing their dates with the application date.

| **Source or invoice** | **Balance before applying** | **Application** | **Remaining** |
|---|---|---|---|
| DEP-039 linked to R-039 | EUR 600 available | EUR 600 against INV-039 | EUR 0 available |
| CRE-039, prior eligible credit | EUR 150 available | EUR 150 against INV-039 | EUR 0 available |
| INV-039 | EUR 1,400 due | EUR 750 total applied | EUR 650 due |

The invoice balance is **EUR 1,400 minus EUR 600 minus EUR 150, or EUR 650**. Both source balances are exhausted. The bank still shows the original EUR 600 deposit receipt, not a new EUR 750 receipt on 12 November. The EUR 650 is the amount the buyer still owes, not a refund due, a new deposit or leftover credit. If the buyer later transfers EUR 650 and it clears, it is a separate receipt with its own bank reference.

This distinction helps spot two common errors quickly. If the bank reconciliation shows EUR 600 followed by another EUR 750 without a real second transfer, someone likely booked an application as cash. If the customer statement shows both DEP-039 and CRE-039 still available, the account may be displaying the original amounts rather than the remaining ones, or the applications were not linked correctly. Check the application records before permitting either source to be used again.

## Keep an audit trail through changes, cancellations and refunds

Start with a narrow set of source states: expected, cleared or approved, reserved, partially applied, fully applied, and under review or otherwise resolved as your process requires. Avoid using “closed” alone to describe all outcomes. Closed might mean used on an invoice, refunded, reversed or no longer eligible. Record enough detail to explain which of those occurred and on what authority. If the same source can fund more than one invoice under your terms, capture each approved application rather than overwriting a single destination field.

If a customer changes their selection before final invoicing, read the original agreement and verify who can move the deposit to a replacement order. Preserve the original reservation link and the reason for reassignment. A release for sale in the stock register does not decide financial eligibility. If the previous order has already been invoiced and the balance applied, have finance review the invoice and source applications before reassigning anything. Rolling the money forward in a note is not enough if the old invoice still shows it as used.

For a cancellation, determine what the customer is entitled to under the actual terms and applicable rules, and which amount remains available. Never assume deposits are always refundable or never refundable. Where a refund is authorised, check the source balance and use the approved payment route. Save the outgoing transaction reference and the customer account event separately. An approved refund is not the same as a cleared refund. A credit generated by a commercial adjustment might also be subject to different restrictions from a cash deposit. Do not promise a repayment merely because a credit figure appears on screen.

If a payment provider reverses a deposit or the initial receipt is disputed, do not simply mark the account settled because an application was posted. Preserve the bank event and escalate to finance. Review which invoice balance or stock reservation relied on the original receipt and whether they need reassessment. That is different from fixing a data-entry error in an application while the underlying receipt remains valid.

## Review the wallet by source, not just its headline balance

At the reporting cut-off, read the source ledger, application history and payment evidence together. Reconcile each starting balance to approved new sources, applications, authorised reversals or refunds and ending availability. Keep the timing consistent. A receipt dated on one day and an application several days later should be visible in both the appropriate date views without being mistaken for two deposits. Keep ineligible or disputed amounts distinct from money currently available for use.

Ask the reviewer to work backwards from the latest customer statement. Can they identify exactly which prior receipt and credit reduced an invoice? Could they tell whether a balance is reserved for an open order or available for another eligible purchase? Can they explain why the bank reference appears only once? If the answer is no, add the missing link or status rather than creating a replacement balance in a spreadsheet. The objective is a history a different colleague can follow, not just an account total that looks plausible.

In a small trading office, sales and finance might be two people rather than two departments. The checks still matter: sales confirms the order and approved use; accounts validates the balance and posts the application; a reviewer checks any exception or outgoing refund. For larger teams, decide who can approve transfers and who can see sensitive bank references. A daily exception list can be brief if it identifies the source, customer, open issue and next owner.

When sharing the balance with the buyer, show the two applications separately. That makes the original invoice amount and the remaining amount due easier to verify without exposing internal payment details.

## How this fits in Carat Logic

[Carat Logic Financial Operations](/features/invoicing-transactions) describes customer wallets that associate deposits, credits and refunds with a customer account. It also describes applying available balances to invoices and reviewing debit and credit history. Use those documented capabilities as the starting point for a live test rather than assuming your terms will be enforced automatically. Check whether your team can separately see the receipt, the prior credit source, the invoice applications and the remaining balance.

Bring the worked case to a [Carat Logic demo](/contact-us?tab=demo) or substitute a redacted example from your business. Then test one exception: try to apply a credit already reflected in the new invoice, or ask what happens if a source is restricted to another order. Confirm how your controls, permissions and finance rules fit the product setup. Wallet history can help staff trace the events; it is not a claim about bank segregation, automatic tax compliance or a universal right to refund.

## Frequently asked questions

### What is a customer deposit in diamond trading?

It is money received in advance under the agreed terms, often before a reservation becomes a final sale. Link the cleared receipt to the correct account and purpose.

### Is a customer credit the same as a deposit?

No. The deposit originated in cash received. A customer credit can come from a separately approved adjustment that generated no new cash.

### Can I apply both balances to one invoice?

Yes, if both are available, eligible and authorised against that invoice. Record a separate link for each source amount.

### Does using a deposit create another payment receipt?

No. The original payment was recorded when it cleared. Applying the balance to the invoice does not move money at the bank.

### Can I use a credit if the invoice already includes the discount?

Not again for the same value. Verify the original adjustment and how the new invoice was calculated before applying anything.

### What if the customer changes to a different diamond?

Check the reservation terms and approval rights before reassigning the money. Preserve the original link and record the change separately.

### Can I refund any unused customer credit?

Do not assume so. Confirm the balance’s source, eligibility and applicable terms before approving or promising a refund.

### What if the customer reports sending money but it has not cleared?

Record the expected payment if useful, but do not mark the money received or make it available without the required clearing evidence.

### Can the same balance be used by another company in the customer's group?

Only after verifying the relevant accounts and authority under your process. Related names do not make balances interchangeable.

### What should appear on the final statement in the worked example?

INV-039 shows EUR 650 due after two applications. DEP-039 and CRE-039 have zero available; there is no new EUR 750 bank receipt.
