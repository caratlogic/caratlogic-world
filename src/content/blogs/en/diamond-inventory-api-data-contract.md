## Summary

Exchange the data the receiving system needs to identify, describe, and correctly represent a diamond. Start with a stable stock ID, approved specifications, current availability, and a source revision or other agreed ordering marker. Include a report reference or offer price only where authorized and fit for the destination. Define what missing values, holds, and withdrawals mean. Before enabling updates, agree who owns each field, how duplicates and late records are handled, and how the two systems will reconcile differences.

## Begin with a job, not a dump of your inventory

The right contract starts with what the receiver is expected to do. A search catalog might need to identify an offerable stone, apply filters, and link back to approved evidence. A fulfillment system may need an authorized command to reserve a particular stock unit and a way to confirm that it succeeded. A finance system has different requirements again. Giving each destination its own data scope keeps irrelevant information from becoming a maintenance problem or a disclosure risk.

Start with read-only exchange where the receiver only needs to display or compare stock. Make a separate decision about writes. If an external workflow can request a hold, define who is entitled to make that request, which system verifies current availability, and what outcome proves a hold was accepted. Do not turn a listing refresh into a reservation action. If the inventory record still says only that an offer exists, the receiver should not present that offer as a confirmed stock commitment.

Document the contract with the receiving team before testing it. List the purpose, allowed data, field owner, units, codes, rules for blank values, and examples. [The OpenAPI Specification](https://spec.openapis.org/oas/) provides one way to describe an HTTP API contract in a structured format. Use the actual partner documentation as the source of truth. A useful shared test record is often more revealing than a hundred rows of data that all happen to be available and perfectly formatted.

## Decide which fields belong in the first exchange

A stable stock ID identifies the internal diamond record. If the receiving system assigns its own listing ID, keep the mapping rather than overwriting your stock key with the partner’s number. For stock coming from several authorized sources, preserve enough source context to distinguish two partners who happen to use the same string. Define whether a record represents an individual stone, a parcel, or a grouped offer. The ID must identify the sale or tracking unit the receiver expects.

For a loose diamond, useful descriptive data may include natural or lab-grown classification, carat with an explicit unit, shape, and approved color, clarity, cut, or measurement fields. Include additional specifications only when needed and reliably mapped. One side might use a different shape vocabulary or fill a cut grade field only for certain shapes. Normalize known values, keep unknown values distinct, and do not invent a grade just because the receiver requires a field. Decide whether to hold that row or ask for correction.

Keep the report issuer and report number separate. A report supports the stock record and does not replace its identifier. If the receiver needs a report URL or the asset itself, verify that it is appropriate for that receiver and that the report is matched to the item. Define whether the link points to the issuer, a permitted document view, or something else. A returned report number does not establish that a photographic asset or physical packet belongs to the same stone.

Use explicit price fields only if relevant and authorized. Name the meaning, include the currency, and distinguish whole-stone price from price per carat. Decide what happens if there is no offer price for that account. The answer is not to expose acquisition cost or substitute an offer approved for another partner. For a pricing discrepancy, preserve the source value and route it to an authorized reviewer, rather than allowing the integration to make a silent commercial decision.

| **Category** | **Examples** | **Contract question** |
|---|---|---|
| Identity | Stable stock ID, partner listing ID | What identifies the same stone over time? |
| Specifications | Diamond type, shape, carat and unit | Which values and missing states are allowed? |
| Evidence | Approved issuer and report reference | Who can use it, and what does it verify? |
| Availability | Available, held, withdrawn | How should the receiving system represent the change? |
| Control data | Source revision, update time | How do we order, trace, and reconcile updates? |

## Agree who owns each status and each value

A receiver may enrich product descriptions or format measurements, but the source inventory normally owns the stock state unless the organizations decide otherwise. Write down which side owns item identity, availability, price, and report references. If there is more than one update stream, specify how a conflict is resolved. Do not compare two numbers called “revision” unless they refer to the same item and source sequence. A partner's listing revision may not be comparable to an inventory revision.

Define how the receiver displays states such as available, held, on memo, sold, and withdrawn in the configurations it actually supports. Several states may map to unavailable; they do not all have the same meaning internally. In particular, a hold is not a sale and an internal stock record can still exist after its offer is withdrawn. The receiver needs a deliberate action to remove an offer, rather than a guess based on one field being omitted.

Store the source event time and the receiver’s receipt timestamp separately where useful. Use an unambiguous time format and agreed time basis, such as UTC. The source time helps explain when the inventory changed. The arrival time tells you when the receiver saw it. If the contract uses a source-owned monotonic revision to order updates for a given item, do not let a later arrival time override that sequence. Document alternative safeguards if the provider does not supply reliable revisions.

## Worked example: do not let an old update reopen a held stone

Fictional case API-058 uses loose natural round diamond D-058 weighing 1.23 ct. When authorized, a particular partner can receive an approved whole-stone offer of EUR 5,200. The same example works without any price for a destination that is not entitled to it. The external exchange excludes the supplier name, acquisition cost, and sensitive customer information.

| **Source revision** | **Source status** | **Expected treatment at receiver** |
|---|---|---|
| 17 | Available | Can be accepted when no newer revision has been accepted |
| 18 | Held | Accept and show the authorized held or unavailable state |
| 17 arrives late | Available | Skip as older; do not reopen the offer |
| 18 is repeated | Held | Recognize a repeat; do not create another listing or hold |

The inventory record is the source of truth in this fixture. A duplicate message is not a second business event, and a late message does not override a newer result. An accepted status update does not establish a sale. If a receiver must actually reserve stock, that action requires a distinct authorized workflow and confirmation from the designated system. Cross-check record mapping when an unexpected item ID arrives instead of guessing from the weight or a similar partner listing.

An implementation can log an accepted, skipped, or rejected result with the source reference and an appropriate reason. For example, a repeat of revision 18 can be recorded as a duplicate without changing stock. A missing unit may be rejected for correction. If a partner cannot represent “held,” define the safe fallback and verify what buyers see. Do not leave an item looking available while hoping the next refresh will resolve a known mapping error.

## Specify what a missing value means

The absence of a field, an explicit empty value, and a withdrawal are three different concepts. In a partial update, a missing price may mean leave the previous authorized value unchanged. In a full replacement, the rules might require price or explicitly clear it. A missing item in one page of a list does not necessarily mean it has left the inventory. Decide when a record is withdrawn or an offer is delisted and how that change is acknowledged.

Use examples to expose ambiguities before adoption. A missing report issuer is not proof the stone has no report; an unfamiliar certificate code is not evidence of invalidity. An empty number is not a zero-dollar offer. A partner may reject incomplete attributes that another system accepts as unknown. Define how incomplete records are held, corrected, and reconsidered rather than quietly replacing the unknown with a value that changes the commercial meaning.

Put the same care into scope changes. A field or export may be valid for one region or contracted partner and not for another. Keep the contract version and destination alongside the mapping rules. When fields are added, explicitly decide whether they belong in the already approved exchange. A new internal column should not automatically become a new item of external data merely because it was added to the inventory screen.

## Handle retries and reconcile the records that matter

A retry is an attempt to deliver or retrieve information again, not permission to repeat a business action. [HTTP Semantics, RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) distinguishes methods by whether repeating them has the same intended effect. It does not promise that application-level events are delivered exactly once or that every integration has the same safeguards. Agree how your provider identifies repeated submissions and how the client verifies ambiguous outcomes before resending a write that could change stock.

Reconciliation catches failures a success response alone cannot explain. Agree a time and scope for comparing the source's intended active items with the receiver's actual active items. Include rejected changes, withdrawn records that remain visible, stale reservations, and listing IDs that no longer map to active stock. Compare a full agreed scope, not a single page from a much larger export. Save useful evidence about mismatches without collecting confidential fields in logs merely because they were available.

Give someone authority to resolve operational exceptions. The inventory and integration teams should know who can confirm an ambiguous reservation, correct an item mapping, suspend a destination's updates, and verify that a correction reached the buyer-facing view. Document how staff communicate during a delay if a stone is being considered by several parties. It is better to label a state pending verification than to treat an unanswered or unclear write as success.

## Test the contract with a small, deliberately varied set

Use synthetic or approved test data. Include a natural diamond, a lab-grown item, one with a missing optional field, and one with different approved pricing in two scopes. Include the late and repeated revisions from API-058. Test explicit withdrawal and the return to available when the source makes that change under its normal process. Confirm that the partner does not inherit an unrelated offer price and that withdrawn items no longer look available. Inspect both systems and the intended downstream view.

Write expected results before running the pilot. Decide what a failed field should look like to stock operators, what each safe rejection retains from the previous record, and what triggers staff review before a buyer can act. Simulate a connectivity interruption in a controlled test setup, then reconcile once delivery resumes. The point is to see whether identity and availability remain intelligible when the easy path fails, not to demonstrate against a production integration.

[Carat Logic’s Diamond Inventory](/features/diamond-inventory) describes diamond specifications, report information, custom fields, stock status, and export controls. Its [homepage](/) also describes marketplace connections and API key availability in its packages. Neither replaces the current specification for a connector or establishes which fields, event ordering, permissions, or endpoints are available to your account. For a [Carat Logic demo](/contact-us?tab=demo), bring an anonymized mapping and ask to verify the documented interface, destination permissions, update behavior, and reconciliation process.

## Record the decisions your support team will need

Keep a short field dictionary close to the reconciliation procedure. Record the source name, destination name, business meaning, permitted values, and what happens if a conversion fails. State who owns corrections. One column called “status” might come from a purchasing screen while another comes from the sale availability view. A person reviewing an exception should not have to inspect the code to learn which interpretation this destination receives.

Illustrate how to withdraw a listing without erasing the source item. Staff should be able to confirm that the receiving offer stopped showing as available and that the history remains linked to the inventory record. Document the version of the contract used in the pilot, so that a future mapping change does not make old outcomes impossible to explain.

## Frequently asked questions

### What is the minimum useful diamond inventory exchange?

Stable stock identity, the approved descriptive fields needed by the destination, current availability, and a way to reconcile changes. Add price and report data only when appropriate.

### Should the report number act as the stock ID?

No. Store report issuer and number as evidence references. Keep the inventory ID stable, and map any separate destination listing ID to it.

### Should I include acquisition costs in an API feed?

Not in a buyer or marketplace feed by default. Internal finance uses should be considered separately and given only the authorized scope.

### What happens when revision 17 arrives after revision 18?

Under the fictional source revision contract, preserve the accepted newer held state and record the late revision as skipped. Verify the equivalent behavior in your actual integration.

### Will a duplicate update create another reservation?

It should not under the agreed design. Keep listing updates distinct from reservation actions and test duplicate behavior under the contract rather than assuming it.

### What is the difference between missing, null, and withdrawn?

They can express a field not supplied, a field explicitly cleared or unknown, and an offer no longer active. Define these meanings for each operation.

### Does a feed need both source time and receipt time?

Both can help explain delayed delivery. The source revision or ordering rule, not arrival time alone, should govern how a receiver resolves late updates.

### Is a returned success response enough to verify a listing?

No. Check the active receiving record and the downstream view. A processed request can still produce an unintended mapping or a stale public offer.

### Should the receiving system be allowed to place holds?

Only if the workflow requires it and the authority, request, and confirmation are explicitly defined. Display-only integrations do not need this write access.

### How should we start a new integration?

Agree a short field contract, verify official partner documentation, and test a small approved data set with duplicates, late data, and withdrawals before extending scope.
