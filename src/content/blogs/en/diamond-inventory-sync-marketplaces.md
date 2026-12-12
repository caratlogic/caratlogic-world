## Summary

Diamond inventory goes out of sync when a marketplace displays a different availability, price or identity from the one your business intended to publish. To find the issue, compare the master stock record, the change sent, the marketplace's response for that specific listing and what a buyer can still see or purchase. A successful file upload is not proof that one reserved diamond has stopped being offered. Start with the stone ID and the current revision, then work through each destination separately.

## The problem usually appears as one wrong listing

At 10:00, a trader reserves a natural diamond for a buyer. The warehouse view says the stone is no longer available. The salesperson refreshes the first marketplace and sees that the listing has been withdrawn. On a second marketplace, the same stone still appears as available. The upload dashboard shows that the file was sent, so the team assumes the second channel will catch up. A new enquiry arrives for the same diamond before anyone checks the row.

A diamond can spend a long time on the market and then receive two enquiries within minutes. For an individually tracked stone, another diamond with the same weight and grade is not an interchangeable unit of stock. A buyer may have chosen the first stone for its exact dimensions, grading report or video. Treat this incident as an inventory promise to investigate, not a search ranking problem.

A marketplace listing can be stale in either direction. A reserved diamond can be offered by mistake, or a genuinely available diamond can disappear from a channel. A listing may also have the wrong asking price, currency, report or terms. Availability comes first when it could lead to a conflicting commitment; then check the other fields against their agreed source. The steps are similar, but the owner and urgency can differ.

## Compare four records at the same point in time

**The master stock record** states which stone you mean and whether you intend it to be offered now. Record the reason: reserved for a buyer, on memo, sold, quarantined, or available under the conditions you permit. An item can be physically in the safe and already reserved. Equally, one in another location might be offerable under your agreement, subject to verified access and lead time. Make the rule explicit rather than using a location code as an availability decision.

**The outbound record** shows the ID, intended operation or field value, destination, revision and timestamp. Keep enough of the exported row or request to see whether the system sent an actual withdrawal, simply omitted the item, or marked it with a status that has a different meaning in that channel. Distinguish the time the inventory changed from the time the export was generated and the time the destination received it. Those times need not match.

**The marketplace result** says what that destination processed. A connector, browser or file-transfer receipt may tell you that the request arrived. The import history or row response may show that a particular listing was accepted, rejected or skipped. If the destination does not give a row response, mark it unconfirmed, not accepted by inference. A completed batch can contain exceptions, and an acknowledgement of one operation is not proof that all of its intended fields changed as expected.

**The marketplace readback** shows the resulting business state. Check the destination's listing management view and, where allowed, the buyer-facing offer or search view. Save the ID and observation time. Some channels show an unavailable listing without letting it be purchased; others remove it from search. Test the expected outcome for that channel. A missing search result alone is not proof of a correct withdrawal: filters, permissions and delayed index updates can all hide an otherwise active listing.

## Worked example: D-027 and two different outcomes

This is a fictional operations test, not a promise about any marketplace's processing time. An individually tracked natural diamond, D-027, has internal revision 41 marked available. At 10:00, sales accepts a reservation and revision 42 marks the stone not sellable. The firm sends its approved availability change to Channels A and B. Channel A accepts it; a readback confirms the stone cannot be offered there. Channel B rejects that row because the linked marketplace SKU does not match. Channel B still displays revision 41 as available.

| **Record** | **Expected or observed** | **Evidence needed** |
|---|---|---|
| Master D-027 | Revision 42, reserved and not sellable | Reservation ID, recorded time and owner |
| Channel A | Revision 42 change accepted; no active offer | Channel response and timed readback |
| Channel B | Change rejected; earlier available state still visible | Rejected row, mapping and timed buyer-view check |
| Resolution | Correct B mapping and verify withdrawal | Latest intended change, acceptance and confirmed result |

Do not clear the reservation to make the records agree. Do not tell sales that the listing is withdrawn based on transmission alone. Route the issue to the person permitted to contain or suspend the active offer. Record what they did and check whether it took effect. If channel access is unavailable, flag who owns that dependency and keep the incident open. Work out whether the mismatch came from a changed seller SKU, the wrong account, a duplicate listing or a previous remapping before editing any links.

Then rebuild or replay only the current intended state through the approved mechanism. An old retry of revision 41 is not a harmless backup. It describes a diamond you no longer want to offer and could restore the very listing you are trying to withdraw. If the channel does not store your revision, keep it with your own operation log and confirm the observed result after processing. Close the exception only when Channel B no longer presents an active offer for the intended diamond.

## Where the mismatch comes from

### Identity is lost between the catalogue and the channel

Your business may use a packet number, an internal record ID and a grading report number for the same stone. Each channel can add its own listing identifier. Keep a mapping of internal ID to selling account and channel listing ID. Preserve leading zeros and use consistent text types for code fields. Look for whitespace, numeric conversion, a duplicate listing and changes after a regrade. A report number is valuable evidence; it does not replace the mapping of an inventory record to a live listing.

### Status names don't mean the same thing everywhere

Decide how each internal status maps to a supported channel outcome. Does your team mean temporarily withdraw, leave visible with enquiries disabled, or remove altogether? Check what the channel supports rather than assuming that a value labelled “hold” means “not offered” everywhere. Test the reverse mapping too. An external enquiry does not automatically have authority to release an internal reservation, and an inbound display status should never rewrite unrelated stock facts without a deliberate rule.

An item can be ineligible for a channel even when it is available in your own catalogue. For example, [Rapaport Trade's diamond upload guide](https://help.rapaport.com/en/articles/2982445-guide-to-uploading-diamonds-to-rapaport-trade-formerly-rapnet) sets the listing rules for its diamond lane, including the restriction to natural diamonds. Keep eligibility and availability separate. Check the relevant account, feed and channel rules before sending a record. Avoid treating a deliberate exclusion as a sync incident.

### The upload mode and file scope don't match

[Rapaport Trade's diamond upload instructions](https://help.rapaport.com/en/articles/2982447-how-to-upload-diamonds-to-rapaport-trade-formerly-rapnet-single-multiple-and-ftp-uploads) distinguish **Replace All**, which removes lots absent from the file, from **Add and Update**, which adds or updates the supplied lots. That is an example of channel-specific behaviour. Do not assume omission in an incremental upload withdraws something already listed. Conversely, do not use a file limited to one supplier or category as an entire account replacement: valid offers may disappear. Confirm scope, review row counts, obtain the requisite internal approval and keep a reconciliation plan before any full export replaces active stock.

### Data arrives late, partially or out of order

One process may update the master immediately while another consumes a scheduled snapshot. A manual edit can bypass the expected process entirely. A request can also be accepted for processing but later rejected at row level. Track approved freshness thresholds for each channel and distinguish “pending” from “failed”. Compare timestamps in a common time zone when you investigate, and prefer the source's revision or another reliable ordering rule when it exists. When authority or event order is unclear, flag a conflict for review instead of letting the latest message in the inbox win.

### A valid stock change gets combined with an invalid field

A diamond can be correctly reserved in your system while the destination refuses the affected row because a required field is invalid. Price and currency are common fields to test, alongside identifiers, units and channel-specific enumerations. Compare the rejected row to a known good example without including credentials or private buyer details. Fix the actual validation issue. Do not temporarily relist a reserved stone just so a price update goes through.

## Copyable marketplace reconciliation sheet

Make one row per internal stone ID, destination and selling account. In your working version, give identifiers and times separate columns so you can filter quickly. Store the export and channel confirmation in an access-controlled place, and link the incident to the person who can resolve it.

| **Record and destination** | **Intended change** | **Channel evidence** | **Action and owner** |
|---|---|---|---|
| Internal ID, channel, account, listing ID | Revision and time; intended availability/price | Sent time; result or error; observed buyer state and time | Severity, cause, next step, owner, review time |
| D-027 / A | 42; not sellable | Accepted; not offered on readback | Verified by listings coordinator |
| D-027 / B | 42; not sellable | Rejected; old offer still active | Listings coordinator confirms containment, fixes mapping and verifies current state |

Compare reports by identity, not only by totals. A count of 800 in each system can hide a missing diamond and a duplicate. Group exceptions into stale active offers, missing eligible stock, wrong attributes and unknown processing outcomes. Give each group a named role. Start with individual high-risk stones, then inspect the batch for the same mapping defect. Record what is objectively known, not what you expect the next sync to fix.

## Who is allowed to change each field?

Put the agreed field authority in writing. A listings coordinator may manage the external listing ID and a buyer-facing description; the inventory team controls the saleable state; finance or an authorised pricing role may own prices and currencies. If a destination sends a price or status back, identify whether it is an observation or an instruction accepted by your business. Keep seller aliases, time zones and account mappings visible in the handover. That way, a new employee knows which evidence to trust without relying on whoever ran the last export.

## Test the workflow before relying on the feed

Set up a dry run with a small, clearly labelled dataset. Include a normal price adjustment, a refused update, a duplicate mapping, an active listing that must be withdrawn and two buyers trying to hold the same stone. If a channel has no safe test environment, simulate the incoming responses offline and review a read-only snapshot of the real account. Do not place fake inventory or orders on a live marketplace.

Have one tester reserve a stock ID and a second tester attempt to reserve it through another route. Define success in advance. For teams that cannot block all external activity instantly, agree how an enquiry is checked against the current record before staff confirm the stone. Measure how long an incorrect offer remains possible in the dry run rather than using an unverified promise of real-time synchronization. Confirm who can pause an offer if a destination is delayed.

Then test two file scopes: a limited update containing only changed stones, and a complete, approved snapshot for a scenario that calls for replacement. Copy the scenario's expected results into the worksheet, including valid rows that must remain visible and the reserved item that must not be available. Check what your process would do if yesterday's file arrived after today's. Identify the authority that can tell you which operation may be retried and when.

[Carat Logic Diamond Inventory](/features/diamond-inventory) describes tracking availability, managing diamond records and mapping CSV columns. The [Carat Logic homepage](/) also describes marketplace connections for sending stock and bringing updates back. In a [Carat Logic demo](/contact-us?tab=demo), ask to see which fields travel in each direction for your exact connection, how issues surface, and what confirms the offer changed. Bring a redacted example. The existence of a connection is not proof of instant delisting, universal two-way behaviour or a connector guarantee.

## Frequently asked questions

### Why does a reserved diamond still show as available?

The destination may not have received, accepted or applied the change. Compare the intended update against the mapped listing ID and the buyer-visible state.

### Is a successful file upload proof that all listings are correct?

No. Check the file or request result, any per-row outcomes and the current state of high-risk offers. File receipt and business effect are different checks.

### Can I use the grading report number as the only sync key?

Not by default. Keep a stable internal stock ID and map it to the destination's account and listing ID. Use the grading report for verification and review.

### What is the difference between eligibility and availability?

Eligibility is whether a record may appear on a channel under its rules. Availability is whether you can offer the stone at that time. The listing should satisfy both.

### Will leaving a stone out of a CSV always withdraw it?

No. An incremental update may leave absent rows untouched. Read the channel's rules and confirm the upload mode and scope before making changes.

### How do I prevent old data from making a stone available again?

Identify the current intended revision before retrying. Reject or review outdated instructions and verify the buyer-facing result after the change.

### Can two-way syncing prevent every double sale?

Not on its own. Clarify which source can commit the stone, how reservations are checked, and what happens while a channel has not confirmed the change.

### Should I relist a stone as soon as a memo comes back?

Not until your team confirms the intended inventory ID, physical receipt and any other outstanding commitments or eligibility checks.

### How often should we reconcile marketplace listings?

Set checks based on the sales risk, channel behaviour and your ability to respond. Treat stale active offers for reserved or sold stones as more urgent than routine attribute drift.

### What should a resolved sync incident contain?

Record intended state, sent revision, channel outcome and confirmed public or account-level state, plus the correction and named owner. If you cannot verify the effect, say so and keep it open.
