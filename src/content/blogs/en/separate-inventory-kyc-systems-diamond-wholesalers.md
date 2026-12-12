## Summary

A diamond wholesaler should choose the setup that gives sales a reliable answer about whether work can proceed while keeping customer evidence with the people who need it. Separate tools make sense when a review team already owns a specialist system, multiple sales platforms need the same review outcome, or organizational rules require a clear boundary. An integrated workflow can reduce duplicate customer entries and make handoffs easier, but only if the business can restrict evidence access and identify who owns each decision.

Start by assigning an authoritative source for the customer record, the stock record, and the review outcome. Then test how those records link when a company applies for an account, changes name, or remains under review. Test both paths with a sample quote request before choosing software. The architecture decision is about controlled information flow, not a conclusion about who is covered by any legal obligation.

## Treat inventory and customer review as different jobs

Inventory answers what you can offer and on what operational terms. It describes a stone or parcel, classification, weight, cost, pricing, current location, and commercial status. A sales user can use those details to respond to questions about available goods. Customer review answers a different question: who is the counterparty, what evidence is needed under the company's procedure, what decision was made, and who made it? The two workflows intersect when a customer wants to buy or take goods on memo, but they do not use the same underlying evidence.

Give each record a named owner. Inventory or operations can own the stock record and custody state. A customer administration team can own the customer master, and a designated review function can own cases, evidence, and decisions. In a small business these responsibilities may sit with the same manager, but permissions and decision records are still separate concepts. A stock administrator should not acquire approval authority by default through a broad application role. Likewise, a reviewer should not be able to sell a stone simply because they can see the customer's case.

Decide which status combinations matter in practice. A diamond may be available, yet a particular customer may not be authorized to transact. A customer's review may be current, while the diamond being requested has been reserved or sent to another counterparty. Neither status can stand in for the other. Have the workflow show both inputs when needed, and identify the correct role for any exception instead of letting users infer permission from the fact that a quote screen is editable.

## Compare the operating models

A separate model keeps customer review in a dedicated system while the inventory or sales system holds product and trading records. This can be attractive if group risk teams share one process across several businesses, or if reviewers depend on specialist functions already in use. The tradeoff is that someone must own the link. A spreadsheet passed periodically between teams may work for a low-volume process with a clear review gate, but it introduces latency and makes stale outcomes harder to recognize during busy periods.

An integrated model connects the two activities within a single product suite or tightly coordinated workflow. That can make it easier for the person receiving an enquiry to find the appropriate status and route the next action. Integration does not require every user to see everything. Ask to see the actual view with a sales role and a review role, including export rights. Determine whether records have separate retention and access rules, which information crosses the boundary, and who remains accountable for the final decision.

A hybrid model is also possible. Sales can work from one current operational reference while the evidence resides in another workspace. A specialist reviewer can make the authoritative decision and pass a permitted status through an approved process; that process might be a controlled manual handoff rather than a system-to-system connection. Judge it by the clarity and reliability of the flow, not whether a vendor calls it connected. A dependable manual check for occasional enquiries may be preferable to an automated update nobody monitors.

| **Decision area** | **Separate systems** | **Integrated workflow** |
|---|---|---|
| Review ownership | Specialist team can retain its existing case system | Confirm that the review owner retains independent decision authority |
| Customer linkage | A persistent ID and a maintained mapping are essential | Check how names, branches, and duplicates are represented |
| Access boundaries | Evidence can remain outside sales tools | Test real role permissions and exports rather than assuming separation |
| Operational handoff | Define how status is shared and how stale updates are handled | Verify which outcomes reach sales and what happens when the link fails |

## Make the customer ID the link, not a display name

Choose one authoritative identifier for each customer record in the defined scope. The trading name an employee types into a quote is not reliable for matching. Several customers may use similar names, and a firm may present one name on an invoice and another on a trade-show badge. Link the inventory or sales record to a stable customer reference under a reviewed process. For each valid review, preserve the authorized case reference separately so a reviewer can find the history without opening all of it to sales.

Work out how to represent related legal entities, branches, agents, and contacts. One procurement contact can act for more than one entity. A telephone number or email domain can be shared by a group. If a customer applies through a different company, do not inherit a status just because the contact looks familiar. Have the person authorized to maintain the customer master resolve the mapping and record the basis. Where ambiguity remains, keep the request pending rather than borrowing the status of the closest match.

Include records that change over time in your test. Try a renamed company, a newly created duplicate, a correction to the customer ID, and a separate branch with similar trading details. Confirm what happens to historical case references and current visibility. A name edit should not write a new approval into the past. If duplicate records are consolidated, preserve traceability from both old references and confirm which review outcome, if any, applies to the surviving record.

## Share the review outcome without routinely copying review evidence

Map the smallest set of customer-review facts needed for the sales decision. This can include the official customer identifier, an authorized case reference, an allowed operational state, a last-confirmed or effective date, and any approved instruction such as “refer to review.” It does not normally require copies of identity documents in the quote workflow. Avoid placing extra narrative from reviewer notes in sales activity logs, exports, or comments that a wider group might later read.

Define what a blank or delayed status means. A missing decision is not an approval. If a synchronization job stops or the last-confirmed date becomes too old under the firm's procedure, show that uncertainty and route the case for confirmation. Establish who receives the failure and what reasonable workaround is allowed. A fallback can be a reference check with the authorized team rather than an extra copy of the entire customer file on a shared drive.

Check access on more than the main screen. Run a representative search, report export, notification, and customer activity view with the intended role. See whether those pathways expose evidence or notes that the same user cannot open directly. Have a reviewer test that the case remains accessible with appropriate rights. Check who can grant permissions, who can revoke them, and which actions are logged. This is a practical control question, not a claim that one architecture automatically prevents disclosure.

## Worked example: KYC-088 connects a quote to the right decision

In fictional KYC-088, a diamond wholesaler receives a quote request from a buying contact. Sales needs to know the review status and an authorized case reference before deciding its next step. The review team already uses an external service to hold case evidence and record the final decision. The inventory and sales workspace holds the stock information and the authoritative customer ID used for the request. The dealer chooses to share only the permitted current status and a reference, not identity copies or full review notes.

The sales user finds a diamond that meets the request and enters the customer record. The trailing digits of the customer ID do not match the ID associated with the open review, even though the contact and company name appear familiar. Staff leave the commercial request pending and ask the owner of the customer mapping to investigate. The system or procedure does not assign the previous company's review by similarity, and the sales user has no authority to override the mismatch. The record shows that the stock was available, although proceeding with this counterparty had not been approved.

An authorized reviewer checks the customer references and the applicable commercial scope. They record the outcome in the review service and provide the minimum current status through the approved handoff. Only after the link and outcome are confirmed does the sales owner follow the appropriate next step. If the outcome still indicates review, sales continues to defer the action that needs approval. The team does not export the review file or place identity evidence in the quote record simply to show that an enquiry was handled.

The wholesaler tests the same situation in a more integrated setup. It asks the vendor to explain who owns the customer ID, whether a mismatched link blocks or flags the action under the proposed design, and what the sales role can retrieve. Both designs can pass if the correct case can be traced and the wrong case cannot silently authorize the sale. An unresolved record is a test of the architecture, not an inconvenience to remove from the example.

## Decide where approval actually matters

List the decisions where a review outcome could change the action: creating a trading account, issuing a firm quote, releasing a shipment, accepting an order, or extending terms are possible examples. Do not assume they all need the same status or timing. Those checks belong to the business's approved policy. Clarify when sales can draft or respond informally and when employees must wait for an authorized decision. The design should present a current and meaningful instruction at the point where staff act.

Prove ownership for exceptions. A sales manager may approve a commercial discount but may not be permitted to reverse a review decision. A reviewer may authorize a current case under policy but may have no responsibility for releasing an expensive diamond from the vault. Record what happens when the responsible person is on leave, when a status expires, or when a sensitive record must be corrected. Set an escalation path that does not rely on informal messages or shared credentials.

Plan for availability and transition. If the review system is temporarily unavailable, can sales continue unrelated work without treating unavailable outcomes as clear? If one system is replaced, can the team move approved references without copying documents to staff who never needed them? Test the handoff after normal service resumes. Verify that pending work does not move forward twice and that a later update does not erase the evidence used for an earlier action.

## Verify the configuration before choosing a product

Compare the work required to maintain mappings, train reviewers, manage user permissions, and investigate bad links in both options. A dedicated tool may be easier to govern if its role is already clear. An integrated model may reduce manual steps if status and customer records work together at the point of sale. Either proposal can fall short if it relies on hidden assumptions about access, renewal, or support for overlapping customer records. Ask the people who would use both roles to perform the trial.

The published [Carat Logic inventory](/inventory) and [KYC](/kyc) pages describe inventory and onboarding workflows, including forms, document collection and review. [Carat Logic's terms](/terms) state that its KYC application does not verify identities or screen against sanctions lists. That distinction matters when the firm elects to use independent verification or screening services. Do not assume a specific integration, automated transfer, or decision gate exists unless it is confirmed in the proposed configuration.

For a [Carat Logic demo](/contact-us?tab=demo), bring a fictional counterparty, one open case, a simple stock request, and a deliberate customer-ID mismatch. Ask each test user to show their actual view. Then compare permissions and handoff results across the designs. Document the action supported, known gaps, responsible owner and required retest. Choose the system design that can make the right decision traceable without unnecessarily sharing the case evidence.

## Frequently asked questions

### Are separate inventory and KYC systems better by default?

No. Choose based on review ownership, permission boundaries, reliable customer mapping and the time it takes to provide an authorized current status to sales.

### When does a separate review system make sense?

It can fit when reviewers already depend on specialist functions or a review team serves multiple trading systems. Confirm how customer identity and current review outcomes will be linked.

### Can an integrated system still keep review records private?

It can if the proposed configuration provides appropriate access controls. Test role-specific screens, reports, exports and notifications instead of assuming the boundary exists.

### What should sales see from a KYC case?

Show only the facts authorized and needed for the decision, such as current status and an approved reference. Restricted evidence and notes do not belong in general sales views.

### Should matching names be enough to link two customer records?

No. Names, contacts and email domains can be shared or change. Use a stable authorized customer reference and send ambiguous matches to the responsible team.

### What should happen when no status is visible?

Follow the approved pending or escalation process. Missing, stale or unavailable status should not be interpreted as approval.

### Does the KYC application verify identity or screen against sanctions lists?

Carat Logic's published terms state that the application does not perform those actions. Verify how any external verification or screening would fit the firm's process.

### Can sales override a review decision?

Only the company's policy can define the relevant authority. In the fictional example sales cannot override a mismatched record or pending decision.

### Should we immediately retire the existing review platform?

Not simply because a suite offers onboarding. Compare required evidence custody, permissions, case history, exit options and any specialist needs before deciding.

### What is the best acceptance test?

Try a real workflow with fictional data, separate roles, a known match and a deliberately ambiguous customer ID. Verify who can see, change, and approve each result.
