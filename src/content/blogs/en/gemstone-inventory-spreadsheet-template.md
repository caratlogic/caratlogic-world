## Summary

Build your gemstone inventory spreadsheet around one row per stock unit: an individual stone, a parcel or a matched pair you handle as a single unit. Give each row its own ID, record the number of pieces and total carats separately, and give ownership, physical custody and availability their own columns. A sapphire can belong to you while a buyer has it on memo. A supplier’s pair can be in your safe without being yours to sell. The four practice rows below let you test both cases in Excel before entering real stock.

## What the spreadsheet needs to answer

A buyer calls about a sapphire while someone in accounts asks how much stock the business owns. Both people might open the same workbook, but they should see different figures. Sales needs to know what can be offered right now. Accounts needs to identify active owned stock, including goods temporarily out with a customer. The person opening the safe needs the list of goods expected at that location, regardless of who owns them. A single column called “In stock” cannot reliably answer all three questions.

The template below is for dealers handling loose colored stones rather than finished jewelry, ring sizes or metal weights. You can use it for goods you sell piece by piece, lots sold intact, or pairs quoted together. What matters is deciding which unit can move independently. A pair that must stay together counts as one stock record and two physical pieces. If the pair is formally separated, retire the parent as a countable unit before activating each member as a separate record. Do not count the intact pair alongside its two members.

This is an editable starter you assemble in Excel, not a downloadable workbook or a software import specification. It deliberately separates the columns needed for day-to-day decisions from the optional fields you may add later. Try it with the example first. If your team disagrees about what gets counted in any of the four totals, fix the definition before expanding the sheet.

## Copy the four-row sample into Excel

Create a sheet named Stock. Paste the three tables into cells A1, E1 and I1 respectively, keeping the sample rows in their printed order. Do not sort one block separately. The tables form a single register across columns A through L. If your clipboard puts the content in one column, use Excel’s text import or enter the headers and four test rows manually. Format the first two columns as text before adding IDs, and total carats as numbers. Blank parent cells mean the item has no recorded parent. Preserve the zeros after the decimal for display if that is useful to your team, but do not enter “ct” in the cells you want to sum.

| **Stock ID** | **Parent ID** | **Unit type** | **Record status** |
|---|---|---|---|
| P-120 |  | Parcel | Retired |
| P-121 | P-120 | Parcel | Active |
| S-122 | P-120 | Single | Active |
| PAIR-123 |  | Matched pair | Active |

| **Gem variety** | **Pieces** | **Total carats** | **Ownership** |
|---|---|---|---|
| Blue sapphire | 6 | 7.80 | Owned |
| Blue sapphire | 5 | 6.50 | Owned |
| Blue sapphire | 1 | 1.30 | Owned |
| Blue sapphire | 2 | 2.00 | Supplier |

| **Custody** | **Location or custodian** | **Availability** | **Memo reference** |
|---|---|---|---|
| Historical | Split record only | Not offerable |  |
| On site | Safe A | Offerable |  |
| Off site | Buyer A | On outgoing memo | M-124 |
| On site | Safe A | Inspection only | M-125 |

The original parcel, P-120, is six sapphires weighing 7.80 carats in total. The dealer splits out a 1.30-carat stone, records it as S-122, and creates P-121 for the five remaining stones. Both active records link back to the same source parcel. Buyer A receives S-122 on outgoing memo, so the dealer still owns it but cannot offer it to someone else under the rules in this example. Separately, a supplier sends the matched pair PAIR-123 for inspection only. The two stones are in Safe A, but their terms do not authorize an offer and treatment evidence is pending. The pair stays out of both the owned and offerable totals.

The numbers also show why it matters whether a carat field records a total or an individual weight. P-121’s 6.50 carats describe the entire remainder, not each of its five stones. If a buyer needs the weight of every stone, link an individual measurement list to P-121. Do not divide the parcel’s total by five and present the result as a measured weight. CIBJO’s trade guidance distinguishes individual and total weights; keep that distinction in the register as well as the sales description.

## Calculate four totals, not one

Use F for pieces and G for carats. In the sample, active rows are identified by column D. Add a second condition to count only Owned in H, On site in I, or Offerable in K. The fourth figure follows the dealer’s particular release rules, including paperwork, condition and rights to offer the goods. In another business, a supplier may give written authorization to offer some memo items. Do not copy the inspection-only case as a universal rule about every memo arrangement.

| **View** | **Pieces** | **Carats** | **What it includes** |
|---|---|---|---|
| Active records | 8 | 9.80 | Remainder, single and pair |
| Owned stock | 6 | 7.80 | Remainder and outgoing single |
| Physically on site | 7 | 8.50 | Remainder and supplier pair |
| Available to offer | 5 | 6.50 | Remainder only |

For example, enter =SUMIFS(G2:G5,D2:D5,"Active",I2:I5,"On site") outside the input area to get 8.50 carats physically on site. Substitute F2:F5 for the first range to get seven pieces. For the owned and offerable figures, substitute the appropriate column and value for the I range and “On site” criterion. For the active figure, remove that second criterion pair. The formula uses English Excel names and commas. In the live workbook, turn the register into an Excel Table and reference the full table columns so new records are included. Keep the compact four-row range only for this test.

A plain sum across all four rows gives 14 pieces and 17.60 carats. That does not mean anything was received twice: the workbook counted the retired original as well as its active children. Check for that error explicitly when you keep old parcels for traceability. Then add a test record at the bottom of your live table and confirm the figures change only where expected. If a new row does not affect any total, a fixed range or an unrecognized status value may be the problem.

### Run the return-on-hold test

Now suppose Buyer A returns S-122. Record receipt against M-124 in a movements sheet. Change custody to On site and the location to Safe A, but set availability to Hold until someone checks the returned stone and releases it. The owned total remains six pieces and 7.80 carats. On-site stock rises to eight pieces and 9.80 carats. Offerable stock stays at five pieces and 6.50 carats during the hold. After the authorized release, it rises to six pieces and 7.80 carats. The active total never changes in this test.

Run the test with a second colleague. One person changes the record; the other explains the resulting totals without being told what happened. If they cannot tell a physical return from a sales release, relabel the columns and write down who may change each field. Use the mistake to improve the sheet before involving real inventory.

## Add the evidence and money fields

The twelve core columns make the sample count correctly. They do not describe everything a buyer needs or everything a dealer has to verify. Extend the register with the following fields rather than packing them into a single Notes cell. A colleague should be able to filter for missing evidence without having to read a paragraph per stone.

| **Field group** | **Suggested fields** | **When it matters** |
|---|---|---|
| Description | Species or variety, shape, color, dimensions, individual weights or measurement link | When a buyer needs a matched set, a particular cut or a stone that fits a mount |
| Treatment | Treatment statement, evidence type, document reference, verification date | Before approving the description for an offer |
| Origin | Geographic origin statement, evidence type, report reference | When origin is part of the offer; do not assume a supplier location is stone origin |
| Reports | Issuer, report ID, report link, record match check | When distinguishing identities, checking revised paperwork or answering a buyer |
| Memos | Direction, reference, counterparty, due date, permitted action | When goods move for inspection, approval or an agreed offer |
| Commercial | Owned cost and currency, offer price and currency, memo value and currency | When your stock, proposed sale and goods under someone else’s terms need distinct figures |

For treatment, a supplier’s written declaration and a lab’s findings are different kinds of evidence. Store the supplier statement as such, with its reference, and the lab wording as a separate source. A blank cell, an unknown status and a lab report giving no indications of a specific treatment are not interchangeable. A person who copies a blank into a listing must not turn it into “untreated.” A row can remain on hold until the responsible person has reviewed the evidence and approved precise buyer-facing wording. CIBJO also recommends obtaining accurate written descriptions from suppliers and making treatment disclosure clear. Treat its guidance as a trade reference, not as a substitute for obligations applicable to your particular sale.

Use the same discipline with origin. GIA separates colored stone identification from identification and origin services; an origin opinion may be available for eligible gem varieties when determination is possible. Record what the cited report actually says, and leave an unconfirmed assertion unconfirmed. A geographic origin opinion is not a complete chain of custody. Use “report” for the laboratory document and keep its reference as text so a leading zero survives import. A lab report number is not the dealer’s internal stock ID: the two identifiers answer different questions.

For money, keep amount and currency in different columns. An internal acquisition cost, a buyer-facing offer and a supplier’s agreed memo value are not three versions of the same amount. If PAIR-123 carries a return or memo value, log it under the memo agreement without treating it as owned acquisition cost. Decide what a valuation view includes and which date or conversion basis it uses before adding different currencies. The four operational totals above are deliberately about pieces and carats, not an accounting valuation.

## Keep the history and the buyer export separate

A practical workbook can start with three sheets: Stock, Movements and Checks. Stock is the current state. Movements is an append-only working log where possible, with event date, event type, stock ID, piece and carat change if applicable, origin and destination, related document, and the initials or account of the person making the entry. Checks holds the four figures and a short exception list. Add an Offers register if there are multiple dated offers for the same goods; overwriting one price in Stock should not erase a quote already sent.

Take a split, a memo return and a change of price as three different events. A split changes which inventory records are active and creates a parent-child relationship. A return can change custody without changing physical identity or number of pieces owned. A price revision changes what you quote, not the previous movement. When an exception is corrected, add a reason and reference so that the next reviewer can distinguish a counting adjustment from a commercial decision.

For a buyer file, make a new export using an approved list of columns. Start with stock ID, buyer-facing description, number of pieces, the right weight measures, agreed disclosure wording, permitted report references, agreed price and currency if quoted, and the date the selection was prepared. Filter for offerable records, then inspect the exported file itself before sending. Do not share a copy of the whole workbook with confidential columns hidden. It may still contain their values, working notes, other sheets or links. Keep internal cost, supplier references, memo deadlines and customer identities out unless a particular document requires them and sharing is authorized.

## Set up a ten-minute handover check

Create dropdowns for record status, ownership, custody and availability so that most edits use standard labels. Protect formula cells from ordinary editing and store the master in a controlled location. When data comes from another workbook, run a review after pasting. Check for duplicate stock IDs, parent IDs that do not exist, records with zero or negative pieces, missing numeric carats, an off-site memo record without a reference, and retired rows still counted as active. Review the next incoming or outgoing due dates from the agreements, rather than guessing a due date when one is missing.

Do a small reconciliation before trusting a new workbook. Pick five stock units from the physical stock and match them to the register. Then pick five records from the register and find either the goods or the documented custodian. Those checks work in opposite directions: the first catches received goods missing from the sheet, and the second catches rows that are no longer represented by goods at the stated location. Finally, test that P-120 is excluded while its children remain visible. A workbook that passes a clean test on paper still needs someone assigned to investigate exceptions.

When several colleagues frequently work on the same goods, use one of your real examples to assess how a more structured workflow would help. Bring an anonymized parcel, an outgoing memo and an incoming memo to a [Carat Logic demo](/contact-us?tab=demo). Ask to see how an individual stone, parcel or matched pair can sit in gemstone inventory, and how the two memo directions are recorded. Ask which of your fields can be carried forward and how they should be mapped before submitting any live workbook. This template gives you a concrete set of records and correct totals to compare against.

## Frequently asked questions

### What is the minimum information in a gemstone inventory spreadsheet?

Start with an internal stock ID, unit type, record status, gem variety, piece count, total carats, ownership, custody, location and availability. Add a parent ID for traceable splits and a memo reference whenever terms affect where the goods are or what you can do with them. Add disclosure evidence before publishing the row externally.

### Can I use one row for a pair?

Yes, if the pair is received, offered and moved together. Give it one stock ID, put two in the pieces column and enter the pair’s combined carat weight. Keep identified measurements for each member separately if they matter for matching, without counting both members as additional active stock.

### How do I log a partial parcel sale?

Use a documented stock movement and preserve the relationship to the original lot. If a parcel is split into new units, the active remainder and any active extracted piece replace the retired parent in totals. Retain the retired record for history; do not add its original weight to its children.

### Is stock with a buyer on memo excluded from inventory?

Not necessarily. In this example the dealer owns the stone on outgoing memo, so it stays in the active owned figure. It is not on site or offerable to another buyer under the sample rules. Record the actual agreement rather than treating every memo as having the same ownership or sale terms.

### Do I count supplier stock in my safe?

Count it in physical custody if the item is expected at that site, and use a separate owner filter for the owned view. Check the agreement before treating supplier goods as available to offer. Some goods are there only for inspection.

### What happens when a memo item is returned?

Update the movement history and the item’s custody. Check its condition and paperwork before making it offerable again. In the sample, location changes immediately; the quote-ready total stays unchanged until release.

### Should I enter carats in the same field as the piece count?

No. One field should count physical pieces and another should hold numeric total carats. Keep individual weights in separate fields or a linked list. Write the unit in the column header instead of appending it to each number.

### Can the stock ID be the same as the report number?

Use an independent stock ID. Some stones have no report, and a dealer may retain several document references for one stone. Preserve report identifiers as text and pair them with the issuer and a source link.

### What should I enter when a gemstone’s treatment or origin is unknown?

Enter an explicit unknown or pending status and record what has been requested. Do not turn missing information into an affirmative treatment or origin claim. If information is part of the offer, release only the statement supported by the relevant evidence.

### How do I share the sheet safely with a buyer?

Export a new file with approved columns and only the intended selection, then open the exported file to check it. Do not rely on hidden columns to protect sensitive fields. The buyer version should still carry the relevant disclosure, description and correct weights.

### Is the sample a Carat Logic import template?

No. It is a worksheet model for getting dealer data into a consistent shape. Confirm supported fields and the actual import process with Carat Logic before preparing a live migration.
