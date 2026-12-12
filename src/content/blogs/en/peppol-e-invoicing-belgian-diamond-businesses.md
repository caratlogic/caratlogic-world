## Summary

For Belgian diamond businesses, Peppol e-invoicing starts when an authorized sale is ready to invoice, not when a stone leaves the vault. Confirm that the transaction is in scope, prepare a structured invoice from verified buyer and sale information, and track the send result separately from posting and payment. On incoming invoices, match the structured document to your purchase or approved conversion before posting. Keep the structured original, a readable view and the evidence needed to explain exceptions. Belgium’s domestic B2B rules have applied since 1 January 2026 for transactions within scope, with specific exceptions.

## What Peppol changes at a diamond trading desk

A diamond may be received from a supplier, placed in stock, sent on memo, returned, sold and paid for at different times. An invoice is not simply a nicer version of the paper that moves with the parcel. It is a separate business record that accounting must be able to match to a transaction. Peppol changes how structured records can be delivered between businesses. It does not turn every stock movement into a taxable sale or independently settle a disagreement over which item was sold.

Belgium’s official [e-invoicing scope guidance](https://efactuur.belgium.be/nl/article/voor-wie-wordt-e-facturatie-verplicht) says structured invoices are required from 1 January 2026 for in-scope domestic transactions between Belgian VAT-liable businesses. An emailed PDF alone does not meet that requirement. The official guidance also describes exceptions and conditions, including for certain exempt transactions and some businesses not established in Belgium. Do not use a customer’s VAT number by itself to resolve every case. Ask your finance lead or adviser to confirm how scope and the underlying VAT treatment apply to your business, especially for cross-border trade, agency arrangements or unusual memo agreements.

A structured invoice contains the data a compatible business system needs to interpret the document without retyping it. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/) documents the invoice and credit-note structures, while Peppol provides a framework for exchanging such records. A human-readable copy has a place in reviews and customer service. It does not replace the structured source where that source is required. Official [Belgian B2B guidance](https://efactuur.belgium.be/nl/FAQ/algemene-vragen-b2b) explains the conditions that apply to format, exchange and retention.

## 1. Decide which records become invoices

Begin with a list of actual situations your team handles: an ordinary direct sale, part of a memo converted to a sale, a supplier bill, a return after invoicing and a sale to a customer abroad. Ask accounting to agree on the point at which each kind of case becomes ready to invoice and on the documentation needed before that point. The correct answer depends on the transaction and your arrangements. Staff should have a practical internal rule and an exception path, not be expected to interpret tax law at the counter.

Connect the invoice line to a verified stock or order reference while keeping those identifiers separate. The number on a grading report points to grading information, the stock number identifies your inventory item and the invoice number identifies the financial document. They are not interchangeable. Where the receiving customer requires an agreed order reference, capture it before the invoice is issued. Only share necessary, authorized information and do not use the invoice as an all-purpose place to distribute stock photos, supplier costs or internal memo notes.

Treat outgoing and incoming records as separate processes. An outgoing document starts from your approved commercial record. An incoming invoice starts from another business’s document and needs to be compared to your own evidence. The party that controls each record, the owner of a mismatch, and the actions permitted differ. Your finance process should show those differences explicitly so that one clerk does not “fix” a supplier document locally by quietly changing the supplier’s figures.

| **Event** | **Business evidence to check** | **What not to infer** |
|---|---|---|
| Stone sent on memo | Memo reference, custody and agreed terms | An automatic sale or invoice |
| Approved line converted to a sale | Authorized agreement, order or sale reference, verified buyer | That every memo line converted |
| Structured invoice dispatched | Invoice ID, recipient and send result | That it was posted or paid |
| Supplier invoice received | Structured original plus purchase or conversion evidence | That every stated quantity and charge is accepted |

## 2. Prepare the buyer and invoice data before sending

Maintain the customer’s legal billing identity apart from nicknames and shop labels. Verify the entity, billing address, account identifiers and the corresponding network destination through your supported lookup or provider. The official [Belgian Peppol FAQ](https://efactuur.belgium.be/nl/FAQ/algemene-vragen-over-peppol) describes participant discovery. An identifier that finds the company in your internal address book is not necessarily the evidenced destination for routing a given record. Pay particular attention when a brand trades through multiple entities, a business moved branches, or a broker introduced the actual buyer.

Compare each approved line against the commercial document. In this trade, one line may describe a single identified diamond, while another may refer to multiple stones in a lot. A weight in carats is not a count of individual pieces. Record the agreed price basis, ensure the line has the required quantity and unit for the invoicing workflow, and compare the calculation to the available evidence. Avoid copying a per-carat quote into a total-price field or using stock intake counts as the billed quantity. Fields and codes that affect tax treatment should be reviewed under your company’s approved rules, not selected using a product nickname.

Before sending, verify the invoice number, currency, totals, customer details and references against the sale record. Keep any approved handoff between currencies visible in the internal evidence, and ask accounting to validate how the invoice should be presented. A technically valid document can still name the wrong buyer or bill the wrong amount. Schema validation and business review have different jobs. A small maker-checker step is particularly useful for a new buyer, a substantial amount, or the first document after a change of entity.

Pick one accountable system for issuing each invoice. When an inventory application and a ledger can both prepare or exchange records, decide where invoice numbering and dispatch originate, what moves downstream, and which process checks for duplicates. A team that uses two systems can be entirely organized, but it needs a documented handoff. People should know whether they are looking at a source document, a readable copy, a posting entry or a status record.

## 3. Send once, then reconcile each status separately

Look for evidence tied to the specific document after dispatch. What was sent, to whom, and through which integration or provider? Which result has the provider actually confirmed? A transport event does not prove the buyer has approved the document, posted it to its ledger or paid it. Do not write “accepted by customer” based only on a delivery signal. Where your setup supports a business response, record that response separately and use the provider’s own status definitions.

If the outcome is unknown, first check existing submission and routing evidence. The problem could be a delivery delay, wrong recipient, validation error or an internal processing failure unrelated to the network. Do not automatically create another financial document to make the earlier uncertainty disappear. Identify which record is affected, preserve references, and follow your approved correction, retry or escalation process. An internal notes field with the time, error description and next owner can save the finance team from repeating the same investigation.

Plan your correction path before an urgent transaction reveals its gaps. Draft adjustments before issue can often stay within review. The treatment of an issued document, a true rejection and a commercial return is not always the same. Use an accountant-approved procedure for credit notes and corrections, matched to the original document and the exact item or amount affected. Peppol BIS Billing documents distinct structures for invoices and credit notes; that distinction should survive in your internal records, too. Seek advice if the transaction or timing is unclear rather than assuming that deleting a local copy reverses issuance.

Store the structured original and a way to open it in a readable form. The Belgian B2B guidance discusses preserving the structured invoice and ensuring readability for the applicable retention period. Your policy should say where documents are kept, who can access or retrieve them and how finance can locate them by number or counterparty. A readable PDF can assist review without becoming the only surviving copy. Arrange a retrieval test before declaring the archive reliable.

## 4. Match incoming invoices before ledger posting

Assign incoming bills to a recognizable queue and record what makes them ready to post. Match the seller’s legal identity and billing references against the expected transaction. Then check quantities, invoice totals, dates and any agreed documents or item references. On a diamond purchase, the match may require both inventory and finance: the stock team can confirm which stone or parcel arrived, while finance checks that the claimed amount and transaction terms belong to that purchase.

Imagine a supplier invoice includes two pieces, but the approved order record and receipt support one. Preserve the original invoice unchanged, compare the records and log the discrepancy. Make sure the apparent mismatch is not a unit issue or an agreed shipment split. Until an authorized reviewer resolves it, the document can remain received but not posted under your policy. Do not silently replace the quantity in a way that leaves the original record invisible to an auditor or the colleague who picks up the case.

Duplicate handling has to work on receiving as well as sending. The same commercial charge might be represented by a structured invoice and a readable copy, or by the same structured invoice delivered through different internal routes. Use the supplier identity, document reference and your financial evidence to recognize duplicates before posting. Do not use the PDF filename alone as the test. If the amounts or references differ, investigate rather than labeling both items duplicates or immediately paying both.

## Worked example: one memo line becomes a sale

PEPPOL-063 is a fictional Antwerp wholesaler’s workflow. Two diamonds went to an established business customer on one memo. The customer confirms the purchase of one; the other stays on memo under the parties’ agreement. The responsible salesperson records the approved conversion for the one item, and finance verifies the customer identity, customer reference and price basis before issuing that line. The memo and packing record remain separate evidence. The invoice does not present the second stone as sold simply because the original shipment contained both.

The team confirms its buyer and transaction are already classified under its policy. It prepares and sends one structured invoice using the approved process. The returned transport signal is recorded against that document. Accounts receivable continues to track posting and cleared payment separately rather than taking a network status as settlement. When the customer needs a readable view for review, the team obtains it through the normal process without issuing a duplicate invoice.

The same day, a supplier invoice arrives with a quantity that differs from the team’s approved purchase record. Accounts saves the structured original and sends the discrepancy to the authorized reviewer before posting. No one adjusts the supplier’s source record or invents a second document to bridge the mismatch. The controller can reconstruct both stories later: which memo line became a sale, which structured document went out, and why the incoming document was held.

## Test the workflow with the people who will use it

Before expanding an integration, have sales, inventory and finance run a small set of scenarios. Include a normal outgoing invoice, a structured incoming invoice, a realistic error or unusual identifier, and the approved route for a correction. The test should show not just that a document can be sent, but also that someone can find the current state if it fails, confirm whether an existing attempt succeeded, and retrieve the structured record later. Use test data or an authorized test route where available. Do not send real invoices simply to see what happens.

[Carat Logic’s Peppol integration](/integrations/peppol-e-invoicing) describes preparing and sending e-invoices and receiving incoming documents in Carat Logic. It does not independently determine Belgian tax scope or guarantee a particular accounting sync, retention configuration or dispute workflow. In a [Carat Logic demo](/contact-us?tab=demo), bring a redacted sale from memo and a supplier quantity dispute. Ask which parts the system documents, what the displayed statuses mean, and which steps belong to your bookkeeping software or team.

## Frequently asked questions

### Is a PDF sent by email a Peppol invoice?

No. A PDF is normally a human-readable representation, not the structured document exchanged through Peppol. For Belgian domestic B2B transactions that fall within the structured-invoice mandate, an emailed PDF alone does not meet it.

### Does the Belgian requirement apply to every diamond sale?

No. Scope depends on who the parties are and the nature of the transaction. Belgian official guidance explains the domestic B2B requirements and exceptions. Check your business’s treatment with a qualified adviser rather than inferring it from the product or a VAT number alone.

### Must a memo become an invoice when a diamond is shipped?

Do not assume so. Memo and custody records track the movement or commercial arrangement. Review the terms and the approved decision that makes a transaction ready to invoice. A partial conversion should identify the actual sale line separately from the remaining memo.

### What is a Peppol participant identifier for?

It helps identify a party or destination for document exchange. Confirm the correct legal entity and supported route in your workflow. Do not treat the identifier as proof of the customer’s approval of a transaction.

### Does a transmitted invoice count as paid?

No. Transmission relates to exchanging a document, while payment requires financial evidence. Keep dispatch, business acceptance if observed, ledger posting and cleared funds in separate statuses.

### What if my invoice and stock quantities use different units?

Verify the approved commercial basis and check the required invoice unit and quantity. One parcel or one carat should not be silently represented as one piece. Preserve stock detail separately and have finance validate the actual billable lines.

### What do I keep for a later audit or dispute?

Keep the structured original, the ability to render or read it, and the evidence that links it to the transaction and any correction. Apply your approved retention policy and consult the official guidance on what covers your case.

### Can I simply resend a document with an uncertain status?

Check the existing document and available send evidence first. A blind resend can make it unclear which record was issued or where a duplicate originated. Follow the supported process and your finance team’s instruction for retry versus correction.

### How should I handle a supplier invoice that does not match my receipt?

Keep the supplier’s original document, compare identity, quantity, basis and terms to the approved purchase, and record the issue for the correct reviewer. Do not silently edit the incoming evidence to make it match your purchase record.

### Is Peppol setup enough by itself to guarantee compliance?

No. A connection supports exchange. Your business still needs to classify transactions correctly, issue accurate structured documents where required, handle exceptions and retain the necessary evidence. Confirm responsibilities, systems and current rules with your provider and advisers.
