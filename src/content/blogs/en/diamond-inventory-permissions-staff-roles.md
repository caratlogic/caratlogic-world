## Summary

Give each staff member the inventory actions and data they need for their job, not full access to the stock system. Sales needs availability and verified specifications; vault staff needs custody and movement controls; finance needs supported cost and supplier records. Keep approval of sensitive adjustments separate from the person requesting them where possible. Test what each authorized role can view, change, and export on representative sample records. A read-only role can still disclose confidential information if its exports contain more than staff need.

## Start with the job, not the person’s title

A diamond dealer's inventory record serves several teams. Sales wants to find a stone and send its specifications to a buyer. The vault operator wants to know whether the same stone can leave a controlled location. Finance wants to trace the cost back to a supplier document. These jobs can use the same item ID without needing the same screen, fields, or actions. A role should answer a job question and give the staff member just enough authority to complete the corresponding work.

Make a list of actions before designing the role. Reading a specification, viewing a certificate, downloading a list, correcting an inventory status, initiating a transfer, confirming receipt, and approving an adjustment are distinct actions. The same is true of adding a new employee or changing another user’s permissions. A single “inventory access” category makes these decisions look equivalent when their consequences are different. An employee who needs to see availability does not thereby need to change it.

[NIST’s explanation of least privilege](https://csrc.nist.gov/glossary/term/least_privilege) describes giving only the authorizations needed for assigned tasks. Its [control catalog](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) also describes separation of duties. Apply the principles to the work actually performed; using them in an inventory policy does not imply a certification. At a small firm, one person may cover several jobs, but there should still be an explicit record of the capabilities they need and any actions that require another decision-maker.

## Define data and actions separately

The data view can include stone identity, shape, weight, report number, availability, location, ownership, cost, supplier name, and customer terms. Some of these fields may be appropriate for an internal sales view or an approved buyer export. Others are needed only for reconciliation or procurement. Give the same thought to downloadable documents as to fields: a document linked to a stock ID can contain prices or supplier information even when the main list does not display it.

In the action view, ask whether someone can create, change, cancel, approve, or export a record. A transfer request and a receiving confirmation have different meanings. An adjustment can correct a mistake or remove stock value; it should not be treated like a minor edit to a description. For sensitive changes, decide which roles must see the reason and evidence and which can approve. Do not let a message saying “done” substitute for a proper movement or review record.

Consider the stock scope. A vault operator may need records for one location while a manager oversees two. A salesperson may need companywide availability without every precise internal storage position. A finance reviewer may need historical transaction records without being able to change movement status. These are proposed access boundaries, not a claim every tool implements them. If a system cannot enforce a requirement, document the gap and agree a compensating workflow or a suitable alternative before relying on it.

## A sample role matrix for a small diamond trader

| **Role** | **Typical access** | **Keep separate by default** |
|---|---|---|
| Sales | Read availability and approved specifications; use buyer-safe exports | Cost, supplier terms, write-offs and permission changes |
| Vault operator | Create transfer records for assigned work and update custody evidence | Approval of the operator’s own sensitive adjustments |
| Receiving operator | Confirm physical receipt for the receiving location | Silent correction of a discrepancy raised by the sender |
| Authorized manager | Review evidence and approve or reject material adjustments | Routine administration of their own access |
| Finance | Read supported cost, supplier records, and related reconciliation evidence | Authority to move goods simply because finance can see value |
| Administrator | Provision and revoke access under approved requests | Automatic authority to approve commercial transactions |

Treat this matrix as a starting point. Your team may have a specialist who verifies grade and report details or a manager responsible for both stock and sales. For each added permission, ask what task requires it and whether a narrower version works. Keep the role name, the grant owner, the effective date, and the conditions. When a business opens a new branch, the existing role should not spread to new stock without a review of its intended scope.

## Worked example: ACL-049 across two locations

Consider a fictional dealer with two stock locations. Stone D-049 appears as available in the sales view with the permitted specifications and report reference. Sales can prepare an approved buyer-safe export but cannot see the cost or supplier terms. The vault operator at the sending location prepares the transfer and records dispatch through the agreed process. At the receiving location, another authorized operator confirms physical receipt against the stock record. A dispatch without the receiving confirmation stays pending in this example; it does not become a completed transfer by assumption.

Suppose the destination does not find the stone listed in the shipment. The receiving operator records the exception and does not approve a receipt simply to close a queue. The sending operator supplies dispatch evidence but cannot approve their own proposed write-off. An authorized manager who was not the requester reviews the discrepancy and supporting records and decides whether an adjustment is justified. Finance can see the supported costs and supplier records for reconciliation. The administrator can restore or revoke a staff account after approval but has no commercial authority by default.

The workflow protects honest employees as well as the stock. If the sending operator made a recording error and the receiving team has relevant evidence, the independent review prevents the discrepancy from being mislabeled as a loss. A named actor and recorded decision make it possible to explain the correction later. Timing still matters: a pending transfer should stay visible to the two locations, and managers should know when a missing receipt warrants attention, rather than forcing confirmation merely to make a dashboard look tidy.

## Test exports separately from screen access

A buyer-facing inventory list should contain only the fields deliberately selected for its audience. Open the actual exported file before sending it. Check columns, worksheets and attached records for items outside the intended list. Removing an internal cost column at the last moment is not as dependable as starting with a dedicated export format whose permitted fields have been verified. “Read-only” does not mean “cannot copy,” and a private purchase record can be more sensitive once exported.

Use a sanitized sample with fictional values. Give an authorized test account the ordinary sales role. Confirm it can read the expected specifications and produce the intended output. Then confirm the same approved account cannot see or export the sample cost or supplier terms. Record a pass or failure for each expectation. Repeat with another role before rollout, and do not publish a real customer, supplier or inventory dataset to test the format. This is a permissions acceptance check, not an attempt to circumvent access.

For internal exports, specify who receives the file and how long they actually need it. A finance report can require cost without requiring the entire data set across all locations. An account manager's list can need dozens of available stones but should not reveal rates agreed with another legal customer. Access to a one-time file should not become an enduring reason to add a user to a higher role. Ask the report owner to review both the contents and intended audience after meaningful changes to the export.

## Joiners, movers, leavers, and urgent access

New employees should start with the approved role for their duties, a named account, and an owner who can answer permission questions. Temporary duties need a clear end. When someone transfers from sales to finance or moves branches, check both the new role and the access they no longer require. Otherwise roles accumulate. When people leave, follow the business’s authorized process promptly to revoke access and handle any handoff without reassigning their credentials to another person.

Urgent access can still be narrow. If a manager is unavailable, the small dealer might need an approved alternate for a short, specified task. Record who approved it, which account received it, what changed, and when it expires. Where your tools support a time limit, verify it on a sample; where they do not, assign a named owner to revoke it. The exception is not a reason to give a shop-wide shared login or allow the requester to approve their own write-off. If staff must cover both the operation and the record in a very small team, document a secondary review by an eligible owner and check recent exceptions on a predictable schedule.

Keep the access review practical. Choose roles with the highest consequence first: cost visibility, supplier exports, sensitive adjustments, and the ability to grant permissions. Compare active assignments with actual responsibilities, then remove access that cannot be justified. Ask a reviewer to confirm both positive and negative cases for each role. If a necessary task fails, establish the smallest permission that fixes the work and request it through the normal owner, instead of granting full access as a convenience.

## Verify the workflow in your own system

The [Carat Logic diamond inventory page](/features/diamond-inventory) describes role-based limits for sensitive information, including costs and supplier details, selectable export columns, and dispatch and receipt records. Those are useful points to explore in a [Carat Logic demo](/contact-us?tab=demo). Bring the ACL-049 example and ask to see what each sample role can read, change and export, how a pending transfer appears to each location, and what evidence is available when a material adjustment is reviewed.

If the business requires location-scoped permissions, separate approval enforcement, or cross-system audit records, verify those exact behaviors rather than assuming them from a feature list. Use test records that include costs, supplier details, and a movement between two sample locations. Agree how to handle gaps before granting broad production access. A manager who understands the role matrix should be able to predict both what a staff member can do and what they cannot do without depending on undocumented behavior.

One helpful exercise is to give each reviewer a list of realistic tasks but not the role names. Ask them to identify the access needed for each task and the evidence they would retain. Then compare their answers with the matrix. If three reviewers assign the same approval to three different jobs, fix the policy or labeling first. Unclear responsibility can cause delays even where the software works as configured. A concise written decision on who owns exceptions is more useful than another blanket permission.

Keep the matrix current after launch. Review changes when a branch opens, a new marketplace feed is introduced, or a report starts combining supplier and stock records. Each change can expose a new type of information without changing the name of the role. Record what was checked and by whom, and capture corrective actions with deadlines. Focus on whether a staff member can do their real work safely rather than counting how many settings were turned on.

Record what constitutes a successful approval, not only who can press the button. For an inventory adjustment, the incoming request could require the old quantity or status, the proposed new value, a stock ID and location, a reason, and the independent reviewer’s decision. The format can be modest. What matters is that the reviewer knows which change is requested and that a later check can connect the decision with the final record. Preserve a rejection too when it explains why the stock remained pending. This avoids the confusing situation where an item’s status has changed but no one can identify the request that justified it.

Look also at training accounts and temporary contractors. A newcomer can practice on sanitized data before receiving access to live stock, and a contractor who checks an import may need a version of the file with prices and customer terms removed. If a workflow depends on access outside its normal owner, ask how you will close that access once the work ends. Assign a reviewer for the closure rather than assuming an old invitation will be noticed later. That small step keeps the matrix tied to the way the business actually operates.

## Frequently asked questions

### What should diamond sales staff see in inventory?

Start with availability and the specifications, report details, and approved price information needed to serve customers. Remove cost or supplier terms unless the job genuinely requires them.

### Should vault staff approve their own write-offs?

Avoid that by default. Have an authorized person who was not the requester review the evidence and approve or reject the adjustment, with a documented alternative for small teams.

### Who should confirm receipt of a transfer?

The receiving role should record what physically arrived, within its authorized scope. A sender’s dispatch does not by itself establish receipt.

### Can read-only users export inventory?

That depends on configuration. Treat export as a separate permission and verify what the actual file contains before using it.

### How can a small dealer handle overlapping responsibilities?

Use named accounts, document overlapping permissions, and keep an independent review for material exceptions wherever feasible. Do not rely on shared credentials.

### What does least privilege mean in this setting?

It means granting only the records and actions needed for the inventory duties assigned to each person. Review access as those duties change.

### What should a buyer export exclude?

Exclude internal costs, private supplier terms, unrelated customer data, and any other detail the buyer does not need. Check the exported file rather than relying on the screen.

### When should staff inventory access be reviewed?

Review it when people join, change jobs or locations, or leave, and on a recurring schedule suited to the risk. Recheck after relevant system or export changes.

### Should finance users be able to move stones?

Not simply because they can read costs and reconcile stock. Give physical-movement authority only where the role is responsible for it and the business approves it.

### How should I check whether roles are working?

Use authorized test accounts and sanitized stock records. Confirm each role can carry out intended tasks, cannot take unapproved actions, and gets only the intended data in its exports.
