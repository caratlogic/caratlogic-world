## Summary

Before buying diamond software, ask for evidence that the service can recover records after a disruption and that your business can take the records it needs when it leaves. A backup, a tested restore, a stock export, and a full exit package answer different questions. An inventory CSV may contain every stone yet omit the documents or relationships needed to reconstruct open memos.

Run a recovery and exit exercise using fictional stones, linked memos, and attachments. Compare the results with your business’s tolerance for lost work and downtime. Verify who requests an export, how soon it must be requested, what formats are available, and how transfers and deletions are handled. Keep the result in the purchasing decision so the team does not have to discover these limits near cancellation.

## Separate the four questions that vendors call backup

A backup is a protected copy, usually taken at a point in time. A restore uses a copy to recover data or service. A working export produces data a business can inspect or use elsewhere. An exit process defines who can receive which data, how, when, and under what agreement. None automatically proves another. Ask how the proposal addresses each one before accepting an answer such as “your data is backed up.”

For a diamond dealer, continuity may mean being able to see current custody, restrictions, and open memo entries when a buyer calls. Portability may mean taking stone details, labels, invoices, reports, images, and references into different software. Recovery from a bad bulk edit might need older values for a subset of records rather than a full rollback. The exercise depends on the problem. A backup that can return an entire environment to yesterday does not, by itself, establish that a single field can be restored without affecting sales made since then.

A useful comparison starts with the scope of a specific event: an accidental deletion, a service interruption, a damaged attachment, or subscription end. For each, identify the source record, who can authorize action, what outcome the business needs, and how the result will be checked. That separates operational judgment from the vendor’s description of how storage works.

| **Ask for** | **What it proves if demonstrated** | **What it does not prove** |
|---|---|---|
| Backup scope and timing | A copy was made for the stated data and time | That it can be restored within your operating limits |
| Tested restoration | The tested data can be recovered and used under stated conditions | That you can move it to a different vendor |
| Stock list export | The chosen rows and fields are readable | That memos, files, or private fields are included |
| Exit exercise | Required records and relationships can be reconstructed in the test | That every future request will use the same terms or timing |

## Define loss and downtime in trading terms

A recovery point objective is the maximum amount of recent work the business can tolerate losing, usually expressed in time. A recovery time objective is the amount of time the business can tolerate being unable to use an agreed service. Both are business objectives, not automatically a vendor promise or a measured result. Put them against concrete tasks rather than saying that all information is equally urgent.

For example, if sales cannot confirm availability for half a day, staff can continue collecting inquiries but may have to defer commitments. If the restored record lacks the morning’s memo returns, a team may be looking at the wrong custody state even after the system opens. The risk is different in each case. Write down who will manage temporary sales requests, who reconstructs the missing transactions, and what evidence stops staff from offering stale stock.

Ask the vendor how recovery is requested, what timestamps it can identify, and who is authorized to approve it. Decide whether you need evidence at the level of a file, a record, a tenant, or the whole service. Ask how work created after a recovery point is handled. Do not assume the provider can merge those changes or restore a selected item unless that workflow is demonstrated or specified as an agreed service.

The U.S. Cybersecurity and Infrastructure Security Agency’s [business continuity guidance](https://www.cisa.gov/sites/default/files/publications/Ransomware_Executive_One-Pager_and_Technical_Document-FINAL.pdf) recommends checking backup integrity, exercising restoration, and protecting copies from the same incident. Apply the principle to a vendor-managed service too: ask what the provider tests, what the dealer can test, and how the dealer can protect an approved independent export. This is a continuity practice, not a reason to distribute unrestricted copies or hand raw credentials to anyone.

## Test restoration without risking live records

Request a controlled demonstration or sandbox exercise. Establish what is in the starting set, the times of initial and later actions, and the expected state after recovery. If the provider cannot let a customer perform a restore directly, ask what evidence it can share about a comparable test and what a support request would require. A restoration exercise does not require deleting records from a live trading account.

Test linked data as well as individual rows. After an example recovery, verify the ID and report reference for a stone, the status and counterparty of an open memo, and whether a sample report file opens for an authorized person. Confirm that users see the expected permissions. Record the time at which you requested the exercise, the time a usable result was available, and any activities the business still needed to complete. Those are different from the moment when a login screen reopened.

Check what happens if an error is found after people resume work. Who can declare the recovered dataset authoritative? How are new quotes and memos reconciled? A restored file with a plausible timestamp may still show a stone ready for sale that had already been committed in the meantime. Require an owner and a documented handoff from technical recovery to the business decisions it affects.

## Ask what can be exported while the subscription is active

Start with a standard, broadly readable format and check the actual sample. Make sure the stone ID, lab and report number are preserved as exact strings. Confirm how currencies, units, totals and per-carat values are represented. Ask for a description of the columns and identifiers that connect stock to orders, memos and invoices. A column named “price” cannot tell a future user whether it is a purchase cost, an asking price or a completed sale without context.

Separate operational exports from buyer-facing ones. A sales list deliberately excludes internal cost and supplier information. That does not make it suitable as the business’s reconstruction copy. Conversely, a broad internal export can expose data if shared with suppliers or sent to the wrong recipient. Assign the approval and storage responsibilities for each type, review who can request exports, and agree on a secure handover route for sensitive files.

Test attachments and historical records separately. Some exports contain a URL that works only while an account is active, rather than the file itself. A photo name that looks like a stock ID might not preserve the relationship to multiple stones or versions. Confirm whether files are included, how their links are represented, and how access is granted to a future authorized user. Check whether archived, inactive or returned records are treated differently. Ask for a date range and a status description instead of assuming “all records” has the same meaning in the two systems.

## Worked example: EXIT-083 passes CSV export but fails exit readiness

In fictional sample EXIT-083, a dealer uses 12 logical stone records. Two outgoing memos are open and link to three of those stones. The sample has four files: two grading reports and two photos. The test team states before starting that an exit candidate must preserve the 12 records, both open memos, the three links, and the four files with usable association references. No customer information, actual certificates or trading credentials are used.

The stock list exports successfully. The receiving team opens the CSV and confirms all 12 rows. It cannot reconstruct either open memo from the fields provided, and the folder has no report files or photos. The result is a pass for basic stock export and a fail for the defined exit exercise. Those findings are compatible. Giving a passing mark to the entire exercise because the headline count is correct would leave the dealer unable to prove which stones are already with another party.

The dealer requests the officially supported companion exports and documents the relationships needed to assemble them. With authorized files transferred through the approved route, another reviewer loads the samples into a controlled workspace, checks the counts, follows each memo-to-stone relationship, and opens every file. If only part of this can be done, the dealer records what remains missing, the operational impact, and whether a supported alternative is acceptable. An alternative might be an approved archive or a supplier-assisted export, not improvising access to data after cancellation.

The procurement decision includes the evidence, date, owner and remaining dependency. If the business cannot operate or meet its record obligations with the demonstrated scope, it delays purchase or chooses another setup. A migration and a restore are still separate tests: reconstructing open memos from export files does not show how the production account can be returned to a previous working state.

## Read cancellation and deletion terms before you need them

Identify the subscription end date and the last date an authorized person may request an export. Ask who may submit the request, which formats or assistance are available, what costs apply, and how delivery is timed. The right to request a file in a window does not guarantee immediate delivery or ongoing self-service access. Request an approved copy early enough to validate it instead of relying on the final day.

Look separately at the conditions for deletion from active systems and the handling of backup copies. The vendor’s retention arrangements do not define your own record obligations. Confirm how routine cancellation, account suspension and an expiring trial differ. If processing or retention needs separate review, bring the actual agreement and privacy information to the person who owns those decisions. Ask for written clarification when a public page and a contract use different descriptions.

The current public [Carat Logic terms](/terms) distinguish inventory exports and exports of other data on request in section 10. Section 15 says that after a subscription’s end date, data is available for export on request for 30 days. That is not a promise of a particular delivery time. The [privacy policy](/privacy-policy) describes how backup copies may persist until overwritten. Read both and verify the provisions applicable to your agreement. The [diamond inventory page](/features/diamond-inventory) describes selectable stock-export fields; it does not establish the complete exit package by itself.

## Make continuity and exit part of the acceptance record

Assign a business owner and a backup contact before buying. Record which datasets must be restored or exported, who approves the request, and what verification will satisfy the buyer. Keep the tested samples appropriately restricted and revisit the exercise when the business adds an important integration or record type. If files and relations matter today, plan for them while you still have access to the people and system that can explain them.

Give your people a short, accessible instruction for the first hour of an outage and the first day of a planned exit. Include what they may and may not promise to customers, where temporary activity is captured, and who checks the latest stock picture. Backup readiness is not only a question for IT. It affects whether staff can safely quote, receive a parcel, or recognize an existing memo while a system is being restored.

In a [Carat Logic demo](/contact-us?tab=demo), ask the team to demonstrate an inventory export with the fields you need and explain, separately, how to request other data and any support for your exit scenario. Give the vendor a fictional sample with the relationships that are hardest to reproduce. Before treating the answer as binding, check the terms and any agreed written commitments.

Use separate acceptance lines for the ordinary inventory export, the written support path, and the sample reconstruction. Store a description of the export date, requesting account, scope, and checksum or other integrity evidence where appropriate. This helps the next owner distinguish a recent secure copy from an outdated version or a file prepared for a different audience.

## Frequently asked questions

### Does a backup make diamond inventory portable?

Not by itself. A backup may be designed to restore one system. Portability depends on the data, format, files and relationships that can be used outside it.

### What is the difference between a recovery point and recovery time?

A recovery point objective limits tolerable data loss, commonly measured as a span of time. A recovery time objective limits tolerable downtime for the agreed working process.

### Is a CSV with all diamonds proof of a full exit export?

No. It might omit open memos, reports, images, or relationship keys. Compare the files with a list of what your team must reconstruct.

### Should we test a restore in production?

Use a safe, approved test environment where practical. Do not delete live trading data to see whether a vendor can recover it.

### What should an attachment check include?

Open sample files as an authorized user and verify that each still links to the correct record. A link that expires with a subscription is different from receiving the file.

### Can a buyer-facing stock list replace an internal export?

Normally no. A buyer list is deliberately limited and may omit cost, internal fields and transaction references needed by the business.

### Will the export still be available after cancellation?

Check the applicable agreement. Current Carat Logic public terms describe export on request for 30 days after subscription end; verify the process and do not assume indefinite access.

### Does deleting active data remove every backup immediately?

Do not assume so. Review the applicable data terms and confirm how active records and backup copies are handled.

### How often should the dealer rerun the test?

Follow the business’s continuity plan. Consider repeating it after material changes such as a new memo workflow, integration, or storage method for report files.

### What should block purchase?

For example, the vendor cannot show how to recover or take out critical records or relationships, or the demonstrated process cannot meet the business’s approved requirements.
