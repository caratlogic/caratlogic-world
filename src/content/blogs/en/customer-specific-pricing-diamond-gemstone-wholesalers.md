## Summary

Give each customer price agreement a clear scope: the buyer, the eligible stones or grades, the currency and unit, the minimum quantity, and the dates it applies. Use a written rule to decide what happens when more than one price is eligible. In the example below, an eligible named agreement takes precedence over a trade group price, followed by the standard wholesale price. The buyer gets the rate they qualified for, and a colleague can reproduce the result from the saved quote and price agreement.

## Start with three kinds of price

A standard wholesale price is the fallback for an eligible stock item when no more specific rule applies. A group price covers customers who share approved terms, such as a trade tier or a buying group. A customer-specific price belongs to a named account or legal buyer and applies only on the conditions the business agreed to. These three rates can coexist. The problem begins when sellers see all three in an export but have no rule for choosing among them.

A price agreement is a set of conditions, not just a number. Record the customer or group, item or specification, sales unit, currency, tax basis, minimum quantity, date range, and authorized source. Note which date determines eligibility, for example the intended quote issue date in your own policy. If an account agreement uses order acceptance or shipment date, do not assume the same rule applies to all your other prices. Keep an owner who can resolve uncertainty about the agreement.

[Microsoft’s documentation for customer price groups](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-set-up-customer-price-groups) shows how one system represents fields such as an item, a unit, a minimum quantity, dates, and a currency for group prices. It is a useful reference for what to define, not proof that another system selects the same price or uses the same defaults. Set the rules your own team can explain, then verify that your tools implement them consistently.

## Define exactly what qualifies

Gemstones need better descriptions than a generic label such as “blue sapphire.” In a price table for calibrated stones, specify the agreed material, grade, size tolerance and any attributes that make the stock equivalents for this agreement. Treatments, source disclosures, grading reports and the tolerance for matched parcels can affect the buyer’s terms. Record only the characteristics your business can verify and the buyer actually agreed to. A clean price rule does not repair a vague product definition.

A minimum quantity must refer to a stated unit. Ten eligible stones is not ten carats, ten parcels, or a shipment containing ten pieces of different grades. Write down whether quantity is measured per quote, order, shipment, or another agreed period. If the buyer can combine several orders to qualify, record that separately, including how approval is handled. If they cannot, do not silently combine a past order with today’s request to reach a threshold.

For unique loose diamonds, an item-specific quotation may be more reliable than a general group rate. Two stones with the same headline grading can still differ in cut, fluorescence, report attributes, or availability. A wholesale customer might have authorized terms for an individual inventory ID or for comparisons falling in a defined band, not for whatever diamond a salesperson considers interchangeable. Keep the agreed scope and any permitted substitute explicit when offering another stone.

## Write a rule for overlapping agreements

One workable policy is to ask, in order: Does an active named agreement match the precise legal buyer, item, currency, quantity, and date? If not, does an eligible group rule match? If not, what is the agreed standard fallback? That order is a business choice, not a general rule of law, a software default, or an instruction to give the lowest rate. An account may have negotiated a fixed price for one specification while a campaign price covers another.

Say whether concessions can stack. If an account rate replaces the trade group rate, a salesperson should not apply the group discount again to the named rate. A separately approved promotion may act differently, but authorize those exceptions explicitly. For two equally specific agreements that both appear eligible, pause the quotation and have a designated owner resolve the overlap. Do not quietly pick the newest file or the cheapest price. A buyer who accepted one version should not discover a different price when accounts issues the invoice.

Also define what happens when an agreement is missing, incomplete, expired, or inconsistent. An expired named rule can fall back to an eligible group price under the policy used below. An agreement with an unclear currency may instead need review before any quote, especially where the customer could reasonably expect that named rate. Keep a decision trace so a fallback is visible and not interpreted as a failure to honor a contract. The team should know who to consult and what evidence resolves each kind of mismatch.

## Worked example: CP-048 calibrated sapphires

A fictional gemstone wholesaler offers one approved homogeneous grade of calibrated sapphires. All prices are euros per qualifying stone, excluding tax and on the same base terms. The standard rate is EUR 200. A trade group rate is EUR 185 for at least 10 qualifying stones. Atelier A, a named legal account, has an approved EUR 175 rate for at least 20 qualifying stones from November 1 through November 30, inclusive. None of the three rates stack. Assume the group rate remains valid in each case below.

| **Quote scenario** | **Price rule used** | **Total excluding tax** |
|---|---|---|
| Atelier A, 12 qualifying stones on November 25 | Group, EUR 185 per stone | EUR 2,220 |
| Atelier A, 20 qualifying stones on November 25 | Named, EUR 175 per stone | EUR 3,500 |
| Atelier A, 20 qualifying stones on December 1 | Group after named expiry, EUR 185 per stone | EUR 3,700 |
| Atelier A, eight qualifying stones | Standard, EUR 200 per stone | EUR 1,600 |

On November 25, 12 stones meet the group threshold but not the named agreement’s quantity requirement. At 20 stones on that same date, both quantity thresholds are met and the active named price wins under the chosen order. On December 1, the original named terms have expired, so the otherwise eligible group rate applies. A customer in the same group cannot use Atelier A’s EUR 175 simply because it orders the same quantity.

If the request has 12 stones of the agreed grade and eight of an unapproved grade, that is not automatically 20 qualifying stones. Apply the terms to the eligible lines only or ask the price owner to approve a documented alternate agreement. If a customer later changes the quantity, rerun eligibility against the relevant quote version and dates. For example, do not leave a 20-stone rate on a revised 12-stone order without checking the commercial terms. If an accepted quote or return has its own protections, review them rather than assuming the team can reprice retrospectively.

## Separate commercial policy from quote workflow

First prepare the internal price decision. Match the customer and item, check the currency and unit, confirm the dates and quantity, then log the agreement ID. If the actual quote would fall below an internal floor, route that case for approved review. A valid customer rule is not by itself proof that the deal clears a cost or contribution test. Conversely, a quote may clear the floor and still be the wrong price under the buyer’s terms. Use two named checks, not one field called “approved.”

Next prepare the customer-facing quote. List the items, quantities, net unit prices, agreed terms, expiration, and any relevant conditions the buyer needs to see. Protect internal costs and other customers’ agreements. If a quote is revised, keep the original version, the changed conditions, and the rule behind the new figure. A customer may ask for a different currency, different delivery, or a substitution of stones. Verify the rate and unit agreed for the revised terms before using an earlier price unchanged.

Finally check the order or invoice separately. A transfer between tools can lose a unit, variant, date, or override even where the quote was correct. Use the accepted quote as evidence and compare the actual order lines and terms to it. Where a new field or file changes the outcome, resolve the mismatch before issuing the commercial document. Keep one source for the applicable price rule and a saved snapshot of what was actually quoted; these two records serve different needs.

## Use tests that reveal quiet pricing errors

A buyer who orders exactly the minimum quantity should get an explicit pass or fail under the written policy. Also test one item below the threshold and one above it. For dated prices, run a case on the final approved day and on the next day. Run a different-currency case and one with a similarly named customer in another company or branch. Verify that a generic or expired rule cannot silently override the right price because of an import or a copied quote.

Test common jewelry trade changes as well. Where a combined parcel has a weight and a piece count, verify which of the two the price uses. Try a split shipment to see whether your agreement counts the total order or each shipment. Check what happens when a returned item reduces the number kept. Do not assume a return resets the approved price on all remaining goods. Read the agreed terms and document who makes that decision if the rule is not explicit.

Use a role-appropriate access test. A salesperson may need the rate for the account and item on an active quote, while finance may need to see supporting cost and an approver needs to see competing rule evidence. Make sure a buyer-facing price list does not include another account’s private rate, even if both belong to the same trade group. Inspect the actual output before using it: hidden columns in an internal workbook are not the same as a customer file without those columns.

## Maintain the agreements after rollout

Assign an owner to each agreement and set a review date before expiry. The owner can confirm continued terms, adjust them through an approval process, or allow the agreement to end. Keep expired terms available for historical quotes, but do not make them selectable as if they were current. Avoid changing a saved historical quote when a list is refreshed. If the previous list contained an error, record the correction and identify which quotes need to be reviewed rather than changing transactions silently.

As a first audit, export a sample of recent quotations. Select one standard price, one trade group price, one named price and one approved exception. For each, have a second person locate the agreement, check the applicable date and quantity, and compare the current quote to the rate it should have used. An override with no named approver or timestamp is an unresolved item. Track why mismatches occur: stale customer group membership, an incorrect unit, an expired agreement, or a manual override that followed the wrong quote.

[Carat Logic’s financial operations page](/features/invoicing-transactions) describes quotations, discounts and terms. Its [diamond inventory feature page](/features/diamond-inventory) describes configurable stock columns and cost access controls. At a [Carat Logic demo](/contact-us?tab=demo), bring a real but anonymized price table and the four CP-048 conditions. Ask which pieces are supported directly, which need a separate policy or price table, and how an operator checks what was applied before sending a quote. Do not assume that price tiers, precedence or discount stacking are enforced automatically.

Review how teams identify legal accounts when a buyer uses one trading name across several stores. Map the name used on the quote to the legal account ID in your agreement record, and document where the agreement applies. If an old account number changes during a migration, keep the original reference and its approved replacement so you can still explain earlier quotes. When a representative changes teams, responsibility for renewing the agreement should move without changing the eligible buyer or price. A short owner and account check is usually more effective than asking every seller to interpret the contract from a shared spreadsheet.

Finally, make sure there is a way to review the customer’s experience, not just internal pricing accuracy. Ask one account owner to explain the quote’s units, thresholds and expiration without exposing internal costs or another customer’s terms. If a customer needs multiple follow-ups just to establish which grade qualifies, the clause or product description is not clear enough. Clarifying the definition for future quotes is safer than accepting an ambiguous interpretation each time.

## Frequently asked questions

### What is customer-specific pricing in gemstone wholesale?

It is a price or rate agreed for a named buyer under defined conditions. It can specify the item grade, currency, selling unit, minimum quantity and period during which it applies.

### Is a customer-specific price the same as a wholesale tier?

No. A tier covers an approved group. A named rule belongs to a particular buyer and may have conditions not shared by the group.

### Which rate should win if several rules match?

Follow the documented agreement and approved pricing policy. CP-048 chooses a qualifying named rule before a group rate, then the standard price, but another business may use different precedence.

### Why does Atelier A pay EUR 185 for 12 stones?

It reaches the group threshold of 10 but not the named threshold of 20. At EUR 185 each, the total is EUR 2,220 excluding tax.

### What happens to the named price after November 30 in CP-048?

It expires for new quotes using the example date policy. On December 1, the eligible group rate applies to 20 stones, giving EUR 3,700 excluding tax.

### Can two different grades count toward the same minimum?

Only if the agreement expressly includes both. Otherwise count only the eligible item or grade and check how other lines should be priced.

### Should I apply a group discount on top of an agreed named rate?

Only if the agreement and approved policy allow it. The three prices in CP-048 do not stack.

### What if the buyer changes from euros to dollars?

Check whether an agreement exists for that currency and what conversion policy is authorized. Do not substitute a converted amount for a currency-specific price without verifying the terms.

### How should I preserve a price used in an old quote?

Retain the quote version, time, agreement or exception ID, unit, currency, and approved amount. Keep the historical version even after the active agreement changes.

### Is customer-specific pricing suitable for all diamonds?

Not necessarily in the same form. A named per-stone offer may be more appropriate for a unique diamond than a group rate designed for genuinely interchangeable stock.
