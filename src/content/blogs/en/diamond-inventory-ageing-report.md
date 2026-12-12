## Summary

Build the report from the diamonds your business owned at a stated cut-off. Choose a documented age origin, such as the first owned receipt for your operation, and measure calendar days from that date. Separate custody and availability from age so a vault transfer or return from Memo Out does not reset the clock. Report unknown dates explicitly and reconcile pieces, carats and cost to the ledger at the same cut-off. In the worked example, EUR 10,800 of EUR 14,000 owned cost is known to be over 90 days old, or 77.1%, while EUR 1,000 cannot be classified.

## Start with the decision, not a list of old stones

An ageing report shows how long eligible inventory has been held under a consistent definition. A manager can use it to see how much investment is tied up, ask what stock should be offered differently or identify records that need review. This is not a list of every stone whose last update was a long time ago. A stone might have been moved between vaults yesterday and still represent six months of investment. Another might have arrived today on supplier approval but not belong in the owned cost at all.

Decide whether the primary report is for **owned inventory**, **physical inventory on site** or **goods available to offer**. A single report can show supporting status columns, but it needs one defined population for its totals. A robust starting point for management is stock owned at cut-off, separated into available, on hold, out on customer memo and other documented statuses. Use separate views for physical vault counts and seller availability. Otherwise one manager might read “stock” as owned items while another reads it as what the showroom can sell today.

The output needs to answer three questions: which stock is old, how much investment it represents and what action is appropriate. Count tells you how many items or parcels are involved. Carat weight helps when comparing physical quantities. Cost shows how much capital sits in each band. None substitutes for the other: a small number of high-value stones may dominate cost while a large number of lower-value stones dominate count. Show all three when the source records support them.

## Choose a date that represents the time held

A practical origin for an owned stock report is the first documented owned receipt under the business’s policy. Do not use the last transfer date as a proxy. If the available system records a receipt date but some stones were received on Memo In before being purchased, identify when that stone became owned for this report. The physical receipt and the ownership start can be different. Preserve the supplier receipt for custody tracking, but do not count supplier-owned time as your own investment unless a separately labelled report intentionally measures that interval.

If the business acquires an item in one system and later imports it into another, keep the documented original date when possible. The migration date explains when the record appeared in the current system, not when the stock was acquired. If only the migration date is known, do not silently substitute it and call the stone new. Keep a dated exception, assign someone to research original records, and preserve the evidence when the date is established. Treat impossible future dates and contradictory source dates as exceptions too.

Define what happens when a parcel is split, a stone is recut or two items are combined. Where the operation can trace continuous ownership, an internal identity change need not erase the original age; document which origin rule the report uses. A real sale followed by a new purchase raises different questions from a transfer or repack. Finance and stock control should agree how to handle those cases before the next report rather than changing the logic for a single uncomfortable row.

Document calendar conventions as well. In this guide, age is the number of elapsed calendar days from age origin through the report date difference, so a receipt recorded on the cut-off date has age zero. Define the operational timezone and daily cut-off for events close to midnight. Do not compare one office’s local-day figure to a headquarters report with a different cut-off and assume the stock itself changed.

## Use disjoint buckets and keep unknowns visible

Choose buckets based on how decisions are made. For this guide use 0–30, 31–60, 61–90, 91–120 and 121+ elapsed days, plus Unknown. Each valid age belongs in one bucket. If the trigger is “over 90 days”, count 91 days onwards; age 90 is still in 61–90. Keep the ranges in the report header or definitions so changed labels do not silently change monthly comparisons.

Show the pieces, carats and cost in each band as well as each band’s share of the eligible total. Set the denominator explicitly. For example, “known over 90 days as a percentage of all owned cost” includes unknown-date items in the total but never counts them as known old items. If you also publish a percentage among dated items only, label it separately. Moving undated goods out of the denominator without explanation hides data quality and can make a month look better or worse without a single stock movement.

An unknown cost is a different problem from an unknown age. A stone with verified cost and no age still belongs to the owned cost if it is in scope. If age is known and cost is not approved, it can contribute to pieces and carats while its value remains an exception. Do not insert a zero to obtain a balanced total. Show missing or provisional values distinctly and identify what the displayed total does and does not include.

## Worked example: AG-041 at 30 November 2026

Four fictional items are owned at the same cut-off. All costs are in EUR. The table focuses on age and cost; a production version would show piece count and recorded carats on the same stock IDs. Assume D has a verified cost but no reliable age evidence. C moved vaults in November without an ownership change.

| **Item and status** | **First owned receipt** | **Elapsed age and bucket** | **Owned cost** |
|---|---|---|---|
| A, available | 20 October 2026 | 41 days, 31–60 | EUR 2,200 |
| B, owned on Memo Out | 15 August 2026 | 107 days, 91–120 | EUR 4,800 |
| C, available after vault transfer | 15 July 2026 | 138 days, 121+ | EUR 6,000 |
| D, owned with date missing | Unknown | Unknown | EUR 1,000 |

The report shows **EUR 14,000** total owned cost. The known over-90-day amount is **EUR 4,800 + EUR 6,000 = EUR 10,800**. Divide EUR 10,800 by the full EUR 14,000 for **77.1%** when rounded to one decimal place. The EUR 1,000 for D remains unclassified and is not represented as young stock. B is included in the owned calculation under the stated terms but not shown as in the vault or available to offer. C is **138 days** old despite its recent location change.

A fifth item physically held on a supplier Memo In but not owned would appear in a custody or supplier memo view, not in AG-041’s owned cost. If the team wants to know how long the item has been held on approval, calculate age in that separate custody workflow. Do not add it to the report’s denominator. Likewise, if A or C is on quality hold at cut-off, keep it in its original age bucket and make the hold visible in the status field.

The report points to distinct actions. For B, check the buyer memo and review the next customer decision using that memo’s separate dates. For C, being old and available may make it a candidate for pricing, positioning or a stock review under normal approval. D calls for evidence collection before committing to a commercial decision based on age. The same age threshold can lead to different next steps depending on custody, restriction and availability.

## A historical snapshot cannot be recreated from today's remaining stock alone

Imagine pulling a December stock export and changing the report date back to 30 November. You will get a calculation of ages against that date for some of the items in the export. You will not automatically recover diamonds sold in December that were present in November. Conversely, you may include purchases that had not yet been owned on 30 November if the export does not filter them. An earlier date changes arithmetic; it does not restore the earlier population.

Build a historical report from a validated saved snapshot or from transaction and status history that can reconstruct ownership and eligibility at the cut-off. Exclude later acquisitions, include goods held then that were sold later and use the costs applicable to that historical report under your policy. Keep physical movements separate from ownership changes and decide how to handle later corrections. Label whether the report is the version originally produced at that date or a restated version with documented adjustments.

The distinction is not unique to gems. [Microsoft’s Item Age Composition report documentation](https://learn.microsoft.com/en-us/dynamics365/business-central/reports/report-5808) describes a report based on stock still remaining today; a date setting is used for the age buckets rather than rebuilding the historical on-hand quantity. That is an example of why report names and date fields are not enough. Verify the population rules of the specific tool your team is using. A report with current quantities can still be useful when labelled correctly, but it should not be sent as evidence of an earlier inventory balance.

If historical transaction coverage starts after the requested cut-off, state the limitation rather than filling in missing records with today’s balances. Look for archived exports, signed stock counts, ledger snapshots and memo records that existed then. Compare their recorded scopes and dates. If they cannot support a full reconciliation, issue a clearly bounded partial view to the internal reviewer instead of presenting it as a complete historical report.

## Reconcile totals before deciding what to do with old stock

Start with a unique stock identifier or a clearly defined parcel key, and preserve the reporting unit. Compare counts and carats with the owned inventory ledger that uses the same cut-off. Reconcile cost under the approved basis and include high-value exceptions separately. If a diamond appears twice because it exists in both a warehouse export and a memo export, consolidate the identity without losing its custody status. If there is a difference, check the dates and population first, then individual records.

Compare the age origin to the ownership event, and compare the current physical location to the custody event. Do not change the age just because recent sales activity created a new quote, grading entry, location scan or customer memo. To keep the report repeatable, record selected fields, extraction time, cost basis, eligible states, rules for missing dates and any exceptions. A colleague should be able to run the report next month and explain whether changes came from stock movements, a policy change or a corrected record.

Age is a prompt for a decision, not an automatic markdown or accounting write-down. A rare stone on a credible customer memo can merit a different action from a repeatedly offered commercial stone that is available today. Use age and cost to choose what merits review, then consider demand, condition, open customer commitments and the applicable valuation process. Assign a named owner and a review date rather than treating the total percentage as the end of the analysis.

If the report is reviewed every month, keep the previous run and log changes to the age rule or bucket boundaries. This helps readers distinguish a genuine change in the stock mix from a change in reporting.

## Validate the report design in Carat Logic

[Carat Logic Diamond Inventory](/features/diamond-inventory) describes diamond stock records, status breakdowns, locations, transfers and audit tools. Those are useful sources to consider when building an ageing report. Ask what inventory and transaction fields can be used for your chosen age origin, which exports preserve Memo Out and Memo In distinctions and whether your setup can reproduce a historical cut-off. Verify whether a native report is available and exactly what it measures before committing to it.

At a [Carat Logic demo](/contact-us?tab=demo), bring a small redacted population that includes an on-memo owned stone, a supplier-owned stone and an item with a recent transfer. Add one stone sold after the proposed cut-off to test historical coverage. Ask to see the view that reconciles stock quantity and value under your rule. Do not assume that a changeable report date means a historical snapshot or that an inventory dashboard sets the policy on age.

## Frequently asked questions

### What does a diamond inventory ageing report measure?

It shows elapsed time from a documented age origin for the chosen stock population and groups the pieces, carats and cost into defined age bands.

### Which date should I use for stock age?

First owned receipt is one practical choice. Document the rule and use different dates for custody-only measures or distinct populations.

### Does a vault transfer reset the age of the diamond?

Not when ownership remains continuous and the report uses first owned receipt. Record the transfer as custody evidence.

### Do I count stock on Memo Out?

Include it in an owned view when the business still owns it. Show it separately as out, not on hand or available.

### Do I include a supplier's Memo In goods?

Do not include supplier-owned goods in an owned inventory total. Keep them in a separate custody or supplier memo view.

### What should I do with diamonds that have no confirmed receipt date?

Mark their ages unknown and assign them for investigation. Keep their verified costs in the in-scope total.

### Can I recreate November inventory using only a December stock export?

No. A December remainder may omit goods sold since November and include later purchases. Use a saved snapshot or reconstruct the earlier population.

### Why should I show carats as well as pieces?

A count represents handling or commercial workload; carats represent weight. Neither equals the investment measured by cost.

### How was the example's 77.1% calculated?

Divide EUR 10,800 of known over-90-day owned cost by EUR 14,000 total owned cost, including EUR 1,000 with unclassified age in the total.

### Should I discount all inventory older than 90 days?

No. Age should inform a review, not decide price by itself. Consider availability, customer commitments, demand and your approval process.
