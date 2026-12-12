## Summary

Reconcile an incoming electronic invoice against the diamond purchase order and the actual accepted receipt. Match legal supplier identity, order and invoice references, stock or parcel identifiers, quantity and unit, currency, and the agreed price basis. A structurally valid e-invoice can still bill the wrong carat weight or include a stone that was not accepted. Treat format validation and authorization for payment as two separate decisions.

Keep the original electronic document unchanged, record the observed variance, and route exceptions to the role authorized to resolve them. When an invoice bills a partial delivery as if it were complete, use the received and accepted evidence to explain the difference rather than rewriting the supplier’s document or approving it on the strength of its technical acceptance alone.

## Define what the three-way match must establish

The purchase order records what the company committed to buy on the agreed terms. The receipt records what was actually delivered and what the business accepted or held for review. The invoice records what the supplier is billing. These records often use different descriptions and dates. The task is to connect them and explain why the invoiced lines are payable, held for review, or handled under another authorized procedure.

For a diamond wholesaler, the match may involve an individual loose stone with an internal stock ID, a supplier lot reference, or a parcel with several stones and a total carat weight. A forwarded invoice number alone does not identify the item. Keep legal buyer and supplier information, IDs, dates, and the source of each reference. Then create an item cross-reference when a supplier code and your internal ID differ. Do not fix a mismatch by making one identifier silently replace the other.

The [Peppol BIS Billing specification](https://docs.peppol.eu/poacc/billing/3.0/2025-Q4/bis/) explains how structured invoice references can help buyers retrieve orders and delivery evidence for verification. Its scope is not your entire inventory workflow; a network acceptance result does not confirm custody, stock identity, or the party authorized to approve payment. Different regimes and trading arrangements can use different fields and requirements. This guide is about the buyer’s internal reconciliation after receipt, not an instruction to use a particular network or tax treatment.

| **Record** | **Check before approval** | **Treat as a separate question** |
|---|---|---|
| Purchase order | Supplier, authorized terms, quantity, price basis | Amendments or cancellation |
| Receipt or acceptance record | Actual item, accepted quantity, date, and any hold | Physical delivery versus commercial acceptance |
| Structured invoice | Invoice identity, lines, units, amounts, currency | Format acceptance versus amount due |
| Exception record | Evidence, reason, owner, decision and follow-up | Whether payment or posting is authorized |

## Establish supplier identity and document integrity first

Check that the legal entity on the invoice is the supplier recorded for the purchase, or that a different biller has an approved explanation. A familiar trading name does not settle a difference between two legal entities. Use the identifiers and contacts your approved process calls for. If the invoice contains updated payment details, follow the organization’s independent verification procedure before any payment action rather than taking the file alone as proof.

Save or reference the structured original together with the received time and any approved human-readable representation. Check whether the same invoice arrived first by electronic channel and later as a PDF copy. A technical transmission ID may differ even where both records describe the same bill. Use the legal supplier identifier, invoice number and other approved fields to test duplicates. A suspected duplicate should be linked and reviewed, not posted twice or deleted without trace.

Distinguish a correction or credit note from a fresh unrelated invoice. The appropriate response will depend on the supplier’s records, the invoice format, applicable rules and your organization’s policy. Do not edit an original e-invoice to create an amount that fits the receipt. Retain the original and record the approved resolution along with any later document supplied. An operator checking the ledger later should be able to understand which document was received and what the business did with it.

## Match the diamond, parcel, and unit of measure

Agree which item or group the order line refers to before comparing monetary amounts. A diamond purchase might name one stone by report, describe several individual stones at the same unit price, or specify a parcel with a total weight. Match the supplier reference, relevant report and lab, internal item or parent parcel, and unit. A report number alone does not show which item was accepted or establish the authenticity of the claim. It supports the evidence that receiving and purchasing must maintain.

A count of pieces and a weight in carats are different quantities. Confirm whether the invoice price applies per stone, per carat, per parcel, or to a separately quoted service. An amount of 2,000 may not mean the same thing on two documents. For converted or rounded values, preserve the source and applied basis. A quantity displayed with two decimal places can mask a difference if one record uses a different precision. Where tolerances exist, identify the field and approval rules rather than treating a missing stone as a rounding difference.

If order and receipt lines do not match one for one, maintain a cross-reference. Several accepted items may correspond to one invoiced quantity, or several receipts may fulfill one purchase order. Avoid allocating one receipt twice when reconciling multiple invoices. Link the exact prior matched quantities and dates where the purchasing system or approved worksheet records them. If a group is split, test how each component is represented without counting the parent total again.

## Compare value on the agreed basis

Once the records match by identity and unit, compare the accepted amount, currency, price basis, and any separate charge or credit. Check the agreed treatment for freight, insurance, certification or another fee rather than automatically treating every billed amount as the stone’s cost. Preserve the original invoice currency and the basis for any conversion. Compare document totals at the appropriate level without combining carrying values, selling prices, and net supplier amounts.

Ask purchasing or finance to confirm approved changes from the original order. A late quantity increase, substitution, or price change might have an authorized basis. An invoice cannot create that authorization merely by including a number. If an exception is real, preserve the before-and-after record, who approved the change, and which resulting quantity or value it affects. Do not make staff infer the context from a comment with no date.

Distinguish invoiced, booked, due, and settled amounts. They describe different states. A payment date or a PDF marked paid does not establish that all billed items were accepted. When the financial team decides to pay, hold or otherwise handle an exception, the reason should be tied to the purchase and receipt record, and it should follow the applicable agreement and process. This article does not prescribe when an amount is legally due or how to report tax.

## Worked example: MATCH-087 catches a full invoice on a partial receipt

In fictional MATCH-087, a buyer orders three diamonds with a combined weight of 3.20 ct at EUR 2,000 per carat. The order’s net value is EUR 6,400. Receiving accepts two stones totaling 2.10 ct. The remaining stone weighs 1.10 ct and has not been accepted as of the reconciliation. Under the unchanged example price basis, the accepted quantity corresponds to EUR 4,200 net.

The incoming structured invoice bills all three stones, 3.20 ct and EUR 6,400 net. The file passes its syntax checks and references the right order. The commercial match still finds a EUR 2,200 net difference between the invoiced and accepted quantities. This is not a duplicate or a conversion issue. It is the net amount associated with the one unaccepted item in the example. The system or reviewer must keep the technical and commercial results distinct.

The operator records the accepted receipt lines and applies the approved hold from straight-through processing. The exception refers to the exact item, quantity and price basis, and to the original electronic invoice. Purchasing checks whether later delivery or acceptance is expected and whether an amendment, supplier response or other approved evidence is necessary. Finance determines the disposition under the applicable terms. The case does not establish that EUR 4,200 must be paid immediately or that the full invoice should always be rejected.

When the case is resolved, preserve a dated link to the supporting material. If the third diamond is accepted later, that fact belongs in a later receipt record, not a backdated change to the first receipt. If an authorized correction is issued, connect it to the original invoice. A second reviewer should be able to reproduce 3.20 versus 2.10 ct and 6,400 versus 4,200 from the original evidence, and see which decision was eventually made.

## Route differences without rewriting source documents

Use reason codes that correspond to actions the buyer can take. A missing order reference may need a purchasing lookup. A mismatched seller may need supplier verification. An unaccepted stone needs receiving evidence. A wrong amount may require the procurement or accounts team to ask for a correction through the approved channel. A suspected duplicate needs a link to the earlier receipt or posting. One status named “problem” gives no clue who can resolve the item.

Record date of detection, owner, action due and approved disposition. If an issue affects several lines, identify the lines individually even if a single response closes them. Design a review to distinguish recorded evidence from a proposal waiting for approval. An anticipated delivery date is not acceptance; a draft credit request is not a valid credit document. Keep both if they explain why the outcome is still pending.

Before closing an exception, check the change against its original reason. If the issue was quantity, another document with the same grand total is not sufficient unless the expected lines and accepted quantities can be reconciled. If the variance arose from rate or currency, compare the agreed calculation and source records. The final disposition may be approved, held, corrected through the authorized workflow, or otherwise resolved, but it should not be silently renamed “matched.”

## Test the workflow at the point where staff use it

Use a test invoice and partial receipt with invented stock numbers. Have purchasing identify the order, receiving confirm what was accepted, and finance compare the signed-off quantity to the invoice. Test whether users can read the original and any working view without confusing them. Decide which steps are automated in the proposed configuration and which require a person. If a tool only receives the electronic invoice but has no approved link to your purchase ledger, document the manual step rather than calling it automatic reconciliation.

Run one known-pass record and one material exception. A test that contains no disagreement only proves that a simple record is readable. Have another authorized person open the completed issue and find the original e-invoice, the relevant purchase and receipt, and the dated approval. Also test the buyer’s authority boundaries: purchasing might confirm the ordered terms and receiving might confirm acceptance, while a separate finance role determines the posting or payment outcome.

Check what happens when the same document returns through another channel or several deliveries complete an order. Record how duplicate detection, partial receipts, and late credits would work in the actual configuration. Ensure the reference used to identify a bill is visible and stable. If you cannot locate the exception from a finance report without the original specialist, make that a training or configuration task before launch rather than a routine workaround.

[Carat Logic’s financial operations documentation](/features/invoicing-transactions) describes purchase orders, goods receipts that create inventory records, and landed cost handling. Test how those records fit your process in a [Carat Logic demo](/contact-us?tab=demo). Specify the electronic invoice format and reference data you use, and ask to verify each step in the proposed setup. Do not assume that a particular inbound network, automatic match, or posting action has been demonstrated unless you have seen it.

A useful final exercise is to ask another team member to explain the difference without looking at the invoice total first. Have them trace the accepted weight, read the agreed price terms and identify the missing physical acceptance. Then compare the resulting amount with the supplier document, recording the timestamp and exception category. If the outcome cannot be reproduced, correct the handoff or cross-reference before extending the process to other suppliers. This is especially important when later invoices, credits or receipts refer to the same purchase order and the original operator is not available.

## Frequently asked questions

### Does format validation prove that the purchase was accepted?

No. Format checks are separate from the buyer’s checks of supplier identity, agreed price, stock, receipt, and approval.

### What is a three-way match for a diamond purchase?

It compares the agreed purchase order, actual acceptance record, and supplier invoice. If the system cannot connect them by an approved reference, a reviewer must resolve the route.

### Should I compare pieces or carats?

Compare both when relevant, but apply the unit the order uses for each price. Do not multiply a per-carat amount by the number of stones.

### What if only part of the diamond order was accepted?

Record the actual accepted lines and quantity, compare the billed balance, and send the exception to the authorized decision owner.

### Is receipt the same as acceptance?

Not necessarily. A package may arrive before the contents are checked or approved. Record both events under your approved process.

### Can we edit a received e-invoice to match our order?

Preserve the original. Log the difference and record an authorized correction or later document rather than silently modifying the source.

### How do we recognize a copy of an invoice already received?

Compare the supplier identity, invoice number and other approved references, not only the attachment name or transport ID.

### What if the purchase order and invoice use different currencies?

Review the approved agreement and conversion basis. Preserve both source values and route any unresolved difference to the responsible role.

### Can Peppol match the invoice to our stock by itself?

The specification supports references used in verification. Your business still has to match them to the specific order, accepted receipt and inventory evidence.

### What sample should I bring to a software demo?

Bring a synthetic order, partial receipt, and invoice with a known discrepancy. Ask to trace the complete evidence and exception before treating the workflow as verified.
