## Summary

India’s GST e-invoicing process registers details of applicable documents with an Invoice Registration Portal (IRP). The wholesale trader prepares the invoice in its own system, submits the prescribed data and retrieves the registration response, including the Invoice Reference Number (IRN) and the signed QR code. The team should confirm separately whether the taxpayer and document are in scope, whether a reporting time restriction applies and whether the prepared invoice matches the approved diamond transaction.

Start with a test in which a diamond parcel was quoted in US dollars per carat, but the final invoice requires finance-approved values for its statutory reporting. Keep the quoted price, billable weight, buyer GSTIN, approved currency conversion where applicable and reference number linked, without confusing them with payment or stock status. Prove that the wrong buyer registration is caught before sending and that a delayed response does not trigger a duplicate invoice.

## Separate the e-invoicing mandate from the IRP reporting window

The GST e-invoicing mandate is not a rule that every invoice created by a diamond firm must be uploaded. Confirm the applicable taxpayer class, turnover history, exemptions and document scope first. [CBIC Notification No. 10/2023 – Central Tax](https://einvoice6.gst.gov.in/content/wp-content/uploads/2023/05/GST-notification-10-central-tax-english-2023.pdf) lowered the notified threshold to aggregate turnover exceeding ₹5 crore, effective August 1, 2023, by amending the existing notification. The underlying rules use the prescribed prior-year lookback starting in financial year 2017–18. Do not decide applicability solely from this month’s sales, a branch’s figures or a total from one GSTIN. Check the current notification and exclusions with the person responsible for GST, and confirm whether a particular transaction and document type are covered.

A different check concerns reporting time. An [IRP production advisory on the 30-day restriction](https://einvoice6.gst.gov.in/content/revised-time-limit-for-e-invoice-reporting-for-businesses-with-aato-of-%E2%82%B910-crores-above/) describes the restriction effective April 1, 2025 for taxpayers with aggregate annual turnover (AATO) of ₹10 crore and above, for affected documents including invoices, credit notes and debit notes. A firm below that particular reporting threshold can still be within the e-invoicing mandate. The absence of that specific portal restriction is not permission to delay registration. Check the current operating guidance before relying on a deadline, including how the portal counts the document date and how the rule applies to the individual GSTIN and document.

Keep the results in a dated matrix: seller GSTIN, responsible finance reviewer, category of transaction, applicable document type, channel and time controls. Test distinct cases for a domestic business sale, consumer transaction, export and adjustment rather than carrying one result from one column to every sale. This guide explains data preparation and internal workflow. It does not determine a taxpayer’s eligibility or the GST treatment of a particular stone.

## Establish the seller and the buyer before working on the amounts

Two branches may share a name and still act under different registrations. The seller record should show which legal business and registration are issuing the invoice, along with the location involved. Treat a branch change as a new verification event, not a display preference. If a delivery arrangement changes just before dispatch, the invoice owner should confirm whether only the logistics record needs adjustment or the statutory data is also affected.

For the buyer, begin at order acceptance. Match the legal recipient and applicable GSTIN to the approved billing master and the relevant official verification source. Format and character checks catch some typing mistakes, but they cannot tell whether a valid GSTIN belongs to the intended account. Check duplicates in the customer master and distinguish bill-to details from ship-to details and separate delivery instructions. If the order specifies a different customer entity or branch from the saved record, put it into a finance review queue. Do not use a familiar older contact or prior invoice as authority to overwrite the buyer.

Describe the owner of each change. Sales confirms the sale and supplies the approved order revision. Inventory confirms the lot, counts and weights shown on the stock record. Finance approves billing identity and statutory treatment. The authorized issuer manages the registration submission and response. For a small firm where one employee covers multiple roles, a second person can still review high-risk changes, like a new buyer registration or manual currency override. Use synthetic data when showing this process outside the finance team.

## Follow the price basis all the way from quote to invoice

The position of a decimal and the choice of unit can matter more than the formatting of an invoice. Start with the negotiated basis: a single stone per piece, a parcel per carat, a fixed parcel total or another approved method. A warehouse weight, count of stones, unit price and quoted amount are different facts. Do not copy the number of pieces into the billing quantity for a price quoted per carat. Conversely, do not bill a piece-priced line on the weight simply because a detailed diamond stock record keeps that measurement.

Use one sample with two line items priced differently. Ask a person who did not enter the order to reproduce the pre-tax commercial amounts from the approved document and lot records. Check pricing unit, billable quantity, precision, discount treatment, rounding and commercial currency. A small difference should have an explanation, not an undocumented override introduced to make the invoice add up. Diamonds can be invoiced individually or as lots, so check which commercial line corresponds to which units and inventory references.

When the approved quote is in USD, mark that currency clearly in the order record. The applicable statutory invoice and reporting fields may require different currency handling, depending on the transaction and approved treatment. Finance should record the chosen rate source, effective date and conversion sequence where applicable, and be able to reconcile quote numbers to the approved reporting values. Do not guess a universal conversion rule from a broker message or reuse yesterday’s rate. Keep the quote and the statutory document distinct so a later change to the presentation does not lose the original agreed basis.

| **Record** | **Check before release** | **Owner** |
|---|---|---|
| Approved trade terms | Currency, price basis, and current revision | Sales |
| Allocated inventory | Stone or lot reference, physical count, and weight | Inventory |
| Statutory invoice draft | Seller, buyer, units, classification, values and applicable fields | Finance |
| IRP result | Match the registration response to the exact approved invoice | Authorized issuer |

Use the [notified GST e-invoice structure](https://einvoice6.gst.gov.in/content/notified-e-invoice-schema/) to verify field names and applicable validations in the actual implementation. Examples include transaction type, document identity, seller and buyer details, line quantities, classifications, monetary amounts and totals. Do not treat an example item code or tax rate found in a demo as the correct one for the business. Have finance approve the relevant HSN and GST treatment under current rules. An IRP validation outcome is not a substitute for this review.

## Test the full chain with a fictional parcel

In case GST-065, an Indian seller agrees to supply a parcel of four polished diamonds. The approved billable parcel weight is 2.40 ct and the quote is USD 1,800 per carat. This makes the commercial pricing basis USD 4,320 before any applicable adjustment or tax. It does not imply that the statutory invoice should report that figure in USD or adopt any specific tax rate. Finance reviews the transaction and prepares the applicable invoice values, using its approved currency and tax procedures. Stock still shows four individual stones, not a quantity of four times the price per carat.

Before submitting, the finance reviewer compares the buyer on the order with the destination registration selected in the draft. The draft is pointing to the customer’s older GSTIN. The reviewer holds release, asks the designated owner to confirm the correct buyer registration and updates the draft through the approved process. No example GSTIN is needed. The corrected draft is identified with its own revision and independently checked before registration. The original USD quote remains intact, making the approved invoice reproducible without reverse-engineering a conversion from a screenshot.

The issuer then sends details for registration and matches the returned IRN and signed QR code to the same invoice. If a response disappears before the status is clear, the issuer checks the original transaction evidence before resending anything. An employee can show the approved order, actual units, corrected buyer, final payload version and matching response without opening another invoice. Separately, inventory records the real handover and accounts receivable records actual settlement. The test is complete only when each of those states can be demonstrated independently.

## Build recovery and review into normal operations

Name the person who checks exceptions during business hours and backup coverage for a deadline approaching after shift change. A clear rejection calls for diagnosis and approved correction. An uncertain response calls for status verification of the original before choosing a next step. An already registered invoice that requires a change calls for a compliant correction process, not silently editing a record or creating a replacement based on guesswork. Check the current official conditions for cancellation or subsequent documents with your finance team rather than putting one informal cancellation rule on every scenario.

Capture the internal document reference, intended document type, seller GSTIN, submission timestamp and any official reference provided by the system. A later accountant should be able to recover the IRN and QR attached to the actual invoice version. Keep detailed error logs in restricted access and avoid circulating real GSTINs, customer details or credentials in broad support chats or marketing material. If a portal status is unclear, give the technical reviewer enough non-sensitive information to locate the problem and retain the final resolution in the invoice history.

Reconcile quantities and amounts with stock and accounting rather than treating a successful registration as a substitute for either. An approved invoice might be registered before goods leave the secure room. A customer could part-pay, or one transfer could settle more than one open invoice. Test a partial shipment, disputed weight or duplicate-looking payment separately, following finance’s guidance on what the law requires in each case. Use transaction references, not a shared human-readable label, to reconstruct the chain.

A sensible roll-out test should include an in-scope sale, an unresolved buyer identifier, missing optional versus mandatory data, an explicit rejection, a missing response, and a credit or debit adjustment if applicable. Invite a second employee to run the workflow from the written instructions alone. Let them show where dates are checked and how they would avoid a duplicate. Test in the appropriate non-production setup with synthetic records; use no real customer data to illustrate an error.

## What to ask in a CaratLogic demo

[CaratLogic’s GST e-invoicing integration](/integrations/gst-e-invoicing) describes preparing the invoice, sending its details for e-invoice registration, receiving the registered response and keeping details such as the IRN and QR code with the invoice. This is the product scope set out publicly, not an assurance that statutory classification, filings, logistics documentation or payment reconciliation are automated. At a [CaratLogic demo](/contact-us?tab=demo), use the anonymized GST-065 scenario. Ask where your team can see the approved quantity and basis, who can send the record and how the response is matched to that invoice.

Bring an example of an exception you see frequently, such as a change of billing branch or a rejection returned just before dispatch. Ask which decisions stay with finance, which data can be validated in your configuration, and what the team needs to account for separately. Sign off only after two people can reproduce the trace from quote to registration and find a missing response without inadvertently creating a duplicate.

## Frequently asked questions

### What is GST e-invoicing in India?

It is the process of reporting prescribed data for applicable documents to an IRP for registration. The business prepares the invoice in its own billing system; the registration response includes an IRN and a signed QR code. The IRP does not negotiate price or decide the document’s commercial accuracy.

### Does every Indian diamond trader have to register e-invoices?

No. Applicability depends on the notified taxpayer class, aggregate turnover in the relevant prior years, exclusions and the document or transaction in question. Ask the person responsible for GST to confirm the current rules for your business. Do not assume that trading in diamonds creates a blanket exemption or mandate.

### Is the ₹5 crore rule the same as the 30-day reporting restriction?

No. The amended notification concerns the e-invoicing mandate for covered taxpayers exceeding the stated turnover threshold. The IRP advisory’s 30-day restriction applies to the stated ₹10 crore-and-above AATO group and affected documents. Check both independently in the current guidance.

### What if a valid GSTIN belongs to a different buyer branch?

Pause the invoice. A pass on format does not prove that the registration is appropriate for this transaction. Check the final legal buyer and billing registration with the custodian of the approved master and keep a record of the resulting approval before releasing the draft.

### Should I bill a diamond parcel by carat or by stone?

Follow the approved pricing basis for that sale. The illustrative GST-065 parcel contains four stones but is priced on 2.40 ct. Test that the invoice’s commercial amount agrees with the quote, while preserving the physical count and weight in the relevant stock records.

### Can I use the same totals as a USD quote in my GST invoice?

Do not assume the quote is the statutory document. Finance should determine applicable currency fields, conversion and tax treatment for the transaction. Record the approved method and retain both source terms and statutory values so the invoice totals can be reconciled.

### What does an IRN identify?

The Invoice Reference Number identifies the registered document. Link it to the seller’s original invoice number and approved document version, and keep the signed QR code with the corresponding document. It does not identify a gemstone or establish that goods were dispatched.

### What if the registration request times out?

Check the original request and status before sending new data. Record any submission reference and time. Distinguish a definitive rejection, which may need an approved repair, from an unknown status where an IRN might already exist. Follow the escalation procedure instead of creating a second invoice.

### Does a successful IRP response prove the customer paid?

No. It concerns registration, not settlement. Match the bank or accounts receivable information independently. Dispatch is a third event, evidenced by the actual movement or handover of goods. Do not close open stock or cash work because an IRN appears.

### What is supported by the CaratLogic integration?

The product page describes sending invoice data for registration and returning registered details to the invoice workflow. Check specific permissions, exception handling and record handoffs in your setup. The integration does not substitute for deciding whether a transaction is covered or approving the tax treatment.
