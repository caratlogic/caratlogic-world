## Summary

KSeF, Poland’s national e-invoicing system, exchanges structured invoices. For a diamond or colored gemstone wholesaler, preparation means checking which Polish sellers and transactions are in scope, translating approved trade data into the current invoice structure, and reconciling the official response without treating it as proof of shipment or payment. Check the buyer’s legal entity and NIP where applicable, agree which lines are priced per stone or per carat, and give finance a way to resolve a missing acknowledgment without creating a second invoice.

Start with one anonymized domestic wholesale order that contains two different pricing units. Trace it from order approval through invoice preparation, submission, receipt, and accounting. Then simulate an invalid buyer identifier and a delayed response. A good test leaves one invoice chain, an identifiable person responsible for each exception, and independent stock and cash records.

## Confirm who must issue and who must receive

Krajowy System e-Faktur (KSeF) is the Polish Ministry of Finance’s system for issuing, transmitting, receiving, accessing, and storing structured invoices. It assigns a unique number to a structured invoice. That does not make every wholesale transaction identically subject to the system. Establish which legal entity is selling, whether a Polish establishment is involved, who the buyer is, and how the transaction is classified. The language of the order and the place the parcel was packed do not answer those questions by themselves.

The Polish Ministry’s [mandatory KSeF scope guidance](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/) sets out the two 2026 issuance phases. The first began February 1 for taxpayers whose 2024 sales including tax exceeded PLN 200 million. The general phase began April 1 for the remaining in-scope taxpayers, with a temporary exception until the end of 2026 for qualifying invoiced sales within the applicable monthly gross PLN 10,000 limit. Read the exact scope and crossing rule before using that exception; it is not a blanket test of all cash receipts or a standing exemption for small gemstone dealers. The Ministry separately identifies February 1 as the start for receiving invoices through KSeF, so do not postpone your incoming process solely because an issuance exception applies.

Business establishment and buyer status can alter the result. The official publication discusses foreign suppliers with no Polish establishment, those with a Polish fixed establishment not participating in the supply, consumer transactions, and specific special procedures separately. Do not extrapolate the outcomes from a domestic B2B test to a counterparty abroad or a direct-to-consumer order. Ask your Polish tax adviser to approve a short decision matrix with separate rows for domestic sale, cross-border sale, return or correction, and purchase from overseas. Record the source or policy version beside each decision and date the review before rollout. In particular, revisit any 2026 transition rule before relying on the process in 2027.

## Map the entities before mapping the stones

A buyer record is more than a recognizable trading name. A purchasing office, a logistics agent, and the legal buyer can all use the same email domain. Conversely, two related companies can have similar names and different tax identifiers. Sales should select the legal customer on the approved order; finance should verify the invoice identity and NIP, the Polish tax identification number, where that identifier fits the transaction. If an address in the goods instructions differs from a billing address, distinguish the two instead of overwriting the tax master to match the delivery label.

Choose an owner for each persistent field. Sales proposes new customer or order data, a named finance reviewer approves a legal-identity change, and an authorized issuer submits the correct version of the invoice. A request arriving just before dispatch is a good test: a different delivery address may be operational, while a changed buyer entity can require a new approval. Neither a forwarded email nor a familiar contact is enough to silently reassign an invoice. If a field cannot be verified, hold the invoicing draft and route the case to its owner.

Domestic NIP format checks help prevent typos but do not prove that a number belongs to the intended buyer. Compare against the approved record and the authoritative source appropriate to the case. International counterparties may use other identifiers; the Polish accountant or implementation team should document the condition for each mapping rather than using a guessed equivalent or a dummy NIP. Keep billing data and authentication material out of editor screenshots and demo files.

## Keep stone counts, carat weights, and pricing bases distinct

A parcel may contain several stones measured together, or it may be sold as a fixed number of individually priced items. Start with how the order was approved. If one stone is priced per piece, the physical weight can remain useful on the item record without becoming the priced quantity. If a parcel is quoted per carat, verify the billable weight and the unit on that line; the number of stones should not silently replace the weight as the multiplier.

Trace unit, quantity, unit price, and resulting amount together to a single order revision. Use separate checks for decimal precision in the transaction record and the approved financial rounding policy in the invoice. Do not let a scale reading or a display label decide rounding. If a fraction of a carat has been rounded for warehouse display, the calculation should use the approved value, not a copied display number. Have finance review discounts, credits, exchange rates, and taxes under its own procedures. A technically accepted XML does not confirm that the quoted price basis or tax treatment was correct.

| **Source of truth** | **Example check** | **Exception owner** |
|---|---|---|
| Approved order revision | Confirm price is per piece or per carat on each line | Sales operations |
| Stock or parcel record | Confirm stone count, measured weight, and allocation | Inventory |
| Buyer master | Match legal buyer and applicable approved NIP | Finance |
| Invoice and KSeF response | Match unique invoice reference and official response | Authorized issuer |

For a mixed order, let one person read the approved deal and another calculate the invoice without being told the first answer. The reconciliation should expose a unit swap: the amount ought to follow the contracted quantity and not the number of stock records. The [official FA(3) structure](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/struktura-logiczna-fa-3/) replaced FA(2) from February 1, 2026. Use current official schema documentation and samples to confirm any field mapping. Do not copy a past implementation’s field assumptions without checking version, conditionality, and validation in the target setup.

## Give each event its own record

A draft can be approved without a submission having succeeded. A request can have been sent without the team yet seeing its result. A warehouse shipment can be correctly packed but not yet carried out. A buyer can pay one invoice in installments, or pay more than one invoice with one transfer. Design the handoffs so each team can tell what happened in its own process without inferring it from a green label elsewhere.

Distinguish the internal order and dispatch identifiers, the seller’s invoice number, the identifier attached to the technical submission where one is available, and the unique KSeF number. Preserve the official acknowledgment, known as UPO, and link it to the right invoice and version. Use the assigned KSeF number returned in the acknowledgment, not a number typed from the draft as if it already came from the national system. Accounting should reconcile its posting independently, and accounts receivable should match payment against the open balance. If you send a PDF representation in a permitted workflow, do not confuse it with the structured payload or acknowledgment.

Set a named owner and a second reviewer for events whose status cannot be determined. One simulated failure is useful: the interface times out after pressing submit while the service might have received the request. Record the exact invoice version, submission time, and any available reference. Check the existing transaction and acknowledgment before another transmission. If the system explicitly rejected the payload, follow your documented repair and reapproval procedure; if it was accepted, use the approved correction path when necessary. If the status remains unclear, escalate rather than improvising a replacement. The [Ministry’s special issuance modes guide](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/tryby-szczegolne-wystawiania-faktur/) distinguishes scenarios such as offline24, maintenance, and emergency. Confirm the relevant delivery, marking, and submission rules for each applicable mode instead of assigning the same deadline or QR treatment to every interruption.

## Work a sample order from approval through payment

In the fictional case KSEF-064, a Polish seller approves an order from a domestic wholesale buyer. One loose diamond is priced at PLN 9,200 per piece. Its weight stays in the stock details, but the commercial quantity on this sample line is one piece. The second line is a colored gemstone parcel: four stones with an approved billable weight of 3.20 ct at PLN 1,250 per carat. That line comes to PLN 4,000. Together the trade lines total PLN 13,200 before any separately approved tax treatment or other adjustments. These values illustrate unit handling, not prices, tax rates, or a determination of KSeF scope.

Sales passes the approved order, with its precise revision, to finance. The draft mistakenly uses a previously associated buyer NIP. The finance reviewer detects the mismatch with the approved legal buyer, holds the draft, and corrects the master or draft under the relevant procedure before release. The reviewer checks the adjusted identity against the correct record rather than copying a number from an unverified note. Meanwhile inventory keeps the diamond and the parcel allocated against the approved order. It does not edit the tax identity or treat an invoice submission as a shipment.

After submission, the issuer’s browser session loses the response. The next shift could make a new draft and click send, but that could duplicate the first transaction. Instead the named issuer retrieves the existing request and checks its status, using the official acknowledgment once found. Finance links that confirmation to the single approved invoice version. The dispatch record is closed when the actual handover is recorded, and accounts receivable closes only after the payment is matched. The test passes if each role can show the evidence for its event without any second invoice or unexplained quantity change.

## Test the unglamorous cases before connecting live traffic

Start with a small test matrix rather than one ideal demo. Include the two-unit sale, a blocked buyer identity, an incoming purchase invoice that does not match the internal receipt, an invoice that gets a definite validation rejection, and a submitted invoice whose response is temporarily unavailable. Add a correction after acceptance and a payment that only partially settles the invoice. Use representative synthetic data in the appropriate test environment; credentials and real client tax numbers should not appear in example files. The useful result is a trace that a second person can independently follow.

For incoming invoices, practice finding the supplier and linking the invoice to procurement and goods receipt. Compare quantities, currency, and pricing basis to the correct order before booking an exception as settled. A purchasing discrepancy goes to the purchase owner; a suspected duplicate needs its own check, not a second receipt. When a wrong unit or price is found on an accepted outgoing invoice, record the mismatch, consult finance on a valid correction, and link the correction back to the original. Do not delete the audit trail or backdate a replacement informally.

The rollout checklist should identify who can authorize and submit, who monitors incoming invoices, what the issuer does if their access expires, and who will review a deferred case at the next shift. Apply only the rights needed to the people who actually perform the work. Show that a new person can start from a queue entry and recover the order revision, invoice identity, available response, and open action. Keep a dated signoff for each workflow and check the Ministry’s [current KSeF FAQ](https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/) whenever transition guidance or your use case changes. This is an operational guide, not a substitute for professional tax advice.

## What to check in a CaratLogic demo

The [CaratLogic KSeF integration](/integrations/ksef) describes preparing and issuing structured invoices through KSeF and receiving and managing incoming invoices in CaratLogic. That is the product scope documented publicly. Your team still decides who is in scope and approves the commercial and tax data. Bring the anonymized KSEF-064 pattern to a [CaratLogic demo](/contact-us?tab=demo) and ask the team to show exactly where your staff would find submission outcomes, how credentials and authorized roles fit the setup, and which manual steps or separate accounting integrations remain. Check support for the specific modes, correction handling, and reconciliation your team needs instead of assuming they all behave alike.

Before signing off, repeat one unknown-response case with a different person at the keyboard. If they can locate the original without making a duplicate, identify whether it is accepted, and tell whether money is still outstanding without consulting the dispatch status, the process is doing useful work.

## Frequently asked questions

### What is KSeF in Poland?

KSeF is the national system for issuing, transmitting, receiving, accessing, and storing structured invoices in Poland. For an invoice exchanged through it, the system’s unique assigned number is distinct from the seller’s own invoice number and the order reference used by the warehouse.

### Are all gemstone wholesalers with Polish customers in scope?

No. The need to issue through KSeF depends on factors such as the taxpayer’s status, involvement of a Polish establishment, the buyer, and the transaction. Check the official scope and obtain case-specific advice before applying the domestic worked example to cross-border business or consumer sales.

### What changed in the 2026 rollout?

The February and April 2026 phases apply to different groups of issuers, and some qualifying taxpayers have a temporary monthly-limit provision through the end of the year. Receiving obligations are addressed separately by the Ministry. Verify the rule for your actual sales rather than basing the workflow on a general impression of turnover.

### Can I send a PDF instead of FA(3)?

A PDF view is not itself an FA(3) structured invoice. Check the applicable process for external sharing and use the official FA(3) materials when implementing the required structured invoice exchange. Do not treat a PDF attached to an email as evidence that KSeF accepted the document.

### What should I do if the buyer NIP does not match?

Stop that draft before transmission. Compare the legal buyer on the approved commercial order with the verified finance record. Have the person who owns the customer master review the discrepancy, document the result and approve the final identity before the issuer releases the draft.

### Should carats or pieces be the invoice quantity?

Use the approved selling unit for that line. A loose diamond sold per piece and a parcel sold per carat can have different commercial quantities on the same order. Keep physical stone count and weight in the traceable operational records, and check that the invoice quantity and unit price reproduce the deal.

### Is the seller invoice number the same as the KSeF number?

No. The seller uses its own invoice number, and KSeF assigns its own unique number. Maintain the connection between them and the underlying order so that an accounting query or correction can find the exact record without relying on a visual match.

### Should I submit again if I do not see a receipt?

Not automatically. Find the original request and its current status, using whatever reference is available, and look for the official acknowledgment. Escalate if uncertain. A lost interface response does not prove that KSeF failed to receive the invoice, and a blind resend creates unnecessary duplicate risk.

### Does an official acknowledgment mean the invoice is paid?

No. The acknowledgment is evidence about invoice exchange. The buyer’s remittance and the accounting reconciliation establish whether the balance is paid, and the goods handover establishes dispatch. Record those outcomes separately so one workflow cannot inadvertently close another.

### What does CaratLogic support for KSeF?

CaratLogic documents preparing and issuing structured e-invoices through KSeF and receiving incoming invoices into its workflow. Verify the detailed configuration, roles, response handling, and ledger requirements with the product team. Such an integration does not replace the seller’s responsibility for correct content and applicable procedures.
