## Summary

Reconcile a diamond inventory migration by comparing a frozen source file with an export from the new system. Match each logical stock record, then compare quantities, carat weights, availability, custody, and costs on the same basis. A successful import message is not proof that the inventory is ready. A missing stone and a duplicate can leave the row count unchanged, and an open memo can turn into an apparently available stone without changing the total weight.

Before releasing the inventory to sales or marketplace feeds, clear or formally isolate differences, test a small sample against physical or documentary evidence, and put the results in a sign-off record. A useful reconciliation tells the team where to find the authoritative data, what changed during the move, and which decisions are still open.

## Freeze a source you can reproduce

Agree on the boundary of the migration before exporting. Record the business entity, stock locations, stock classes, and the date and time as of which the inventory is being compared. Confirm whether held stones, parcels, reserved stock, and placements on memo are in scope. An old spreadsheet may have active rows, archived rows, and tabs kept as templates. Counting all of them as stock would make the comparison look precise without defining anything useful.

Save an untouched copy of the source and a working copy. If the business must continue taking orders during cutover, record new events in a separate log with a unique reference, time, and decision owner. A stone can be sold, returned, or moved after the snapshot; that is not a migration defect. Equally, a data import is not an excuse to leave a sale or return out of the ledger. Reconcile the snapshot first, and apply the later events through a controlled sequence.

A business that exports from multiple spreadsheets also needs to decide which file wins when there is disagreement. For example, the sales list might call a stone available after someone cleared a reservation while a memo sheet still records it with a customer. Preserve both records, establish the applicable commercial and custody evidence, and ask the right owner to resolve the conflict. Do not blend the values into whichever field is easier to import.

## Explain what one row represents

Start with the sellable unit or inventory unit rather than spreadsheet line numbers. One sheet might list individual diamonds alongside parcels, and another might break parcels into rows by component. Define how those records translate in the destination. If a parcel remains one stock record, retain the piece count and aggregate weight separately. If both a parent parcel and its components are recorded for operational reasons, make sure your comparison does not add their weights twice.

A stable stock key should survive the handoff. Preserve internal IDs as text, especially when a string has leading zeros, many digits, hyphens, or a number-like shape. Save the original value as evidence even if the target requires a new key. An explicit crosswalk from old to new is more reliable than recording that an item appeared near the top of a particular worksheet. It also helps the team open a historical memo or locate an old label after go-live.

Store lab identity and lab report number in separate fields. They support identity review, but even a matching report number is not a substitute for linking the right record to the physical stone. [GIA Report Check](https://www.gia.edu/report-check-landing) lets users compare data on a GIA report with GIA’s archive. It does not prove that a particular stone is the one described, who owns it, or whether it is still in a specific parcel. Use the dealer’s approved evidence for those decisions.

## Set rules for numbers, statuses, and blanks

A field map should show the source column, destination field, transformation, allowed values, and what to do when an entry cannot be interpreted. Ask the people who run the operation what each field means before relying on its label. “Price,” for example, could mean acquisition cost, an asking price per carat, or a whole-stone price. Two systems can preserve the same digits while changing what the digits mean.

| **Field group** | **Check before import** | **Check after import** |
|---|---|---|
| Stock and report keys | Preserve exact text; distinguish stock ID and lab report | Find losses, duplicates, and unplanned conversions |
| Weight and quantity | Define units, precision, and parcel treatment | Compare logical records, pieces, and carat subtotals |
| Availability and custody | Map each source state and open memo reference | Match eligible stock and review every high-risk mismatch |
| Cost and currency | Separate cost, asking price, basis, and currency | Compare like-for-like subtotals, without converting silently |

Check how the team expresses decimal separators and thousands separators. Use one documented import convention, preserve raw values, and test a few rows that could be parsed two ways. Specify whether a number describes carats or pieces and whether a monetary amount is a per-carat price or a total. Compare money within each currency and valuation basis rather than adding nominal values across currencies. If a reconciled reporting currency is required, document the rate, date, and policy separately.

A blank is not always zero or “available.” The first might mean no value was captured, and the second might turn an unresolved record into a product the sales team can offer. For ownership class or natural versus lab-grown origin, agree on the evidence for each classification and flag blanks for review. Do not infer natural origin from the lack of a lab-grown label. The import should leave unresolved classifications distinguishable, or the team should hold those records until they can be verified.

## Pilot the mapping before using it on the full list

[Carat Logic’s diamond inventory feature](/features/diamond-inventory) supports CSV import and column mapping from existing stock lists. Use the pilot to find where the export format and field assumptions break, not simply to check that some records can load. Start with different shapes and labs, a parcel, a leading-zero ID, a row with incomplete evidence, an open memo case, and a non-default currency. Keep the mapping used, the test file, and a dated destination export.

Validate the source CSV outside the spreadsheet’s display view. Spreadsheet applications may show a long report number in scientific notation or strip a leading zero when opening the export later. Review the actual text supplied to the importer. Check the pilot’s destination export the same way, with identifier and field types preserved, so the comparison does not change the values a second time.

Agree which data can be verified through the import and which requires another process. Linked documents, physical labels, historical movement records, open transactions, and outside listing feeds are not automatically accounted for just because the new stock master has a row. Do not rely on repeated production imports to fix exceptions. Decide whether a clean retry, targeted correction, or other approved procedure is appropriate, and verify it against the pilot before touching the live stock.

## Compare the record lists before comparing totals

Use the approved key or crosswalk to categorize each logical record: present on both sides, source only, target only, or ambiguous. Within matched records, compare sensitive fields and record any deliberate transformations. That order matters. Totals can agree while a stone was accidentally replaced by a different one of the same weight. A status change may not alter record count, weight, or value but can still cause a second sale or an unapproved quote.

Next, reconcile subtotals by location, product class, ownership, and status. A stockroom subtotal may be wrong despite a correct company-wide total. Reconcile a parcel piece count separately from its own recorded weight. Set tolerances by field and business policy. A rounding difference might be explainable where display precision differs, but an unavailable stone appearing in a sales export is an exception rather than a rounding issue.

Record the exact cutoff and query criteria on the exports. A team comparing inventory with a destination report that filters only available stock has not established that all source records migrated. Use an authorized reconciliation export including the in-scope records. Reconcile the sales view as a second check: it should exclude the status classes the business has chosen to keep unavailable. Do not export restricted cost or supplier data to a broad distribution list just to make verification easier.

## Worked example: MIG-080 has two unrelated defects

In fictional test MIG-080, the frozen source has 120 logical records: 112 loose singles and eight parcels. Total weight is 108.46 ct. The first destination export shows 119 records and 107.21 ct. There is a distinct 0.74 ct diamond on an open outgoing memo. It still appears in the imported records but is incorrectly classified as available.

The source-only comparison isolates a 1.25 ct single. Its stock ID began with a zero and was converted to a number during preparation. That made it collide with an existing identifier and the candidate export no longer represented the two stones as separate records. The team restores the exact source key as text in the working file and records the mapping for both items. It does not add a second line without first proving which record is missing and how to correct it safely.

The status mismatch is investigated separately. The 0.74 ct stone is not the missing weight. The team checks the open memo evidence and corrects its state through the approved workflow, then checks the sales view to verify that it is no longer offerable as free stock. Neither a matching total nor a new spreadsheet label would address this error on its own.

The rerun returns 120 records and 108.46 ct. The team also verifies subtotals for singles versus parcels, stock status, ownership, and custody before declaring a pass. Two people sign off on different responsibilities: the person who applied the mapping records what changed; another authorized reviewer confirms the exceptions were resolved and the evidence matches. Only then are external feeds released. The figures illustrate the method; they are not recommended thresholds.

## Check the downstream view against the reconciled inventory

Run at least one role-based check before restarting routine work. Ask someone on the sales team to find a stone by the legacy ID, compare its grading data with the intended report, and confirm how its status affects quoting. Then ask the stock or operations owner to find the same record and prove which location or counterparty has custody. A correct row in an administrative export does not ensure that both teams can use it correctly.

If the dealer publishes availability externally, compare the ready-to-send output with the approved stock view before enabling synchronization. Verify that the missing or held items in the exception log are excluded as intended. A successful connection test only shows that data can move; it cannot show that the right diamonds are being offered. Record a small control sample and keep it with the sign-off so later troubleshooting starts from a known baseline rather than the memory of a busy cutover.

## Keep a decision log and a rollback point

Give each exception an owner, cause, corrective action, independent check when appropriate, and a status. Save the before and after evidence with references that a reviewer can follow. A summary may say that all high-risk differences were closed while one excluded historical field was deferred, but it should say where to find the decision approving that deferral. Avoid using a reassuring green label for issues that still affect the stock the user can sell.

Prepare a rollback plan before releasing the migration. Specify who can stop the cutover, when the source remains authoritative, and how to preserve activity that occurred after the freeze. If sales and memo activity resumes, reversing the change is not as simple as loading yesterday’s spreadsheet. The team must account for events during the transition. Test how to retrieve approved exports, mapping records, exception evidence, and the cutover log without relying on one person’s computer.

A cutover sign-off is also a promise to hand over enough information for routine work. Tell the team how to look up an old stock ID, which tool owns availability, and who handles a late break in the comparison. In a [Carat Logic demo](/contact-us?tab=demo), bring a fabricated or properly redacted CSV and ask to walk through mapping, the resulting stock view, and a reconciliation export. That shows how the tool fits your procedure; it does not replace the dealer’s controls.

## Frequently asked questions

### How do I know a diamond spreadsheet migration succeeded?

Compare the frozen source with an authorized export from the new system. Match records individually, reconcile totals by stock class and status, and verify the disposition of each material exception.

### Is a successful CSV import enough?

No. It says little about whether columns mapped to the intended fields or whether the imported availability, carat weight, or pricing basis matches the source evidence.

### How do I preserve leading zeros in a stock ID?

Treat the identifier as a text string through export, transformation, import, and testing. Keep the exact source value and document its target key in a crosswalk.

### Should I match records using lab report number alone?

No. Keep a stable inventory key and use lab and report fields as additional evidence. Bundles, missing reports, and different lab namespaces require case-specific checks.

### Why can carat totals agree when the migration is wrong?

A missing row and an extra row can offset each other. Similarly, availability and custody can change without affecting weight. Check per-record fields as well as totals.

### How should I compare parcels with loose diamonds?

Define the logical stock unit before comparison. Reconcile parcel quantity and weight at the agreed level, and avoid counting both the total parcel weight and the weight of its individual stones.

### How do I handle diamonds on memo during cutover?

Reconcile them to the relevant transaction or memo evidence and confirm the assigned availability status. Test that the sales feed does not expose held stock as free to offer.

### What if two spreadsheets disagree on cost?

Identify the authoritative source and confirm currency and whether the amount is per carat or total. Keep the discrepancy visible until the responsible role approves the treatment.

### Can Carat Logic migrate a diamond stock list from a spreadsheet?

The published diamond inventory feature supports CSV import and mapping columns into relevant fields. Test your own structure and prove the output before release.

### When is it safe to release the sales feed?

After the defined record-level and subtotal checks pass, material exceptions are closed or isolated, and an authorized reviewer confirms the sellable stock view and approves cutover.
