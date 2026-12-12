## Summary

Reconcile an internal diamond transfer against each dispatched stone ID, not just against the courier delivery or the combined carat weight. Confirm which packets left the source vault, match what the destination physically received, and keep missing or unexpected lines separate until they are resolved. In the example below, Branch B receives a 0.90 ct packet that does not belong to the transfer. Accepting it as a substitute would make the carat total look right while leaving the expected diamond unaccounted for. A second scan of an already accepted receipt must also add zero. Until the last identity is verified, two lines can be complete while the transfer remains open.

## A delivered shipment is not a reconciled transfer

At 10:00 the courier marks a package delivered. The branch can confirm it took the parcel. The source vault wants to close the transfer and sales wants to know whether the diamonds can be offered. The person at receiving still has to match the contents, and that is where the records can diverge. A transport confirmation establishes a handover at shipment level; it does not establish that every item on the manifest is present and correctly identified. If a shipment contains several stones, the system needs a receipt for the lines the branch can verify, not a blanket confirmation based on a tracking number.

This guide covers moves between locations of the same company, where ownership does not change. If the parties are different legal entities, or an owner or partner has entrusted its goods to the company, deal with the separate commercial and custody obligations before applying this internal workflow. Here the company still owns three diamonds while they are on the road. They should not still appear in the source vault after dispatch, and the destination should not present them as physically on hand before receipt. In-transit stock is the bridge rather than a second copy of the inventory.

A transfer report answers a narrower question than a physical count. A physical count asks what is at a location at a cut-off. Transfer reconciliation asks which of the lines that actually left the origin have reached the destination and which still lack closing evidence. Neither should be used to silently correct the other. If the same diamond is listed as on hand at two sites, find the last verified event and investigate the posting history before adjusting either location.

## Use evidence for each step rather than one status for everything

Create a transfer ID and a line for each individual diamond, with its stable stock ID, expected destination and recorded carat weight. Where the company moves a sealed parcel as a unit, use a parcel reference and the unit of measure it actually controls, and do not mix pieces and carats on that line. Keep the source location, destination, packet identifiers and any supporting grading report references. If a physical package will carry more than one stone, record the relationship between the shipment package and the underlying item lines. A courier label identifies the package; it is not each stone’s identifier.

The dispatch confirmation belongs to the origin team. Record what actually changed hands, who handed it over, when the handover happened and which document or scan supports it. Picking the goods or printing a label is not dispatch. If a line was planned but never sent, leave it in the planned queue or amend that plan. It does not belong in the calculation of outstanding dispatched stock.

The destination records what it can independently match. It may acknowledge possession of a carrier package before accepting its contents. It may accept a matched diamond into receiving but withhold it from sale until an inspection or put-away step is complete. Make those states visible instead of telling every team that the stone has “arrived.” Staff who act on the location should know whether it refers to an expected destination, the latest confirmed custody event, or an accepted storage location.

| **Evidence** | **Capture at the time** | **Do not infer** |
|---|---|---|
| Planned transfer | Line IDs, expected weight, facilities, authorization | Goods have left the origin |
| Dispatch | Actual dispatched IDs, handover time, manifest or carrier reference | All contents have reached Branch B |
| Accepted receipt | Matched item ID, destination, receiver, receipt event and checks | Every shipped line has been accepted |
| Exception | Observed packet or missing line, last verified event, owner and next review | A mismatch can be cleared by substituting another stone |

[GS1’s EPCIS guidance](https://ref.gs1.org/guidelines/epcis-cbv/2.0.0/) provides a useful way to think about the event: what was involved, when and where it happened, and how it fits the business process. The value for a dealer is practical. Compare the time of the physical handoff with the posting time. A phone can be offline when a scan is recorded; the device can later upload it at the same time as events that happened after it. Keep both times so operators know what the system understood at a particular cut-off and what actually occurred in sequence.

## Worked example: reconcile transfer T-017 without accepting a wrong diamond

In this fictional example, Vault A sends three company-owned diamonds to Branch B. All times below are UTC. D-171 is 1.20 ct, D-172 is 0.90 ct and D-173 is 0.90 ct. The expected count is three pieces and the expected weight is 3.00 ct. D-172 and D-173 have identical recorded weights, so carats cannot tell the receiver which stone has arrived.

| **Time and evidence** | **Accepted against T-017** | **Unresolved on T-017** | **Separate action** |
|---|---|---|---|
| 09:00: Vault A confirms dispatch of D-171, D-172 and D-173 | 0 pieces / 0.00 ct | 3 pieces / 3.00 ct | Remove from origin custody; track as dispatched, not on hand at Branch B |
| 10:00: Shipment delivered; D-171 matches | 1 piece / 1.20 ct | 2 pieces / 1.80 ct | Record unexpected packet X-174, marked 0.90 ct, on hold outside T-017 |
| 10:20: D-173 matches; D-171 receipt is replayed by the device | 2 pieces / 2.10 ct | 1 piece / 0.90 ct | Retain replay evidence with no second posting; follow up on D-172 |
| 11:30: Branch B verifies D-172’s later receipt | 3 pieces / 3.00 ct | 0 pieces / 0.00 ct | Link X-174 to its own movement using separate evidence; close T-017 |

At 09:00, the origin team has verified the three dispatched packets. All three are deducted from Vault A’s custody count. Nothing is added to Branch B’s accepted count yet. The total owned stock represented by these three stones is unchanged. If there are separate planned lines that stayed in Vault A, do not include them in this dispatch balance.

At 10:00, match D-171 against its stock ID and record the receipt. X-174 is also physically present, but it is not expected on this transfer. Enter that observation and isolate the packet from available stock under the branch’s exception process. Its label lists 0.90 ct, but that does not make it D-172 or D-173. An unknown packet may belong to another transfer, another supplier or a packing error. The workflow should make all those possibilities visible without assigning ownership prematurely.

At 10:20, D-173 is independently matched and accepted. When the device reconnects it replays the earlier D-171 receipt. Retain enough information to show what the device tried to post, but match the replay to the original receipt so the accepted total remains two pieces and 2.10 ct. D-172 still needs follow-up. An “in transit” status may describe the unresolved transfer position, but staff should avoid saying they know where D-172 physically is once the shipment has arrived without it. Show its last verified custody evidence and who is responsible for the next check.

At 11:30, separate evidence identifies the intended movement for X-174. Branch B also independently verifies the later arrival of D-172 and posts that receipt against its own line. T-017 now has three accepted lines and no open balance. If D-172 had not arrived, keep the case in an assigned exception workflow. Any authorized discrepancy disposition would need its own evidence. It is not a receipt and must not be entered as one just to give the transfer a closed status.

## Reconcile the arithmetic after verifying the identities

For this transfer with no returns, the number of accepted lines plus the number still unresolved equals the dispatched count. The same should hold for the recorded carat weight. At 10:20, two accepted plus one unresolved equals three; 2.10 ct plus 0.90 ct equals 3.00 ct. This is a cross-check, not an identification method. If you put X-174 in place of D-172, both sides of the equation can agree and the transfer can still be wrong. Check the actual set of IDs before treating any total as proof.

When reconciliation is manual, keep dispatch, accepted receipts and exceptions in separate views linked by transfer and item identifiers. Flag any receipt line not found among the dispatched IDs. Flag dispatched lines with no accepted receipt. Count each accepted event once. Keep a separate record of the physical receiving exceptions, or the receiver will have a packet in hand that cannot be explained by the report. This small design also prevents the source office from receiving an exception summary with no way to find the original records.

A good duplicate check compares the receipt’s stable event reference and the business record it was meant to update. A timestamp alone is inadequate: different items can be checked at the same second, and one event can be submitted at different times. A repeated ID also does not automatically mean “discard”; it can signal a genuine inconsistency between devices or a request to reverse and reissue a receipt. Keep the original entry, the review outcome and any linked correction, and verify that only one receipt counts for one accepted diamond on that transfer.

[Microsoft’s Business Central transfer documentation](https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-transfer-between-locations) describes distinct posting approaches, including separate shipping and receiving with an in-transit location. [Oracle’s purchasing guidance](https://docs.oracle.com/cd/E26401_01/doc.122/e48931/T446883T443952.htm) describes recording quantities for individual items on partial receipts. These are examples of operational models, not a statement that every inventory system or transfer configuration behaves the same way. Test the treatment of partial receipts and exceptions with your own roles and workflow.

## Make the receiving exception someone’s job

The unresolved line needs a person, a next action and a review deadline. One person at Branch B can check the receiving area and compare packet identifiers. The origin can confirm who handed over the last group of parcels and whether more than one shipment was planned. If the issue reaches a manager or stock controller, make it easy to retrieve the dispatch, arrival and inspection evidence without requesting screenshots from everyone who was present.

For repeated problems, group exceptions by cause instead of treating missing, wrong and late items as one category. A predictable delay between physical arrival and posting suggests a workflow or connectivity issue. Several unrelated wrong packets might point to packing segregation or label changes. A verified loss is a different problem and needs the organization’s approved response. Avoid making a stock adjustment that removes the evidence you need to learn which case you have.

For the first week, run a short shift-end review. Sort open dispatched lines by age and destination, check any arrivals still awaiting identity verification and make sure that sales availability agrees with the company’s receiving rules. Review a sample of closed transfers against their document history. The quickest test of a report is to pick one line and ask an employee who did not prepare it to explain the last confirmed handover in under a minute.

## What to test in Carat Logic before you rely on it

The [Carat Logic Diamond Inventory overview](/features/diamond-inventory) describes assigning diamonds to a warehouse or branch, recording specific locations such as a safe or box, and documenting transfers with dispatch and receipt confirmations. Those are the documented starting points. Use [a Carat Logic demo](/contact-us?tab=demo) to test the additional controls you need rather than assume how they work in your setup.

Bring the T-017 fixture. Ask your team to dispatch all three stones, receive only D-171, isolate X-174, and receive D-173 while replaying the first receipt. Confirm whether the system shows exactly two accepted items and an open line of 0.90 ct; check who can approve a correction and what the original operator can still see. Finally, receive D-172 and verify that every accepted line has its own evidence. Check whether point-in-time reports and sales views reflect the stages you use. If any step is manual or unavailable, decide who will own that control before the first live transfer goes out.

## Frequently asked questions

### What is a reconciled diamond transfer?

It is a movement for which the company has matched the dispatched diamond IDs to independently verified destination receipts or documented any other approved disposition. Matching the total carats alone is not enough. The history should explain what happened to each dispatched line.

### When should the source vault remove the stone from its on-hand count?

When the actual handover or dispatch is confirmed under the company’s procedure. Do not remove it merely because the transfer was planned. For a same-owner move, the company’s total owned inventory is not reduced by the relocation itself.

### Does proof of delivery close the transfer?

No. It confirms a shipment-level handover, not the identities or condition of the diamonds inside. Use line-level evidence to record which diamonds the receiving team actually accepted.

### Can the branch accept part of a transfer?

It can record a partial acceptance if the workflow permits it. Record the specific stones that passed the checks and keep the rest outstanding. Test this behaviour with your actual system configuration.

### What if the branch receives a different stone with the same weight?

Do not post it against an expected line. Record the unexpected packet, separate it from saleable stock and identify its proper movement or disposition through documentary and physical evidence.

### How do we prevent a receipt scan from counting twice?

Use a stable event reference and compare it with receipts already applied to the transfer line. Hold ambiguous events for review. Keep the raw scan when needed for investigation, but do not let a repeated submission add available stock.

### When is a received diamond available for sale?

Follow the company’s policy. Receipt may establish custody, while inspection, put-away or an existing reservation determines when the diamond can be offered. Distinguish those states in the sales view.

### How should we handle a stone whose physical location is uncertain?

Record the last known verified custody event, flag the case, and assign a responsible person to investigate. Do not guess a location or post a fictitious receipt to clear the queue.

### What if the receiver posted to the wrong branch?

Use the approved correction process and link it to the original event. Record the reason, the person who authorized the correction, and both physical and posting times. Verify the affected balances after the correction.

### How often should a dealer review open internal transfers?

Set a review cadence based on the route, frequency and risk. At minimum, make review deadlines explicit and check unresolved items at handover or shift end so a late or wrong packet has a named owner before the next team takes over.
