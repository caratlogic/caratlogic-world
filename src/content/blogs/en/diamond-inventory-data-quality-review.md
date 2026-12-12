## Summary

Flag a diamond record when a missing or contradictory value could cause someone to identify the wrong stone, offer stock they cannot supply or quote the wrong amount. Apply checks that fit the stock class and the decision at hand. A confirmed report in a laboratory archive, a physical match to the stone and approval to offer the stone are separate findings. Keep the original value, the evidence used to check it and a clear next action for the person responsible. Start with high-risk exceptions rather than trying to make every column look complete.

## Decide what the team must be able to do with the record

A stock list can look complete and still contain a misplaced decimal, an old report link or the wrong availability. It can also look incomplete for a good reason. A record for a calibrated ungraded parcel does not necessarily need the same fields as an individually graded diamond offered with a named report. Before deciding which records need review, write down what each record is being used for and what information that decision requires.

At intake, a draft may have a stable stock ID, declared source, date and known unit, with other facts in review. For a trade-ready record, check identity, custody, whether you can offer it and the specifications you will make available to the buyer. For an invoice-ready line, confirm the transaction-specific identifiers, quantities, approved amounts and currency on the actual documents. Requirements can differ across accounts, local rules and product classes. A draft can move to review without being cleared for a quote. A good default is to leave missing information unknown rather than converting it to a zero or an assumed grade.

Give each review rule three possible outcomes: a confirmed defect, a suspicion that needs evidence or a valid exception. Two rows that claim the same grading report are a useful investigation cue, not a finding of fraud or permission to delete one. A missing optional trade nickname may be harmless editorial cleanup. A mismatch between an archived report and a physical stone is a different class of risk. It can justify holding the line out of sale until a qualified reviewer is satisfied.

## Review identity before reviewing the price

Use the stable internal stock ID to join the source file, transaction history, packet and attachments. Record the lab and its report reference as separate fields. Treat identifiers as text so a meaningful leading zero, prefix or separator can survive import. Do not rewrite IDs because two values look equivalent in a spreadsheet. Store both the value received and any normalized representation you use for matching. If a documented regrade replaces a report association, preserve that history and make it clear which report the current offer uses.

A legitimate lab report number is not absolute evidence of identity. [GIA Report Check](https://www.gia.edu/report-check-landing) lets users compare report data with GIA's records. Use the issuer's process for other reports rather than assuming a single archive covers them all. A lookup can support the report data; it does not, by itself, establish that the stone on the desk matches the report. Record the result and date of the archive check. Separately record the physical evidence and who reviewed it. Follow the appropriate gemological process when the evidence is unclear or contradictory.

[GIA's Fall 2026 Lab Notes](https://www.gia.edu/gems-gemology/fall-2026-lab-notes-counterfeit-gia-inscription-identified-on-natural-diamond) describe a natural diamond that closely resembled a different natural diamond associated with a real report. The inscription comparison did not match. The point for an inventory team is not to diagnose fraud from a bad field or to make a lab determination in a warehouse. It is to keep archive lookup, physical matching and release for sale distinct. A clear archive check should not turn all three boxes green in a stock review.

## What to flag and what to leave alone

**Identity and evidence.** Flag report or packet references that disagree with the source document, unsupported changes to that association, and duplicate report claims that cannot be explained. Distinguish records for distinct stones from historical aliases and copies. Check whether the two rows describe an original record and regrade entry, an import replay, or a genuine mismatch. Do not transfer a report association from one stone to another just to clear the queue.

**Units and numeric values.** Check carat versus parcel count and separate total weights from individual weights. The [GIA carat guide](https://www.gia.edu/gia-about/4cs-carat) describes carat as a measure of weight, not a face-up dimension. Measure and record dimensions in the intended unit. A value outside your expected band is a prompt to inspect the source, not proof that the stone cannot exist. Preserve decimals and do not adopt a universal dimension-to-weight formula as an identity test.

**Availability and custody.** Check whether ownership and last confirmed holder support the intended use. Is the stone reserved, on memo, sold or pending physical verification? Is the record open for review even though the inventory physically arrived? A held stone can be correctly located and unavailable. Keep the last recorded time and expected next event. A mismatch internal to the stock record belongs in this review. When the master record is correct and only a marketplace copy is stale, resolve that as a publishing or synchronization issue instead.

**Price and terms.** Confirm currency, unit basis and the related quote or supplier evidence. A valid price for a parcel may not be the per-carat price. A zero price is not a substitute for an unknown value. Where a price looks substantially different, check the original source and commercial terms before recalculating. Retain the original import line to see whether the issue affected other records in the same batch.

**Optional presentation data.** Problems such as an older alternate image or an empty internal nickname can go into a lower-priority queue if identity and commercial information are sound. But a wrong photograph or report attachment can be material if it depicts another stone. Classify severity by what the field is used for, not by whether the database technically lets it be blank.

## Worked example: six stock records and six review decisions

These IDs are fictional. No case describes a real supplier or lab report. The review sheet separates the trigger from the decision. A record may pass one check and still be held for another.

| **Stock ID** | **Trigger or evidence** | **Next decision** |
|---|---|---|
| DQ-281 | Stable ID, source, report evidence where required and stock status agree | Pass this review; normal trade checks still apply |
| DQ-282 | Synthetic test report identifier lost a leading zero on export | Hold affected report use, compare original text and restore only from evidence |
| DQ-283 | Another row claims the same issuer and report ID as corrected DQ-282 | Keep both records and investigate duplicate import, history or identity |
| DQ-284 | Source shows 1.25 ct while imported weight shows 125 ct | Hold weight-based quoting; verify original value and import format |
| DQ-285 | An explicitly ungraded parcel has no individual report, and this stock class allows it | Mark report not applicable to this workflow; describe and sell only as permitted |
| DQ-286 | Archive report exists, but verified physical measurements conflict | Hold the stone and escalate to a qualified reviewer or laboratory |

Start with DQ-286. Record what the archive returned, the measured discrepancy and the name of the reviewer. Recheck whether the correct packet and instrument procedure were used and whether the report is current. Do not change the report or measurement simply to close the warning. If a material discrepancy remains, keep the evidence and get an appropriate professional examination before lifting the hold. Where DQ-282 and DQ-283 appear related, do not infer that solving the formatting issue solves the duplicate. Compare source rows, identifiers and transaction history separately.

In DQ-284, the imported 125 ct is 100 times 1.25 ct. That ratio suggests a parsing issue in this teaching example, but the original evidence proves which value was supplied. Review the import batch for similar rows and test the correction on a small sample. To illustrate a separate localized example, a supplier declares comma decimals and uses a semicolon-separated file. The unit weight is written as “1,20” ct and the price as “2.400,00” EUR per ct. Those normalize to 1.20 ct and EUR 2,400.00 per ct, so their product is EUR 2,880.00 before other charges. Do not remove all punctuation indiscriminately or assume ambiguous values use the local workstation's settings.

DQ-285 shows why blank and not applicable must not share a status. If another account requires a report to accept the material, the parcel is not automatically ready for that account. Record the condition on the relevant workflow rather than fabricating a report or changing the description. Similarly, DQ-281's pass does not mean all later orders are authorized. It means the fields considered in this review meet their intended use at the time recorded.

## Copyable worksheet: from a warning to a release decision

Use one row per stock ID and issue if several checks fail on the same record. In a working sheet, split the grouped headings into individual fields so that an owner can filter by batch, issue or due time. Keep buyer identities, confidential cost and supplier documents in the appropriate restricted records rather than sharing them in an open review export.

| **Record and rule** | **Raw value and source** | **Check and disposition** | **Owner and closure** |
|---|---|---|---|
| Stock ID, stock class, batch, rule and severity | Raw value, source document, declared unit and format | Normalized value, archive result, physical match and availability decision | Assigned reviewer, next action, due time, checking evidence and release |
| DQ-284 / decimal discrepancy | 125 imported; original 1.25 ct | Block weight-based use pending approved correction and batch recheck | Data steward compares source; second reviewer approves release |
| DQ-286 / stone-to-report mismatch | Archive found; measured dimensions conflict | Physical match not established; no offer during review | Qualified reviewer checks stone and documents disposition |

Save the decision and its timestamp so a later shift can see which checks were done. A conditional release might let the catalogue team correct an optional descriptive field without blocking a sound record. It should not let the sales team bypass a hold for identity, availability or a material financial error. Set clear access and release authority, and avoid letting a spreadsheet edit function as an unreviewed override.

## Build a review queue that people will actually use

When an issue appears, capture the source version and affected records first. Review a small sample from the batch before changing dozens of similar rows. Fix the import or mapping if it caused the defect, then confirm corrected rows against the original source. A lasting correction retests the same checks, records who approved it and confirms whether downstream quotes or exports were already affected. A future import should not quietly reapply the earlier bad value.

Separate high-risk holds from ordinary cleanup. Put conflicted identity, ownership, availability or material amounts ahead of an optional marketing field. Give open cases an owner and a review date. If no one can confirm a decision by that time, update the case with the remaining dependency rather than declaring it clear. Track how long records stay blocked and which checks repeatedly catch errors. These measures are more useful than counting how many warnings a spreadsheet produces.

[Carat Logic Diamond Inventory](/features/diamond-inventory) describes configurable inventory columns, grading and lab settings, CSV column mapping, role permissions, and selected columns for export. Those capabilities can help teams give sales a clear view of what may be quoted while inventory staff check richer source details. They do not establish that each proposed review rule, automatic hold, approval or lab lookup is built in. In a [Carat Logic demo](/contact-us?tab=demo), bring a sanitized stock file and ask to demonstrate the column configuration and review workflow you need. Include an ambiguous decimal, a repeated lab reference and a report found in an archive but not yet matched to the stone. Ask which checks are configurable, which require people and how the final decision becomes visible to the teams that depend on it.

A useful first pass is to choose one stock class and agree on five checks with the people who use it every day. For individually graded rounds, those might cover the stock ID, report association, unit and weight, custody, and permission to trade. Count and read the false positives as well as the real defects. If a rule regularly stops legitimate ungraded parcels, narrow that rule to where it belongs rather than training staff to disregard every alert.

## Frequently asked questions

### Which diamond inventory records should be reviewed first?

Start with records that may misidentify a stone, misstate who can supply it or lead to a materially wrong quote or invoice. Lower-risk description cleanup can wait.

### Does a report found in an online archive confirm the stone?

No. It confirms the reported data against the archive within the scope of that service. A physical match and an approval to offer the stone are separate decisions.

### Does every diamond record need an individual grading report?

No universal stock rule applies across all contexts. Decide according to stock class, intended use, applicable rules and the commercial promises being made. Do not describe ungraded goods as graded.

### Is a duplicate report number always evidence of fraud?

No. A duplicate can come from an import retry, historical association or mapping error. Verify the lab, physical records and evidence before deciding what happened.

### Why should report numbers be stored as text?

Identifiers may have meaningful leading zeros, prefixes or separators. Treating them as numbers can change them and break matching.

### When is a decimal error worth holding the record?

Hold any use that relies on the disputed value if it could materially affect identity, quoting or billing. Compare the raw file, declared locale, units and supporting records before correction.

### Can I overwrite the imported values once I know the correct ones?

Keep the original source and a dated correction so the change can be reproduced. Update the accepted record through an approved workflow and recheck affected rows.

### What if the diamond is in the vault but not cleared for sale?

Record its location and its sale status separately. The physical receipt may be complete while identity, terms or another issue still blocks an offer.

### Who should resolve a physical mismatch with a grading report?

Start with the designated inventory or gemological reviewer. Escalate a material, unresolved difference for qualified assessment under the business's process.

### What should I test before adopting a data-quality review process?

Run a small set with a known good row, an import error, a duplicate claim, a valid exception and an identity concern. Confirm each ends in the right queue with a clear owner.
