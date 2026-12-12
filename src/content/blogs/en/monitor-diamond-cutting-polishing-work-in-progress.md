## Summary

Track one current row per active child or packet, with the parent lot retained for history. Record the latest evidenced custodian separately from the manufacturing stage. On each row, distinguish dispatch, receipt, stage start, QC and stock release. A contractor can acknowledge a handoff late even if the return is still due in the future, and a polished stone can be back in the vault without being cleared for sale. At the daily review, sort by the next action that is late, identify the person who can resolve it and retain the evidence for the next shift.

## Start with the question the shift supervisor needs answered

A diamond lot leaves intake as one 6.00 ct parent. By Monday morning, four children are at different points in the route. A report that says “cutting” next to the parent can be accurate for one child and unhelpful for the other three. It does not tell the supervisor whether to check a carrier handoff, reserve a QC slot or ask inventory control about a completed release. In a split lot, the smallest record you can reliably identify and act on is usually the right unit for the daily work-in-progress review.

Define that unit before you count. A child row might represent one stone or an identifiable packet that has stayed together. It must have its own identity, current stage and location. Keep the parent as the link to intake and the approved split. Do not count it as an extra active piece alongside the children. When a branch finishes and leaves the agreed reporting scope, keep its history but stop ageing it as open work. This preserves both a reliable current count and a traceable route back to the original rough.

For reporting, decide whether accepted goods waiting for inventory posting are included in your broad open-production view. Either convention can work if the release boundary is explicit. Keep accepted-but-unposted separate from cutting and polishing, and never add it to available stock just because it passed QC. A shift report and a finance WIP balance may have different boundaries; label both instead of treating them as interchangeable.

## Record stage, physical custody and approval separately

**Stage** is the manufacturing operation or queue. Examples include awaiting cutting, in polishing, returned for inspection and awaiting grading. A stage can be current even when work has not started. If the record needs a physical location, store a separate value rather than inferring the location from a stage label.

**Custody** says who has the identified piece according to the latest reliable evidence. A dispatch record shows that one party released it. A carrier collection, contractor receipt and internal receiving check are different events. If no second party has confirmed receipt, keep the transfer pending and show the last evidenced custodian. Update the evidence and timestamp when the receiving party confirms the actual child ID.

**Approval** records whether the output passed the applicable checks and whether it was moved to active stock under the firm's policy. A physically returned child can fail quality control and remain in rework. A polished stone at an external laboratory is not physically in the home vault. Even an accepted piece can remain unavailable until the stock handoff is complete. Keep QC evidence and stock release evidence distinct so sales sees which output can actually be quoted.

Put the evidence in the record when a handoff occurs, while the team can still identify it. Useful fields include the actor, event time, location, intended destination, child ID, measured weight, unit and evidence reference. [GS1's overview of EPCIS](https://support.gs1.org/support/solutions/articles/43000755325-what-is-electronic-product-code-information-services-epcis-) describes an event-based approach to traceability. Your production worksheet can use the idea of recording what happened, when and where without implying that a specific product implements the standard.

## Worked example: WIP-032 at Monday 09:00

This fictional site uses Monday 09:00 local time for its operating snapshot. The parent WIP-032 recorded 6.00 ct at intake and was split under an approved instruction. The three operational states that describe unfinished processing, pending QC or transfer are kept separate from the accepted child awaiting stock posting. This report shows all four current child IDs; counting a narrower definition of WIP would use only the rows that meet it.

| **Child** | **Last evidenced weight** | **Current stage and custody** | **Next evidence** |
|---|---|---|---|
| C1 | 2.40 ct | With the cutting contractor; receipt acknowledged | Confirm documented start and next expected completion |
| C2 | 1.65 ct | Physically returned and waiting for internal QC | Record the check and release or rework decision |
| C3 | 0.80 ct | Accepted, with stock posting still pending | Inventory control confirms the approved posting |
| C4 | 0.40 ct | With a carrier in confirmed transit | Receiving party confirms child ID and receipt at arrival |

The latest recorded child weights add to 5.25 ct. The difference from intake is 0.75 ct. These measurements are at different stages. This is not a finished yield calculation, proof of waste or an instruction to write off the difference. Check any documented removals, reweighs, stage changes and missing evidence before attributing weight. Keep the input weight, current evidenced child weights and any reconciliation exception visible in separate fields.

For C2, imagine the quality reviewer examines the piece later and requests rework. Record the inspection and open a rework task with its own owner and next checkpoint. The receipt remains true. The work is still open. For C3, record the stock posting on the next snapshot if it happens after 09:00. Never leave the same 0.80 ct in both open production and released stock in a single count without an explicit reconciliation. Verify that the stock ID links to the correct child and accepted version.

The snapshot is a statement about what was evidenced by a chosen cut-off. A transfer registered later may change the next snapshot, but it should not silently recreate an earlier view. Keep corrections as dated events and identify where evidence was received late. Show both when the event happened and when the source record was updated if this matters for your handoffs. That distinction makes it possible to understand a late data entry without wrongly accusing a contractor of a delay.

## Use more than one clock

For an earlier part of C1's fictional timeline, the dispatch was Wednesday 08:00 UTC. Acknowledgment was promised by Wednesday 16:00 UTC. The contractor acknowledged receipt Thursday at 10:00 UTC. That is 26 elapsed hours from dispatch to acknowledgment and 18 hours later than promised. At Friday 12:00 UTC, the child has been away for 52 hours, with 26 hours since confirmed receipt. The promised return may still be in the future. Nothing in this example proves how long the stone was on the bench.

Use the quickest clock that answers the present question. **Handoff age** can run from dispatch until evidenced receipt. **Queue age** runs from entry into a defined queue until actual work starts or the item exits. **Processing duration** requires the start and stop of the processing you mean, with any interruptions treated according to a stated rule. **Away time** can run from dispatch until confirmed return. **Return lateness** is measured against the agreed return commitment, not against the date of dispatch alone. These are examples of metrics, not universal industry service levels.

The [Lean Enterprise Institute's explanation of cycle time](https://www.lean.org/lexicon-terms/cycle-time/) distinguishes processing time from the broader elapsed lead time. On a production report, state whether your durations are wall-clock hours or business hours. Use a named time zone or normalize the timestamps before subtracting. A missed acknowledgment can warrant follow-up with a carrier or recipient even though the contractor has time left on the order. Conversely, a confirmed receipt does not prove work has begun. Save the promised checkpoint and the actual one side by side.

## Build an exception board, not a second inventory

Give a production supervisor rows that answer immediate questions. Sort pending handoffs by their acknowledgment promise, queued stones by time in queue, and confirmed external work by the next milestone that has not happened. A finished child waiting for posting goes to inventory control, not back to the cutting contractor. Where a record lacks evidence, say “not evidenced” rather than turning a blank into zero or assuming the stage has started.

Use a live group count to see how many active child IDs need attention and the corresponding last verified carats to see material size. The two views are not interchangeable. Ten small packets waiting for inspection may demand time, while one large packet with an unconfirmed delivery may carry much more material risk. Show the reporting population and the date of the underlying weights. The accountable person may be different for a missing scan, an overdue inspection and a variance in a sealed transfer.

The worksheet is a review view of the operational records, not a second source of truth. Link its exceptions back to dispatch, receiving, workshop and release evidence. Use a named owner rather than a team label alone in your real workbook; the roles below are examples. Add a due time and a status for the action so the next shift can tell what was handled.

| **Record** | **Stage and custody** | **Clock and evidence** | **Next owner or action** |
|---|---|---|---|
| Parent and child ID | Stage, physical location, last confirmed holder, QC and release state | Dispatch, receipt, start, stop, agreed checkpoint, latest weight/time and source | Named owner, action, priority and next review |
| WIP-032/C1 | At cutting contractor, receipt known | Acknowledgment 18 h late; process start not evidenced | Production coordinator verifies start and milestone |
| WIP-032/C2 | Returned, pending QC | Internal receipt attached; no approved outcome | QC lead books review and records pass or rework |
| WIP-032/C3 | Accepted, not posted | Approval recorded; posting reference missing | Stock controller checks handoff and releases only when authorised |
| WIP-032/C4 | Confirmed carrier custody | Dispatch and collection evidenced; delivery unconfirmed | Logistics owner verifies destination handoff |

Choose when a missing acknowledgment becomes urgent using your actual policy, contract and value at risk. A deadline that passes without evidence does not tell you why it passed. Record which records were checked and which person has responsibility for obtaining the next confirmation. If your team receives a late response, record it rather than deleting the exception. This creates a useful history for deciding whether the same route is regularly slow at dispatch, receipt, processing or return.

## Run a short review with a fixed order

First, confirm the reporting cut-off, included locations and open child IDs. Reconcile transfers that appear in two locations or not at all. Confirm the current row reflects the latest supported event rather than the most recent spreadsheet edit. If you are using separate contractor and internal files, identify which evidence takes precedence for each status. For example, internal acceptance belongs to the quality reviewer even when the contractor uses a status called complete.

Second, work through overdue or unconfirmed handoffs. Ask whether the missing evidence concerns custody, timing, piece identification or weight. Those are distinct issues. Set the next action and review time for each. Then move to queues and rework. Decide which tasks to prioritise and why. Keep physically returned but technically open items visible to the next shift, especially if their release would affect a customer commitment.

Third, reconcile accepted children to inventory postings and close only branches that meet the agreed release test. Check whether notifications or downstream work should wait until the posting is recorded. A clean handoff should let another person reproduce the count, see the history and confirm the next owner without asking which file is current.

[Carat Logic Manufacturing](/features/manufacturing) documents active lots, pipeline carats, production stages, people and contractors, costs, quality checks and moving finished stones to inventory. In a [Carat Logic demo](/contact-us?tab=demo), bring a redacted split-lot example and ask to walk through pending receipt, rework and release. Confirm how your configuration represents children, records acknowledgments, measures age and controls stock availability. Do not assume the public overview proves every approval, split-lot rule or automatic alert described in this workflow.

## A short test for supervisors before changing the report

Ask a supervisor to reconstruct one closed child and one still active without relying on memory. For the closed child, identify the last active stage, who accepted it and the stock posting that ended its operational age. For the open child, identify the last reliable event and the person able to confirm the next one. If the supervisor needs an unlinked message thread to answer either question, add the missing reference to the production record.

Repeat the exercise with a child returned for rework. Check that its earlier inspection is still visible and that the rework does not start another row in the same current count. Agree where the new commitment is recorded and who can change it. Then check the next shift's view to make sure a completed receipt did not hide the still-open work.

## Frequently asked questions

### Should I count a parent lot along with its active children?

No, not in the same operational count. Keep the parent for lineage and count each active child or packet once at the chosen reporting level.

### Does a dispatch entry confirm that the contractor has the stone?

No. It confirms the dispatch event. Record carrier possession and the recipient's acknowledgment separately when that evidence is available.

### Does a late acknowledgment mean the return is also late?

Not necessarily. Check the agreed acknowledgment and return commitments separately. A handoff may need attention while the return date is still ahead.

### Is the time away the same as processing time?

No. Away time can include transit, waiting and work. Determine process duration using actual start and stop evidence.

### Can I count a physically returned diamond as finished?

Not automatically. A returned item may still need QC, grading or rework. Match the firm's documented release conditions.

### What if a child passes QC but stock posting is pending?

Keep it in a separate state. Do not offer it as released stock before the required posting and authorisation.

### Does the case's 0.75 ct difference establish process loss?

No. It compares original rough with latest recorded child weights. Reconcile units, stage events and records before assigning the difference.

### Should I show item counts or carats?

Show both when they help, label each and define which children are included. A child can represent a stone or an identifiable packet.

### What should I do when a contractor cannot confirm a checkpoint?

Capture the missing evidence and last confirmed event, assign an action and time for review, and follow the relevant escalation process.

### When should I stop measuring open age?

When the branch meets the defined close or release boundary. Preserve the closed history without including it in the current open count.
