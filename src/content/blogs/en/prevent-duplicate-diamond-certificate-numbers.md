## Summary

Give each physical diamond a permanent internal stock ID. Store the grading report as a separate reference made up of the issuing laboratory and the report number as text. Keep report versions and supplier offers separate from physical stock. When a number repeats, ask what repeated: an import row, a document, or a claim about the stone. An exact replay should add no stock. An issuer-confirmed update should preserve the same stone record when it concerns the same stone. Identical digits from different issuers need separate references. Two physical packets claiming the same individual-stone report need a hold and review, not an automatic merge. Checking an official report database helps, but it does not prove which packet contains the stone described.

## Use the internal stock ID to identify the diamond

A warehouse may call everything a certificate, but the distinction matters in the stock system. The grading report describes the item evaluated by a laboratory. Your stock ID tracks a physical unit through receiving, location changes, supplier memo, reservation, sale and eventual archive. Think about what happens if someone submits an existing stone for follow-up work. There may be a new document or a new number, depending on the issuer and service, but the physical stone should not become a second saleable item solely because its paperwork changed.

Set up the stock ID as a stable internal identifier. A branch transfer should change custody or location, not replace that ID. A return from a buyer should be a movement against the existing record if you have confirmed the identity of the returned item. Conversely, two distinct diamonds should not share an internal ID just because they have similar weights or arrived against the same invoice. If an old system assigned the same string to things that are actually different, preserve its legacy reference and give those physical items distinct IDs after review.

The report reference belongs in its own fields. Use the issuing lab’s canonical name together with the number as shown in the issuer’s original evidence. Include an additional namespace only when you know the issuer distinguishes identifiers that way. Do not add a supplier or a branch to the key just to suppress a conflict. Doing so would allow a report that describes one diamond to appear on two independent available records without an alert. This guide applies to individual-stone grading reports. Reports covering several items or a finished piece need a documented relationship model, not a forced one-report-per-parcel rule.

## Preserve report numbers as text from the first import

A report number is an identifier, not a value that needs arithmetic. Preserve leading zeros, prefixes, and punctuation that the issuer treats as meaningful. Keep the original incoming value as supplied, along with the source file or entry reference. For comparisons, you can remove accidental spaces before or after the value under a defined rule. Do not remove internal hyphens or guess the missing prefix from a nearby row. A controlled list of lab aliases can explain why two names resolve to one issuer without changing what was supplied.

This matters when a spreadsheet is the staging area. A user who opens a CSV and saves it from a spreadsheet may already have lost leading zeros before a second person looks at the file. [Microsoft documents how to preserve leading zeros and long identifiers as text in Excel](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers). Set the incoming column type before loading the values and test with a known sample. If the file already contains a shortened number, changing its display format does not restore the original evidence. Retrieve the supplier’s original file or the report rather than adding zeros until a search result appears.

Capture who sent the file, when it arrived, and which batch and row carry the incoming data. If a supplier has a stable offer or item reference, keep that as a separate field. A batch row number may shift when a file is reordered; repeat handling must not rely on the line number alone when the exporter can change the order. Preserve the original file and any receipt or packet references that allow a reviewer to verify provenance. In an ongoing feed, ask for a stable upstream key and documented rules for corrections or removals. An offer leaving a feed does not, by itself, mean a diamond in your custody left the vault.

## Make four different receiving decisions

A dealer already has an individual diamond under stock ID D-1101. Its fictional report reference is HRD 0011842. The demonstration number here is not a real report, a representation of an issuer’s number length, or an allegation that laboratories actually assigned these digits to distinct stones. It is a simple test of how a receiving workflow interprets identifiers. Use fictional values in test files so no buyer or supplier record is exposed.

| **What arrives** | **What the reviewer confirms** | **Stock action** | **Evidence to retain** |
|---|---|---|---|
| The same source row sends “ 0011842 ” | Supplier, stable source key and receiving history identify the same event; only outer spaces differ | Replay; add zero stock | Both raw values and original receipt link |
| An issuer-confirmed update for D-1101 | Same physical diamond and report reference; later issuer report date | Keep D-1101; link new version and keep old version | Issuer confirmation and document dates |
| The digits 0011842 from another lab | Different issuer and independently verified separate stone | Create separate stock and lab-qualified reference | Correct issuer and new receiving evidence |
| Two physical packets claim HRD 0011842 | Conflicting packet evidence; report cannot yet be assigned safely | Hold affected stock from availability; investigate | Both source rows, packet references and review log |

### Do not add stock for a proven replay

A file can arrive twice because a colleague resent an attachment, a transfer failed after committing, or staff reran an import to confirm it worked. If the supplier, source record and receipt evidence identify the same incoming event, the second copy should not add quantity, rewrite the cost or move the physical stock. Log how you recognized the repeat and keep the link to the original result. Make that outcome visible so a colleague does not interpret “nothing changed” as a failed import and repeat it again.

Do not treat every matching report as a replay. If a second supplier lists the same lab-qualified reference, there may be two offers for one stone, a stale listing, a data mistake or an actual identity conflict. Put offers in their own records and establish whether anything physically arrived. If your receiving evidence is insufficient, leave the claim unresolved. One file line is not reliable proof of a new unit of stock, and neither is a line that looks similar to an earlier one reliable proof of a replay.

### Preserve the old report when you link a confirmed update

A dealer may receive a scan of a report already stored, another copy of the same document, or a lab-confirmed revision. An email timestamp only tells you when the message arrived. It does not tell you when the lab issued the document or whether the report supersedes what you have. Check the source document, its issuer-supplied date and the reason for the change, then record which version your company currently discloses. If the lab issues a successor reference for the same confirmed stone, retain the connection and effective status according to the issuer’s evidence. A linked historical record should remain traceable without implying that every old report is still current.

Be explicit about what an update can change. If a reviewer sees a different report date but the same stock ID, they should be able to identify the evidence and reason. If a report disagrees materially with the prior description, a blanket “newer wins” rule could hide a substantive issue. Put that item into review and avoid publishing inconsistent details while it is unresolved. Avoid a general rule about whether numbers or dates must change: consult the issuer’s guidance for the specific service.

### Hold a physical conflict without erasing it

If two sealed packets claim the same report, hold the affected identities from saleable stock under your receiving procedure. Record which packets are involved, where they are, who handed them over, and which supplier or internal record made each claim. Compare the submitted reports and receiving evidence first. Then use the company’s authorized process to have a suitably qualified person compare the physical material with the report or arrange issuer follow-up. Do not reassign a tag because a single field looks similar. Do not delete the second entry as though the packet never arrived. The hold should protect stock accuracy, not hide evidence.

Use the laboratory’s own channels, such as [GIA Report Check](https://my.gia.edu/report-check-landing), [IGI Verify Your Report](https://www.igi.org/Verify-Your-Report/) and [My HRD](https://my.hrdantwerp.com/). A matching result confirms there is a report record under that reference, not that the packet you received contains the described stone. [GIA has documented genuine report numbers copied onto different stones](https://www.gia.edu/gia-news-press/gia-counters-counterfeit-inscriptions). An inscription or a PDF that carries the right digits is therefore not sufficient to clear a conflict. Ask the named reviewer to record which evidence supported the decision and leave the hold in place if the physical identity cannot be established. Do not assume the dispute is fraud simply because two claims disagree.

## Apply the same rules to spreadsheets, entry screens and feeds

Use a preview or staged import where possible. Check that issuer and report fields survived as text, that the site or stock scope is correct, and that the imported row describes an offer, movement or physically received item. Then compare both within the file and against the relevant stock history. Produce separate results: new stock, evidence linked to existing stock, confirmed replay and unresolved conflict. Keep the disposition count in the import log. Before approving a batch, reconcile the number of incoming lines to those outcomes; an unresolved line is accounted for without becoming available.

The same gate belongs on manual entry. A buyer may type a report number from an incoming envelope while another person imports a supplier file containing it. Both can see an empty search result if they check before either saves. Ask what the system does at the point of saving under concurrent writes, not just whether the typing screen displays a warning. The desired result is that two available master records are not silently created for one report whose conflict is unresolved. Demonstrate this with synthetic inputs and follow each resulting record to its import status and review owner. Do not assume that a spreadsheet warning or front-end scan catches every path.

Create a small queue with the raw issuer and report number, canonical comparison fields, packet and stock IDs, source, status, reviewer and timestamp. A missing issuer is not automatically GIA because the supplier usually sends GIA stones. A value like 11842 may or may not refer to 0011842. Identify the report from credible evidence and document any correction. If a legacy collision is resolved as duplicate data for one stone, retain the superseded ID as historical, redirect linked movements using the approved process, and record why. Never erase purchase or memo history to improve a clean-up report.

## Test the test, not just the import button

Put the four receiving cases in your proof-of-concept. Use one synthetic batch, then repeat the same file and confirm no increment in stock. Feed the confirmed version update and examine what a colleague sees in the quote or export versus the internal history. Test the cross-lab digits case to ensure the system does not compare just a number. Finish with the two-packet conflict and verify that a sales user cannot inadvertently present disputed stock under the policy you intend to implement. Test another path such as manual entry or your supplier feed, and confirm the correct owner receives the unresolved issue.

[Carat Logic Diamond Inventory](/features/diamond-inventory) documents CSV column mapping, recording GIA, IGI and HRD report details with the stock, and configurable stock labels that can show both internal ID and report number. Its [inventory overview](/inventory) describes searching by certificate information. Treat automatic duplicate blocking, how concurrent writes behave, report version controls, exceptions, feed handling and lab verification as questions for your actual configuration. In a [Carat Logic demo](/contact-us?tab=demo), ask to run these cases end-to-end, including a held item and its release decision. You want to know where a discrepancy is visible, who can clear it, and what evidence survives after the decision.

## Frequently asked questions

### Should a diamond report number be the stock ID?

No. Use a stable internal ID for the physical diamond. Record the issuing lab and report reference separately so a change to a document does not change the stone’s inventory identity.

### Can I delete duplicate numbers from a spreadsheet before importing?

First determine what each row represents. Deleting repeated digits without issuer or source context may remove legitimate documentation, a separate lab reference or evidence of a physical conflict. Preserve the input and log dispositions.

### What if a supplier sends the same file twice?

Check the original source keys and receiving evidence. A confirmed replay adds no stock and should have an outcome in the import log.

### What if two laboratories use the same digits in my test data?

Compare lab-qualified references rather than digits alone. The separate physical receiving evidence still matters. The hypothetical overlap is a data test, not a statement of actual issuer numbering formats.

### What if the report number has lost its zeros?

Return to a reliable source rather than padding the value. Configure the import to read that field as text. Excel display formatting cannot reconstruct original digits that the file no longer contains.

### Can a diamond have both an original and a later report on file?

Yes, you can keep linked historical documents for the same confirmed physical diamond. Mark the current version according to issuer evidence and do not increment stock merely because more documents exist.

### Does an official online match prove the stone is correct?

No. It verifies report information in the issuer’s system. Establish the relationship between that report and the physical stone through your receiving and professional review process.

### What if the number is missing but the stone has arrived?

Give the packet a traceable receiving reference and follow your policy for incomplete evidence. Do not invent a report number, use a shared placeholder as though it were genuine, or represent the stone as having a verified report.

### Can two suppliers use one report reference for separate offers?

Yes, supplier offers may mention the same stone. Keep the offers separate from physical inventory and investigate before claiming both are independent units. Preserve supplier provenance and availability separately.

### What if two colleagues try to add the same report at the same time?

Test this explicitly across your normal routes. Simultaneous inputs should not create two independently available stones with an unresolved conflict. Look for a review outcome and an audit trail, not just a warning on one screen.

### How should I close a duplicate-number exception?

Record what repeated, what evidence links the claim to the right physical stock, what you changed, and who approved it. If the identity still cannot be established, keep the exception open rather than forcing a clean count.
