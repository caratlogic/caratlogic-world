## Summary

A standalone PDF invoice is designed to be read by a person. A structured e-invoice carries invoice data in agreed fields that another system can process directly. Some formats, including Factur-X, can combine a PDF view with structured data in one file. Neither a readable copy nor a successful upload tells you that the buyer accepted the invoice. In the example below, the invoice total is correct but the payload can still describe the wrong billing unit. Check what the parties agreed, what the receiving system received, and what was ultimately approved and paid.

## Why the distinction matters to a diamond wholesaler

A buyer opens a PDF that says a diamond weighs 1.20 carats and costs EUR 2,400 per carat. The PDF shows EUR 2,880 for that line. The buyer also receives an invoice through a structured channel. The amount is identical, but the receiving system records the quantity in pieces rather than carats. Looking at the grand total will not reveal the discrepancy. A system can accept well-formed data that still describes a different purchase from the one the buyer agreed to.

That risk matters because a diamond or gemstone can be described, counted and priced in different units on the same transaction. A ruby can weigh 1.10 ct and still be sold as one piece with a fixed price. A parcel can have many stones, a single total weight and a separately agreed pricing basis. Decide which quantities are descriptive and which drive the charged amount before choosing what to transmit. The preparation of the actual commercial invoice and the mapping into a receiving format are related tasks, not the same check.

## A PDF, a structured invoice and a readable copy

An ordinary emailed PDF transmits a visual document. It may have selectable text, or it may be a scan. A human can read its layout, but another accounting system is not necessarily able to determine which number is the billed quantity, which is the rate and which refers to the purchase order. Optical character recognition or a manual import can extract information, but that creates a separate data record with its own validation needs. Extracting numbers from a source document does not make that source PDF an agreed structured invoice.

The [European Commission's eInvoicing guidance](https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108851/What%2Bis%2BeInvoicing) explains structured invoicing in terms of machine-processable data. A structured invoice has defined fields and uses a syntax and profile that the recipient or applicable system accepts. An XML file is not automatically a compliant e-invoice merely because it is XML; it must express the right invoice data and meet the required rules. Likewise, a spreadsheet with columns is not automatically an accepted invoice format.

There is an important exception to “PDF versus e-invoice.” The [French tax administration's format guide](https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiches_reforme/fiche-1_f_v.pdf) lists Factur-X alongside UBL and CII and describes its combination of structured XML and a readable PDF. The PDF-like appearance does not tell you whether an agreed payload is present. An ordinary email attachment without that payload is different. Confirm the required format and route for the specific trade and receiving party; don't use this format example as a declaration of which rules apply to your invoice.

## Worked example: one diamond, one ruby and two billing units

Consider fictional invoice INV-029. The buyer accepted two items from a memo and confirmed the quantities and price basis. The figures are illustrative, in euros and before tax. They are not a ready-to-send invoice or a recommendation about tax treatment.

| **Item** | **Agreed billing unit** | **Rate and adjustment** | **Net line** |
|---|---|---|---|
| D-201 diamond | 1.20 metric carats | EUR 2,400 per ct | EUR 2,880 |
| G-202 ruby, weighing 1.10 ct | 1 piece | EUR 675 per piece, less EUR 45 line allowance | EUR 630 |
| INV-029 | Two lines | Net before tax | EUR 3,510 |

For D-201, the weight is also the billed quantity. Where supported by the active profile and agreement, represent the quantity as 1.20 metric carats and a price for one metric carat. For G-202, the ruby's 1.10 ct weight helps identify what was purchased, but it is not the invoiced quantity. The bill is for one piece, at EUR 675, less a EUR 45 allowance. Keep those concepts separate in the mapped payload and the readable view. If the receiver instead requires a one-piece basis for a per-carat negotiated price, agree and document the supported representation; don't silently substitute a different unit.

[OpenPeppol's unit list](https://docs.peppol.eu/poacc/billing/3.0/codelist/UNECERec20/) identifies CTM as metric carat. Its published [line calculation rule R120](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R120/) checks a line net using the quantity, price basis and relevant line charges and allowances. [R130](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R130/) checks the unit match when a price base quantity is supplied. Use the actual rules and version active on your endpoint. A particular recipient can require additional checks.

Suppose a mapping sets both the billed unit and price base unit to pieces, while keeping the numeric fields for the diamond unchanged. A valid code, a matching unit within the line and a total of EUR 2,880 do not prove the underlying order was billed correctly. Other rules or the receiver might reject it. Even if the arithmetic and consistency checks pass, compare the payload to the buyer's order and the specific memo lines the buyer accepted. Price basis and meaning must agree, not just the sum.

## Keep transport, validation, approval and payment separate

**Transport.** A technical receipt can show that a message reached a point in the network or platform. Keep the message or submission identifier and time. An upload screen that says “submitted” is not necessarily confirmation that the buyer has received usable data or that their system can post it.

**Validation.** A format or business-rule result can show that the payload conforms to a given profile within the checks that ran. It can also point to a rejected line, a missing identifier or a mismatched amount. Keep the reported rule and exact transaction reference so that somebody can reproduce the issue. Passing format validation does not prove the purchase was agreed or that the buyer is ready to pay.

**Buyer review.** A buyer may match the invoice to the order, receipt and memo acceptance, approve it or raise a discrepancy. The [OpenPeppol Invoice Response specification](https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/) illustrates how business-level responses can be distinct from transport. Check what your particular buyer and providers actually support. A phone or email dispute can still require action even when your dashboard shows successful transmission.

**Payment.** Keep allocation and evidence of settlement separately. An approved invoice, an instruction to pay and actual receipt in a bank or payment ledger can occur on different dates. Use the right invoice identifier for allocation, especially where one payment covers several invoices or some amounts remain open. Trace credit and correction documents back to the correct original; do not send a fresh commercial charge just to repair a technical response.

## Compare the actual documents before you change the workflow

Choose one issued invoice that has already cleared your internal approval, remove data that does not belong in a test, and prepare a dry-run example with the same decisions. Compare the source order and accepted memo lines to both presentations. Check the supplier and buyer identity, routing identifiers, invoice number, currency, line quantity, unit and price basis, adjustments and totals. Add a stock ID or report reference only where permitted and useful. A grading report identifies gemological evidence; it does not substitute for the buyer's purchase order or invoice number.

Ask what the buyer will consider the original. If the buyer receives both a readable PDF and structured data for the same invoice, tie them to one transaction record. Give the buyer a clear way to identify a visual copy when appropriate and run a duplicate-posting test. The details depend on the route and policy: keep the required original and evidence, and don't assume a visual PDF can always replace the retained structured document.

Try one deliberately wrong unit, one valid-looking but commercially wrong example, and one missing buyer identifier. Observe which stage detects each error. Try a technically successful delivery that is later disputed by accounts payable. Record who sees the issue and who approves a correction. If an issued invoice must change, follow the applicable correction procedure rather than editing a stored original in place. Save the earlier document and reference its approved correction where required.

## Copyable invoice handoff worksheet

Use a record like this for each supported route. Keep raw invoice payloads and supporting documents in controlled systems rather than pasting customer details into a broadly shared spreadsheet.

| **Checkpoint** | **Evidence** | **Action or owner** |
|---|---|---|
| Commercial source | Buyer order and accepted memo lines; stock ID, rate and agreed billing unit | Sales verifies D-201 by ct and G-202 by piece |
| Payload and view | Structured data and readable rendition of the same invoice | Billing compares numbers, units and allowances before release |
| Technical delivery | Submission and transport references; validation result | Operator records each status without inferring buyer approval |
| Buyer review and settlement | Buyer status or matching evidence; bank receipt and allocation | Accounts follows up and closes only the appropriate stage |
| Exception | Original, issue, supporting proof and reviewed correction reference | Named owner tracks next action and due time |

Start with a low-risk transaction and keep manual verification until you know how each stage behaves. If your team uses more than one route, keep a small matrix by seller entity and buyer. Record which profile and identifiers apply, how to check successful receipt, when to escalate and what to retain. Language or location alone does not establish what a business is required to send. Verify applicable regimes and deadlines with the competent authorities or advisers before changing operating policy.

## A practical acceptance test for the accounts team

Before the first live send, assemble a short test packet with a fictional order, an accepted memo line, the proposed readable view and the actual structured output. Give one person the order and another person the invoice evidence. Ask them to identify the diamond and ruby lines without telling them which field is wrong. A good test is one where they can say that G-202 weighs 1.10 ct but is billed as one piece, even if the caption on the readable document is abbreviated. The outcome should be repeatable by another person on a different shift.

Record the expected behaviour for three failure cases. If a routing identifier is wrong, the operator should know whether anything reached the buyer, whom to contact internally and which identifiers to verify before another submission. If the buyer receives the payload but disputes the line unit, the operator should know how to capture that evidence and assign commercial review. If the buyer approves the invoice but money has not arrived, accounts should see an open receivable, not a technical delivery failure. Each owner should know which evidence changes their status.

For a hybrid or optional visual copy, inspect both views after a correction. Compare the unit, rate, allowance, total and invoice identity, not just the date printed on the page. Where the buyer uses an import, ask them to inspect the resulting payable or provide a test readback. A copy can be useful when two teams need to discuss the same transaction, but it should not carry different terms from the structured record. Track any mismatch as an exception rather than assuming whichever view looks more polished is right.

## What to verify in a Carat Logic demo

The [Carat Logic Peppol integration page](/integrations/peppol-e-invoicing) describes sending and receiving structured invoices. That does not establish that each configured connection displays every buyer response, posts all invoices to accounting, detects duplicates automatically or matches bank settlement. In a [Carat Logic demo](/contact-us?tab=demo), ask to walk through both units in INV-029, then inspect the structured result and any available response with the accounts team.

Bring a buyer's permitted test specification, no credentials or confidential invoices. Ask where operators can see the payload, how exceptions are handled, ways to keep a rendered view aligned with the original, and what has to be verified in another tool. Before switching a real trading partner, confirm which parties own the failure and correction procedures. A usable walkthrough should leave staff knowing how to recognize that an invoice was sent, how to verify the buyer's decision, and where to look for actual payment.

## Frequently asked questions

### Is a PDF sent by email a structured e-invoice?

Not an ordinary standalone PDF. A structured e-invoice carries agreed machine-readable data. A hybrid document can have that data as well as a PDF view.

### Is every XML invoice valid for every buyer?

No. Check the required syntax, profile, fields, route and business rules for the actual recipient and transaction.

### Can a file that looks like a PDF contain a structured invoice?

Yes. Factur-X is an example of a defined hybrid. Verify the actual payload, applicable rules and receiving route, not the file's appearance alone.

### Do I bill a 1.10 ct ruby as 1.10 units?

Only if the order is actually priced and billed by that quantity and unit. If the ruby is sold as one piece, the weight is descriptive and the billed quantity is one piece.

### Why can a wrong unit pass an arithmetic check?

If numbers and encoded units are consistent, the calculation can still tie. It may not represent the commercial unit in the order or accepted memo.

### Does a transport acknowledgment mean the buyer approves the invoice?

No. It concerns the transmission step. Check buyer review separately, where available, and keep the supporting evidence.

### Does an approved invoice mean the payment has arrived?

No. Use bank or payment records and invoice allocation to confirm actual settlement.

### Can OCR replace structured invoicing?

OCR can extract or convert data for a workflow, but the source PDF and a structured invoice produced from it are distinct artifacts. Verify the result and applicable route.

### What if the buyer receives two versions of the same invoice?

Link the payload and visual copy to one transaction and prevent duplicate posting. Retain the proper original under your applicable rules.

### Is Peppol required for every diamond trader?

No universal channel requirement follows from selling diamonds. Check the applicable regime, trading parties and the chosen route before issuing invoices.
