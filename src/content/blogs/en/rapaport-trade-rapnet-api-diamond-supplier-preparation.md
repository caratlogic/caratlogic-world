## Summary

Prepare a reliable inventory export, a mapping to current Rapaport Trade fields, an approved pricing rule, and a way to verify what actually appears in listings. Start with a small approved selection and compare the expected results with the receiving view before expanding. Keep account permissions and the controlled update procedure separate from the stock spreadsheet. Do not assume that an API upload behaves like file upload, or that a successful transfer means every stone was listed with the intended price and status.

## Confirm what you are connecting

Rapaport Trade, formerly RapNet, describes several ways for members to upload diamonds in its [official upload guide](https://help.rapaport.com/en/articles/2982445-guide-to-uploading-diamonds-on-rapaport-trade-formerly-rapnet). Those routes include manual, file-based, and API options. The business decision comes first: are you preparing your company’s diamond listings for upload, or using a service that retrieves inventory for display elsewhere? Those are different workflows. Your developer needs to know which one is in scope before choosing a document or interpreting a field.

For suppliers with a managed stock system, agree which records are eligible to leave it and who can authorize them. Then decide which changes should be reflected on the marketplace. A seller can need to publish a new diamond, change a commercial value, refresh an existing listing, or remove a no-longer-available item. A flow that only adds records may feel successful until the first sale through another channel leaves an incorrect offer visible. Test the whole listing life cycle, not just the first upload.

Separate a pilot from the production rollout. Use synthetic records for offline mapping tests and a provider-approved test option if one is available. For any test on an actual account, use only stock the account owner has authorized for that purpose and follow the provider’s instructions. Do not invent certificates, create fake commercial offers, or assume that a listing is private because it was intended as a test. Make sure the sales and inventory teams understand the pilot's scope.

## Prepare the stock file and verify the accepted values

Start with stable supplier stock IDs and the description you can substantiate for each stone. Check whether the same ID was reused, duplicated across layouts, or changed when the stock moved. Keep any marketplace listing reference as a separate mapping. That lets the team trace one internal record to the expected receiving listing without relying only on shape, grade, or weight. A report number is still an evidence reference, not a replacement for your stock identifier.

Rapaport Trade’s [recognized fields and values](https://help.rapaport.com/en/articles/5469769-rapaport-trade-formerly-rapnet-diamond-fields-values) explain that missing mandatory data can prevent a listing from uploading and unsupported fields or values do not appear in the diamond details. Requirements depend on the relevant stone and field. Check the current documentation for the route you use rather than assuming that every diamond type has the same mandatory fields. A local spreadsheet can contain valid terms for your business without those terms being valid inputs for the receiving system.

Create a short field map with the internal source, meaning, accepted destination value, and rule for a missing or invalid entry. Include the stock reference, accepted shape, carat quantity, applicable color and clarity, relevant treatment disclosure, pricing fields, and any authorized report details. Confirm the laboratory and report number for the stone concerned. If a value is unknown or not applicable, use the receiving rules for that condition. Do not manufacture a grade or move information into a different field simply to pass validation.

Revisit the map if you distribute more than one category of stock. An accepted sample of white diamonds does not prove the mapping works for fancy color stones, treated goods, or parcels. Use the provider’s [grading, source, location, and GIA guidance](https://help.rapaport.com/en/articles/4683191-diamond-listing-requirements-grading-source-location-gia) for the relevant circumstances. Separate buyer-facing comments from internal housekeeping notes. Check that a free-text field does not carry supplier costs, names, or unrelated commercial information.

## Get pricing units right before uploading

Check whether an input means price per carat, the price of the whole diamond, or a discount reference. A row can be formatted correctly and still publish the wrong figure if the units have been reversed. Write the unit into your internal field map and include it in the expected outcome of the test. Do not manually copy a whole-stone quote into a per-carat field, even if the numbers happen to coincide on a one-carat example.

The official upload guide documents pricing conditions for white diamonds and describes the use of a per-carat amount or a discount for some listings. It also says that if both the discount and the per-carat price are entered, the per-carat price takes precedence. Check the specific conventions of the route and fields you use. Keep any additional price variants distinct rather than treating them as aliases. If the account uses a different calculation or pricing policy internally, reconcile that difference before approving the external offer.

Fictional case RAP-059 uses D-059, a natural white round diamond of 1.25 ct with G color and VS1 clarity. The approved listing price is USD 4,000 per carat. Multiplying by 1.25 gives USD 5,000 for the whole stone before any additional charges. Entering USD 5,000 as the per-carat amount would imply USD 6,250 for that same weight. Reconcile both the source field and the resulting view so the difference is caught before the result is relied on.

| **Value in RAP-059** | **Amount** | **Role in the check** |
|---|---|---|
| Weight | 1.25 ct | Stock attribute for D-059 |
| Authorized per-carat price | USD 4,000/ct | Amount intended for the relevant per-carat field |
| Derived whole-stone amount | USD 5,000 | Sanity check before additional charges |
| Incorrect result at USD 5,000/ct | USD 6,250 | Example of the unit mapping error |

Have a second reviewer independently check the multiplication, the currency, and the actual market-facing figure. Use at least one test stone whose weight is not exactly one carat, otherwise the two amounts can be identical and the mistake invisible. If your team uses a discount instead, verify the destination's display and the reference that applies to that example. This article does not set a market value or suggest which price a supplier should offer.

## Separate account management from inventory preparation

The provider’s [API and SDK guidance](https://help.rapaport.com/en/articles/4465470-rapaport-apis-and-sdk-packages) describes separate approaches for uploading diamonds and for other uses of Rapaport data. Follow the current official instructions for the authorized connection. The account administrator should confirm the applicable access, supported route, and staff responsibilities. Do not share the account holder’s ordinary sign-in with the programmer. Handle any approved access material through the organization's established process, not through stock files, email attachments, or article examples.

Record who owns the source mapping, who can approve a listing, and who checks the receiving view. They may not be the same person. Someone can be qualified to correct a format error without being allowed to approve a new price. An account administrator can authorize the connection without being responsible for validating a stone’s report information. Assign those decisions explicitly so a technical success does not replace a necessary commercial review.

Clarify how the team stops the integration or narrows its scope if the pilot shows an error. Keep a contact inside the business for unresolved listings and use the official supplier support route when you need help with provider-specific behavior. A controlled correction is much easier when the team knows which system owns the status and who can verify that an update has been reflected.

## Distinguish add/update, refresh, and removal

Rapaport’s upload guidance documents file workflows that can add or update selected inventory or replace an entire file scope. Do not infer that every API route follows the same mode or treats a missing row the same way. An importer that only updates existing rows will leave an omitted listing unchanged; a replacement flow can have wider consequences. Confirm the actual provider documentation and test the expected result with approved scope before trusting either behavior.

Use clear test cases for an eligible available stone, a held item, and a withdrawn item. Verify how each one should appear or be excluded in the receiving view. Do not use the word “sold” as a synonym for any unavailable state. A hold generally limits sales availability but does not establish a completed sale. Define which business event results in prompt removal of a sold item. The people checking the listings should know how to contact the inventory owner if the two states disagree.

The official guide describes a refresh expectation and calls for prompt removal of sold listings. Check the rule and method currently applicable to the account rather than relying on a remembered interval or an earlier file setup. A refresh that quietly resends stale data is not the same as confirming the stock remains offerable. Where a stock file is built from changing inventory, record when the source was extracted and what remains outside the exchange.

## Reconcile what reached the marketplace

Save an approved internal view of what the pilot was supposed to publish. Compare it with the upload outcome and the actual authorized marketplace listing. Include accepted values, missing data, declined rows, and anything already visible that should now be removed. A single “completed” indicator does not explain whether D-059 is active at the intended price, whether the report was included, or whether an unrelated listing changed. Keep evidence tied to the stock ID and the receiving reference.

Verify a rejection as carefully as acceptance. Pick a record with missing or unmapped required data in offline testing. Confirm that it is flagged for review rather than silently substituted. Then fix the source and check the resulting record through the approved process. Give the inventory team a clear way to see which records still need attention. If the marketplace or route provides a report, understand what it confirms and when a separate listing check remains necessary.

Review the repeat run. Send only what the approved process allows and see whether a previously accepted stone remains a single correctly mapped listing. Check a commercial update and an appropriately withdrawn record. Compare two snapshots taken at identifiable times so the team can distinguish delays from an incorrect status or a wrong item mapping. Reconcile discrepancies with the system of record rather than fixing a display on one screen with no plan for the next update.

Test the publishing process from the perspective of the person who will operate it when the developer is not available. They should know how to identify the last approved batch, recognize a price-unit mismatch, and verify that the intended stock was the only scope changed. Record which fields were checked and who approved the next expansion. This handoff is especially important when another team manages quotes and could act on an old marketplace view. A concise handover document and one repeat test provide better protection than a folder of successful screenshots with no explanation.

Keep a copy of the field map with the actual versions and dates used in the pilot. If the provider updates its guidance, compare the affected rules against the exact fields your supplier uses. A name may change without a change in meaning; a revised price or treatment rule can materially change whether a row should be released. Run the affected test cases again before widening the scope of the next sync.

## Verify the documented Carat Logic workflow

The [Carat Logic homepage](/) describes sending stock to Rapaport Trade and bringing marketplace updates back. Its [Diamond Inventory page](/features/diamond-inventory) describes diamond attributes, certificates, sales availability, and related pricing reference functions. These product pages do not establish the exact API fields, account eligibility, orchestration, or error behavior for a particular connection. Ask to see the actual supported workflow and compare it against the current marketplace instructions for your account.

For a [Carat Logic demo](/contact-us?tab=demo), bring an anonymized mapping and an example like D-059. Ask to see where the unit is configured, how the data reaches the receiving view, and what happens when the stock becomes unavailable or fails a validation check. Confirm which actions the connector supports, which still need review, and what evidence the operator can use to reconcile them. Leave with a pilot decision rather than a promise that all existing spreadsheets can be sent without changes.

## Frequently asked questions

### Is Rapaport Trade the same marketplace previously called RapNet?

Yes. The current help center refers to Rapaport Trade as formerly RapNet. Use the provider’s current guides when checking an older reference.

### Is supplier upload the same as Instant Inventory?

No. Sending and maintaining your own listings is a different job from using a feed or display workflow. Verify the approved product and documentation for the intended use.

### Which fields should I map first?

Begin with stable stock identity, applicable diamond attributes, approved pricing and availability, and the required report or treatment details where relevant. Check current mandatory fields for your route.

### What if a mandatory value is missing?

Keep the item out of the approved release until it is corrected or the provider’s rules allow a defined alternative. Do not guess a grade or price.

### How much does D-059 cost at USD 4,000 per carat?

At 1.25 ct it corresponds to USD 5,000 for the whole stone before any additional charges. USD 5,000 is not the per-carat input in this example.

### What if the file contains both a discount and a per-carat price?

The published upload guide says the per-carat value takes precedence. Confirm the relevant fields and check the actual result before release.

### Should programmers get the account owner’s sign-in?

No. The account administrator should use the provider’s authorized setup and share only what the approved connection requires through a suitable secure process.

### Can I apply a file replacement rule to every API upload?

No. File options do not establish API semantics. Verify the operation and scope against the current official documentation for the intended route.

### How do I know a sold stone has been removed?

Check the authoritative stock status and the actual authorized receiving view. An update sent or accepted is not proof that the old offer is no longer active.

### When is a pilot ready to expand?

When the team has checked approved fields and units, accepted and rejected test records, status updates and withdrawal, and the authorized listing view and repeat run.
