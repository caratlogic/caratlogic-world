## Summary

Divide the diamond’s offer price per carat by the applicable Rap reference price per carat, subtract one and multiply by 100. In the signed convention used here, a result of −20% means 20% below the reference; a positive result is a premium. The same formula works with two comparable total prices, but not with a total on one side and a per-carat amount on the other. Back % describes a comparison with a benchmark. It does not tell you the diamond’s inventory cost, transaction price, or profit.

## Start with the right stone and the right number

Back % is useful only if the reference belongs to the stone you are discussing. Before doing any arithmetic, confirm the inventory ID, weight, shape, colour, clarity and the applicable reference category. Check the edition or timestamp too. A colleague who calculated Back % yesterday may have used a different edition. You cannot resolve the discrepancy by picking whichever percentage looks better or by assuming the current benchmark is the one used in an earlier negotiation.

Read the source’s eligibility and pricing terms. [Rapaport’s price-list guide](https://help.rapaport.com/en/articles/2982406-how-to-access-and-read-the-rapaport-price-list) explains that its benchmark reflects specified cash asking prices for qualifying stones; it is not a register of completed transactions. Do not automatically apply a published reference to stones outside its coverage, such as a category for which the issuer does not supply a comparable reference. Comparisons can also become less useful when terms differ: a price quoted for immediate payment is not necessarily equivalent to a memo or credit offer even for the same stone. Establish what the source and the quoted terms mean before interpreting the number.

The terms “Rap price” and “asking price” can be used loosely in conversation. Write down the exact source and edition for the reference, and label the offer price as your own or the counterparty’s. A platform average of live listings is not automatically the same benchmark as a Rapaport Price List entry. When sharing an internal comparison, give the reader enough detail to identify the source they are expected to use without reproducing any subscription data that should not be shared.

## Calculate the signed percentage

**Signed Back % = (offer price per carat ÷ reference price per carat − 1) × 100.** The difference is expressed relative to the reference, not relative to the offer. If both figures are comparable, positive and already in the same currency, the calculation is direct. A negative value means below reference, zero means at reference, and a positive value means above reference.

Trade shorthand can be ambiguous if it is not paired with the convention. You may hear “20 back” for a price 20% below the reference. In a signed field this article would record −20%. Someone giving the size of the discount as a positive percentage might record 20 and label it “20% below”. The words are consistent with the signed result, but a spreadsheet can misread the magnitude as a premium if it expects a sign. State which convention you use, especially when importing data or sending a quote to another business.

To calculate the offer from a signed percentage, multiply the reference by one plus the percentage as a decimal. For example, −20% becomes −0.20; multiplying the reference by 0.80 gives the offer. A premium of 5% instead uses a multiplier of 1.05. Keep sufficient precision until the final display and verify the actual monetary figure if a quote is based on a rounded percentage. Rounding an informational field is not the same as authorising a different price.

## Worked example: a fictional 1.20 ct diamond

RAP-046 is a fictional 1.20 ct stone for which the team has confirmed that a hypothetical USD 6,000 per carat reference is applicable. The actual offer in the example is USD 4,800 per carat. These are teaching figures, not values from a Rap table or market quotations. Assume both amounts use a compatible price and currency basis.

| **Item** | **Per carat** | **Total for 1.20 ct** |
|---|---|---|
| Hypothetical reference | USD 6,000 | USD 7,200 |
| Offer | USD 4,800 | USD 5,760 |

Divide USD 4,800 by USD 6,000. The result is 0.80, or 80% of the reference. Subtract one and multiply by 100 to obtain −20%. With the same weight applied on both sides, USD 5,760 divided by USD 7,200 also gives 0.80. If the sales screen shows both the signed percentage and the total, those are two useful cross-checks on the same quote.

Now consider a common import mistake. Dividing the USD 5,760 total by the USD 6,000 per-carat reference produces 0.96 and an apparent −4%. The arithmetic is fine but the comparison is invalid because the units differ. If the shop has only a total price and the certified or authorised quoting weight, convert the total to a per-carat amount first, or multiply the reference per carat by the same weight. A tidy result with a percent sign is not evidence that the numbers were comparable.

If the stock list is in dollars but an offer is in another currency, retain the original figures and specify the rate and date used for comparison. Do not publish a signed number that came from dividing unlike currencies. Keep money that belongs to a service, tax, insurance or a bundled accessory out of the comparison where those items are not included in the benchmark basis. If you cannot reliably separate them, mark the comparison as not available on that basis rather than implying false precision.

## Why Back % can change without a change in price

Suppose a later hypothetical edition raises the reference for RAP-046 from USD 6,000 to USD 6,400 per carat. The dealer leaves the offer at USD 4,800 per carat. The new result is 4,800 ÷ 6,400 − 1 = −0.25, or −25%. The relative gap is wider, but the buyer still sees the same USD 4,800 per carat, or USD 5,760 total. Do not interpret the five-percentage-point change as a price reduction or a new sales concession.

The reverse can happen too. If the agreement was to keep the price at 20% below the latest reference and the new reference is USD 6,400 per carat, the illustrative offer would become USD 5,120 per carat. That is a change in money, even though the percentage stays the same. Decide before updating the record whether the authorised quote fixes the amount or fixes a rule tied to a stated reference. Do not update a quote the buyer already received without checking its terms and the policy for revisions.

[Rapaport Trade’s guidance on price-list updates](https://help.rapaport.com/en/articles/4095034-what-happens-to-my-diamond-inventory-when-the-rapaport-price-list-changes) describes how that platform recalculates the comparison percentage while retaining the price per carat. That is a platform-specific example, not a guarantee that an export, another marketplace or your own system behaves the same way. Pick one record as authoritative for the agreed offer and verify what recalculates if the reference changes. Record the prior values if you will later need to reproduce the original quote.

## Check field conventions before importing or exporting

A displayed percentage, a signed scalar and a signed decimal fraction are not interchangeable. The same commercial meaning can appear as −20%, −20 or −0.20, depending on what a field expects. [Rapaport Trade’s accepted field guidance](https://help.rapaport.com/en/articles/5469769-rapaport-trade-formerly-rapnet-diamond-fields-values) describes its own import convention and explains the precedence of per-carat price if both price and percentage are supplied. A field in a different tool can use a different representation or precedence. Always check the documentation for that interface and confirm with a small authorised sample before relying on a large upload.

Include two deliberate checks. First, try a known discount and confirm that it displays below, not above, the benchmark. Second, compare the implied total with per-carat price multiplied by the actual weight. A misplaced scale can turn −0.20 into −0.20% or −2,000%, and an incorrect unit can yield a subtler but still wrong value. If you see both an uploaded amount and a calculated result in an export, find out which one will appear to the buyer before assuming they agree.

In a reconciliation sheet, keep the input values separate so errors do not disappear into a formula. Useful fields include inventory ID, relevant grades and classification, weight, quote currency, date and edition of the reference, unit of the source figure, offered amount and its unit, the applied conversion if needed, and the calculated result. Add an override reason where local policy allows overrides. This lets an authorised reviewer reproduce a comparison or report that it cannot be verified from existing evidence.

## Keep the benchmark out of unrelated decisions

A signed Back % can support a discussion about how a diamond was priced relative to a trade reference. It does not say what the seller paid for the stone or what a customer will eventually pay. Two stones at −20% can have different costs and cash outcomes. Equally, a stone above the reference may not support the expected margin once other costs are considered. Use the supported cost, actual terms and approved price floor for any commercial approval. Use an invoice and related adjustments for actual sale analysis.

Do not calculate a percentage when the reference is missing or zero. Leave the result unavailable, and keep a reason such as missing edition, unsupported category or unresolved currency. Reporting 0% instead would imply parity. If the underlying stone’s grading report or category has changed, recheck the source row and store when the comparison was revised. Treat a movement into a different classification as a change in reference basis, not solely as a movement of the underlying benchmark.

[Carat Logic’s diamond inventory page](/features/diamond-inventory) describes Rap price lookup, Back % and total valuation for teams using RapNet. Bring a sample with a known weight, offered price and authorised reference to a [Carat Logic demo](/contact-us?tab=demo). Ask the team to show whether the displayed amount is per carat or total, which benchmark input or edition it uses, and how an export represents the sign. If you need to preserve quoted amounts across a benchmark refresh, test that as a separate requirement rather than inferring it from the presence of a Back % field.

Make a short review routine part of quoting. Compare the reference category with the diamond record, check that the source is the right edition, and ensure both money columns describe the same unit. Test one reverse calculation from percentage to price before approving an unfamiliar export. If someone sees a surprisingly large movement, compare the prior stock characteristics, reference and offer separately. That division of evidence shows whether the movement comes from new pricing, a new reference, a revised stone classification or a simple data error.

One clean way to do a weekly review is to export the same stone twice. In the first copy, keep the reference and offer that were used when the quote was issued. In the second, compare the still-valid offer with the current authorised reference. Label the latter as an updated comparison and keep the historical quote untouched. A buyer can then be told exactly which amount still stands without being asked to interpret an internal benchmark change. A sales manager can separately decide whether the updated comparison calls for another review of the offer.

Issues around a weight band deserve special care. A small change in the recorded carat weight can affect not only the total derived from a per-carat amount but also the reference category itself. Check the supported record and the issuer's category definitions before comparing an old calculation with a new one. Use precision appropriate to that field rather than rounding the stone into another band for convenience. If the reference category changes, preserve the reason and the effective date. The two Back percentages can each be correct against their own bases even when a simple comparison would tell the wrong story.

Set a procedure for borderline cases the formula cannot resolve. For an offer covering two diamonds at one amount, for instance, the team may have to agree an allocation before calculating a per-stone Back %. If it has no supported allocation, retain the bundle quote and do not display a separate signed comparison for either stone. The missing value is information: it shows which question the team cannot answer from the current records.

## Frequently asked questions

### What does “20 back” mean for diamonds?

In the signed convention here it means the offer is 20% below the relevant reference, shown as −20%. Confirm the source and convention if a system shows only the unsigned number.

### How do I calculate Back % from price per carat?

Divide the offer per carat by the comparable reference per carat, subtract one, and multiply by 100. Use the same currency and compatible terms.

### Can I compare total prices instead?

Yes, if both totals refer to the same stone or equivalent quantity and basis. Comparing a total price directly with a per-carat reference produces an invalid result.

### How much is the RAP-046 offer in total?

USD 4,800 per carat multiplied by 1.20 ct gives USD 5,760. The fictional comparable reference totals USD 7,200, so the signed result is −20%.

### How do I convert a Back % into an offer?

Convert the signed percentage into a decimal and add it to one, then multiply by the comparable reference. A signed −20% uses a multiplier of 0.80.

### Why did the Back % change if the offer did not?

The benchmark can change. In the example, moving from USD 6,000 to USD 6,400 per carat changes the comparison from −20% to −25% at the same USD 4,800 offer.

### Does a positive Back % indicate a premium?

Yes, in this article’s signed convention it is above the reference. Match your interface’s sign and input format before sharing or uploading figures.

### What if my system expects a decimal instead of a percent?

Check the documentation and field format. For a fraction-based field, −20% is −0.20. A field expressed in percentage points may instead expect −20.

### Can I use a Back % for any diamond?

No. The reference must apply to the stone and terms being compared. Where coverage or the reference is missing, leave the percentage unavailable rather than guessing.

### Is Back % the same as profit or a negotiated discount?

No. It measures the difference from a reference. Profit involves costs and actual proceeds, while a negotiated discount is usually measured against an agreed starting quote.
