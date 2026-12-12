## Summary

To reconcile IDEX listings, compare the latest approved internal inventory record with the correct seller listing and verify what a buyer can actually see. Work from a known snapshot and match on documented identifiers before changing any fields. Track submission, acknowledgement, buyer visibility and commercial events separately. An acknowledgement for an older export cannot authorize a new listing after the diamond went out on memo. Keep mismatched records in an exception queue until someone can prove which update and which stone are involved.

## Start with the question your sales desk needs answered

A natural round has left the vault on memo, yet a marketplace update just arrived. Is the stone still being offered, or did the system only acknowledge an export sent before the handoff? Those questions belong in different columns. The warehouse has custody evidence; sales has a memo decision; and the marketplace has a listing whose state has to be observed. A status arriving late does not make it the newest business decision. Conversely, an internal state change alone does not prove the buyer-facing page changed.

The [IDEX Manage Listings documentation](https://api.idexonline.com/DiamondTradingNetwork/ManageListings) describes stock synchronization with the platform. Its [Diamond Trading Network documentation](https://api.idexonline.com/DiamondTradingNetwork) distinguishes stock management routes from other feeds and transaction services. This guide covers an authorized seller’s own diamond listings and the updates used to reconcile them. The [IDEX Onsite service](https://www.idexonline.com/OnsiteLP), which provides selected inventory for an authorized website workflow, should not be treated as a second copy of your own sellable stock. Confirm the route, credentials and supported operations through the provider; none of the sample fields below are a promised IDEX schema.

Reconciliation is complete when your team can say which stone is affected, what the current authorized status is, and whether the correct audience sees the right result. Where the third part is still unknown, record that uncertainty. It is preferable to make a timely, explicit escalation than to quietly add another export and hope it will sort out the first one.

## 1. Match the stone and the listing before comparing values

Start with a stable internal stock identifier for each individually tracked diamond. Pair it with the correct seller account or channel reference, and use the marketplace listing or stock reference where available. Store the association where your team can inspect it. A new selling channel should not force the warehouse to print a new ID, and a supplier’s listing should not be able to overwrite a different seller’s matching-looking item. If you cannot determine the active listing with confidence, leave that row unmatched and hand it to the person who can trace the original export.

A lab report reference is useful for verification, particularly when alerting an operator that one identifier points at the wrong stone. It is not a substitute for a listing key. Document the issuer, report reference, category and source record separately and compare them during exception handling. Records can be republished, have incomplete number fields or be listed under more than one approved channel scope. Matching by carat weight, cut and color alone invites false matches when you stock multiple similar goods.

Separate the attributes that identify the intended stone from values that are expected to change. Weight and verified grading facts are generally used to confirm the match; they should not be opportunistically rewritten by a commercial alert. Current asking price, publication eligibility and status can change when an authorized owner approves a correction. A record whose internal and external evidence diverges on identity should stop before any price or availability correction is made. Otherwise the team may fix the update and attach it to the wrong stone.

| **Evidence to compare** | **What it establishes** | **What it does not establish** |
|---|---|---|
| Stock ID and seller listing reference | Which internal record and channel entry belong together | Current availability by themselves |
| Latest approved sale or memo state | The authorized business decision for that stone | What a buyer can see |
| Channel response tied to a submission | How the channel responded to that attempt | That the submission is still current |
| Observed buyer view | What was visible in the tested audience and at the time checked | Physical custody, title or payment |

## 2. Keep a clock for each part of the workflow

Use an as-of time for your inventory extract. Keep the order of approved inventory decisions using the version, event time or other historical record your own system can reliably provide. Capture the time you attempted the marketplace change and retain a submission or job reference if the route supplies one. Finally, record when someone actually checked the buyer-visible listing. Put the relevant time zone beside the timestamps so an apparent delay is not just a clock difference between teams.

A receipt or acknowledgement is evidence about an attempt, not inherently about a newer state that happened while the attempt was in flight. A response received at 14:07 could refer to a file sent at 13:58, before someone changed the stone’s status at 14:05. If the reference allows you to match it to that old file, use it to update the history of the earlier attempt. Do not use it to rewrite the current eligible stock flag. Where references are unavailable, direct verification and manual review are safer than assuming the newest arrival is the newest state.

Distinguish pending, accepted and observed, using your own process labels where needed. Pending means your team has not yet confirmed an outcome; accepted means there is evidence of how a particular request was handled; observed means someone has checked the intended buyer view. Keep any platform terminology intact in the evidence log, and don't assume those three labels exist in the actual IDEX account. A technical retry is not approval for a new sale, memo change, price or destination.

## 3. Investigate discrepancies by consequence

Prioritize a diamond that appears available to buyers but is not internally eligible for sale. Also prioritize wrong natural or lab-grown labels, wrong-stone grading data and material price discrepancies. Even with no buyer complaint yet, these can change what a buyer is led to believe. Keep lower-priority metadata problems on the list, but triage them after the cases most likely to cause a conflicting commitment or a misleading offer.

When a stock status discrepancy appears, check the current internal record and validate it with the owner of the commercial event. A stone can be physically in the office but not free to sell, or absent because of a memo without being sold. Do not translate every temporary restriction into a permanent sale. Determine which action is authorized in that situation and whether the route supports modifying or withdrawing that listing. If no safe automated action is supported, the task becomes a manual correction, not an opportunity to experiment on live inventory.

Check the exact listing in the correct seller account with the appropriate view. Separate listings that should still exist but show different values from listings that should no longer appear as available. If you suspect a mismatch in the matching key, do not file a removal against the first result that looks close: compare exact identifiers, supporting records and recent changes first. If the update may affect other channels, assign parallel checks according to your own distribution permissions and ownership. This guide does not assume that one IDEX action changes every external channel.

If a failed submission requires a retry, ask why it failed. A file-level rejection and a single-row issue call for different checks. Preserve the prior request, correct only the documented cause, and regenerate the next instruction from the latest authorized record. Sending the old file unchanged risks reversing newer decisions elsewhere in the batch. Starting from the current state is also safer if you do not know which rows succeeded in the earlier attempt. If status cannot be safely resolved, check the supported procedure with the provider before trying again.

## A worked example: the acknowledgement arrives after the memo

IDX-062 is a fictional reconciliation exercise. At 13:58, operations submits a listing update that includes D-062, a 1.24 ct natural round. D-062 is still available at the time of that export. At 14:05 the trading desk records an approved memo that makes the stone ineligible for normal sale under its policy. At 14:07, the team receives an acknowledgement. In the example it references the 13:58 export, not the memo or any change generated from it.

The reviewer matches the acknowledgement to the original attempt and records it there. They preserve the current memo decision and compare the buyer-facing listing in the correct seller account. If it still appears as available, they route a correction based on the latest authorized state through their supported process, apply whatever sales-side hold is appropriate under store policy, and keep the issue open until they can verify the listing or escalate the remaining discrepancy. They do not interpret the late acknowledgement as permission to reopen the stone or tell the warehouse that it has sold.

A colleague notices another retry has been queued. Before it runs, operations examines whether that retry was generated from the old snapshot. If it was, they do not replay it as if it represented the new state. They use the current authorized decision and confirm that the seller listing is matched before issuing a permissible update. The timeline should be understandable the next day without asking the original operator what happened: export at 13:58; memo at 14:05; acknowledgement of the old export at 14:07; current buyer-view result as of the actual check.

## Make the reconciliation queue useful at handover

Start with a short list of fields that people will maintain: stock ID, seller account and listing reference, relevant source status, timestamps and version, observed status and time, owner, next action and verification evidence. For each issue, write down who may decide on the commercial exception and who checks the external result. This can be the same person in a small business. What matters is that the next colleague knows whether a decision is missing, an action is pending, or a supposedly complete action has not been verified.

Avoid a parallel spreadsheet that becomes a second inventory system. Store only the evidence necessary for following up and link to the authorized source record. A row can say that the current stone status was confirmed by the inventory owner without copying the counterparty’s confidential details. Do not copy purchase costs or protected terms when all the queue needs is the approved asking price and a verified listing reference. Restrict access to screenshots and logs where they include sensitive data.

Check at the frequency that fits your real trading traffic and the potential cost of stale listings. Include checks after high-impact decisions, not only at the next scheduled review. Before broad changes, test a small sample, a record that should stay unchanged and a record that should be removed or restricted. After the test, record what happened, adjust the procedure, and only then expand. A successful pilot should demonstrate that your team can manage a late or failed update, not just that it can send a clean listing once.

For ongoing review, count how many mismatches involved the wrong seller listing, how many remained unresolved when a shift changed, and how often an old update needed a manual intervention. The point is to fix repeatable causes, such as unclear priorities, a missing match key or an ambiguous source of authority. Resist a target that rewards closing issues before you can verify the buyer-facing outcome.

The [Carat Logic IDEX integration](/integrations/idex) describes sending stock for listing, receiving trading updates, and connecting the workflow with the team during setup. It does not specify that a particular status, cadence or writeback behavior works in every account. In a [Carat Logic demo](/contact-us?tab=demo), bring an approved inventory snapshot, a redacted listing reference and your late-event case. Ask the team to demonstrate the actions and evidence available in your configuration before relying on them operationally.

## Frequently asked questions

### What is IDEX inventory reconciliation?

It is the process of matching your internal diamond records with your seller listings and resolving differences in identity, asking price, eligibility or visibility. It also involves tracking what happened to submitted updates without mistaking a technical response for a commercial decision.

### Which identifier should I use to match a diamond?

Use your persistent stock ID and the correct seller and listing reference when available. Check the category and grading report as supporting evidence. Do not use carat weight, shape and color alone as a unique match.

### Is an accepted update the same as a visible listing?

No. An accepted action and a buyer-visible result are different checks. Verify the correct listing and audience where authorized, and record the time at which the external result was observed.

### What happens if an older acknowledgement arrives after a memo?

Record it against the attempt it references, without using it to override the current approved memo state. Check what buyers see, correct or escalate the listing based on the latest decision, and don't replay an old available-state update.

### When should I treat a stone out on memo as sold?

Do not mark it sold just because it is out on memo or a related message arrived. Determine whether an authorized sale was actually recorded under your business procedure. Track custody and eligibility separately from sale and payment.

### Should I retry the last upload if the response is unclear?

Not until you know whether its intended actions are still valid. Check what already happened and build any new action from the most recent approved inventory state. If you cannot confirm the outcome, use the provider’s supported review process before resending.

### Is the IDEX Onsite inventory feed the same as my seller-listing records?

No. IDEX describes Onsite as a subscription service for selected inventory displays or feeds. Do not interpret a broader Onsite dataset as your own stock list or assume that your seller listing changes are intended to edit it.

### How do I handle an item that appears under two listings?

Check the seller identifiers, the stock ID mapping and intended distribution scope. Preserve both listing references while the issue is open, determine whether one really is unintended, and only then correct or restrict it through the supported process.

### What if the inventory system and the marketplace report different prices?

Confirm there is a true difference in the intended currency and price basis, not simply per-carat versus per-stone values or a display convention. Verify the approved price and link it to the correct listing before sending a correction.

### What should I bring to an integration demo?

Bring a representative stock record, an example of an approved availability change and an anonymized discrepancy like IDX-062. Ask which references, channels and historical responses the workflow supports and how your team can verify what buyers see after a correction.
