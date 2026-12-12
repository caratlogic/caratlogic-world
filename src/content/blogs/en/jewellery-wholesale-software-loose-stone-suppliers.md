## Summary

Evaluate jewellery wholesale software by following one buyer order across sales, stock and the workshop. Use a test where the buyer keeps a centre sapphire, returns a pair of side stones and approves a replacement on a revised quote. The supplier should be able to recover the buyer's purchase order, see exactly which stones came back, invoice only the accepted goods and hand the approved replacements to the workshop. A stone supplier may need that trading workflow and nothing more. A business making finished jewellery also needs to prove how it issues, consumes and reconciles components against a production job.

## Start with the delivery your buyer needs, not the feature list

A jeweller does not always buy a loose stone on its own. They might be sourcing three stones for a ring commissioned by their customer. The fact that the centre is available and the side pair appears together in a PDF is useful, but it is not the end of the transaction. The jeweller needs to know which stones meet the dimensions they gave you, which ones are theirs to inspect, and what happens when the workshop asks for a wider side pair.

This is why a convincing stock screen may still make for a poor wholesale system. If the salesperson has to remember that a pair contains S-072 and S-073, or the bookkeeper sees a fresh invoice without the buyer's original reference, the people handling the transaction are supplying the missing connections themselves. You may not notice this during a clean demonstration. It becomes visible when one commercial line stays with the buyer and another line comes back.

Run the selection test using a real pattern from your business, but fictional IDs and approved sample images. Ask the supplier to show live records in a demonstration environment rather than promising that an export or integration can be built later. The question at each step is simple: could a colleague who was not on the original call tell what happened and what to do next?

## Choose the right scope for your business

### Loose-stone supplier: get the sale and returns right

If you supply stones to jewellers and do not make the finished piece, focus on selection, shareable evidence, quotations, reservations if used, goods sent on approval, return reconciliation and invoicing. You should be able to stand behind the records you deliver to the buyer, but you may not need to own the buyer's workshop schedule. Confirm that shipping, sales and accounts use the same identifiers rather than three informal descriptions for the same sapphires.

Where the workshop belongs to the buyer, hand off the approved component IDs and the buyer's own reference. Confirm whether they want an order document, a packing reference or a structured export. Verify what a recipient can see, not simply that a link opens. A system that handles your side cleanly can be a better fit than a larger production system that asks every supplier to recreate the jeweller's internal job.

### Hybrid supplier: test where ownership passes to preparation or setting

A supplier that also runs a workshop or commissions part of the work externally has one more handoff. The workshop needs an instruction linked to exact components, a named job and the approved substitution history. If production runs elsewhere, decide which system owns work in progress and what sales should see. A transferable buyer reference is useful even if the workshop software is separate. A manually entered, checked reference is not an integration; identify the person who owns the handoff and how their colleague verifies it.

Check whether the physical goods and the paperwork travel together. A workshop may be willing to take the replacement pair before the commercial approval is visible in its own system. That creates a risk the stones are worked on under the wrong instruction. Agree which team can release a job, which one can amend it, and how both learn that earlier components have been returned or replaced.

### Finished jewellery manufacturer: insist on a production test

A firm that needs to operate the full production process should ask to see a bill of materials and component issue, use and return against a job. It may also need to assign labour or outsourced work, record rejects and receive finished goods. A list of three stones sold together is not the same thing as a production record that shows where each component went. A generic example of production scope is [Odoo's documentation for a three-step manufacturing workflow](https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/workflows/three_step_manufacturing.html), which distinguishes picking components from producing and storing the finished item.

Ask how your chosen setup represents a rejected stone, a broken setting or an approved substitution after production has started. The answer could be a native function, a verified integration or a documented separate process. Make the boundary explicit in the buying decision. Do not assume a product that tracks rough-to-polished stone processing also consumes stones and metal against a finished ring build.

## Run the same fictional order for every vendor

### 1. Capture the request and issue the first quote

Use buyer PO PO-417 and workshop job RING-88 for a commissioned ring. The buyer needs one oval centre sapphire and one matched side pair. Offer centre S-071 at 1.80 ct and side stones S-072 at 0.34 ct and S-073 at 0.35 ct. The two side stones form one commercial line sold as a pair, but both stock IDs remain visible internally. The centre is a separate line. The measurements and treatment disclosures must follow each stone. Use the workshop's approved dimensions and tolerances in your test instead of assuming that weight sets fit.

Record the quote's currency, prices and expiry. Make the buyer PO and job reference searchable. Confirm who can revise the quote and how the first version is retained. Send a test buyer view and check it as that buyer rather than as a system administrator. Confirm that the buyer sees the offered stones, necessary evidence and terms, but not your internal cost, supplier identity or another customer's deal. If your trade buyers work in sterling but some stock prices originate in euros, include a currency field and explicit quote basis in the demonstration. Do not allow a silent conversion to alter an approved quote.

### 2. Send both commercial lines on inspection

In this example the buyer takes both lines on the same memo, which is a record of goods sent on approval. That is not the same as completing a sale. Test that your team can tell which three pieces physically left, where they went, and when they are due back or due for a decision. Use the buyer account and PO reference to find the memo again. Compare what the packing team sees with what sales quoted. The same phrase, matched sapphire pair, is not enough evidence of what was dispatched.

Decide what your business means by a hold. Some teams hold a stone when a buyer asks to inspect it, while others set aside the stone only once dispatch is approved. Set the rule in advance and ask what appears in the available stock view while the goods are away. If the system needs a user to change the status manually, identify that action and its owner. Demonstrate the result rather than inferring that the status changes automatically.

### 3. Accept the centre and return the exact side stones

The buyer accepts S-071 and returns S-072 and S-073. Use the receipt team to check both IDs against the original memo. If your process needs inspection before returned items become saleable, make that checkpoint visible. The quote, memo and subsequent activity must still show what was offered and what actually happened. Confirm that the two returned stones do not appear as an accepted line or disappear from the history.

Ask finance to create an invoice only for the accepted centre, linked to the buyer PO and memo. A useful exception test is to pause before invoicing and ask how the operator would recognise if only one side stone came back. The commercial line was a pair, but the physical obligation covers two pieces. Do not mark the pair returned if you can verify only one component. If the product cannot keep this detail, ask how the workaround affects the time and evidence needed at receipt.

### 4. Approve the new pair against a revised quote

The buyer needs wider side stones and selects replacements S-074 and S-075. Recheck their measurements and relevant disclosures. Share a revised quote and capture which version the buyer accepted. Do not silently replace the component IDs on the earlier memo or invoice. The first invoice belongs to the centre. The revised commercial approval belongs to the replacement pair. If a vendor tracks both under an order family, test that you can tell the versions apart without reading a private conversation.

In the demo, ask a second salesperson what the buyer has accepted, what remains unbilled and what can be promised to someone else. If they cannot tell from the supported workflow, the system has not passed the substitution test. An export of the latest quote is not enough if the previous selection and return cannot be recovered.

### 5. Hand off the replacement pair to the workshop

The workshop receives S-074 and S-075 under PO-417 and RING-88, with the measurements and instructions that were approved. Verify that receiving staff can tell these are the replacement components, not the returned pair or two extras. If the centre is already in the buyer's possession, the next packing or job document should not ask for it to be shipped again. The handoff can be an agreed export, a verified connection or a checked document. What matters is that the responsibility and identifiers survive.

Confirm where the workshop reports a mismatch. If it decides the replacement pair still cannot be used, do not overwrite the approval record. Record the exception and let the commercial owner decide whether a further revised quote, return or other action is appropriate. Every team should be able to answer which version is current without hiding previous versions.

## Decide on evidence before comparing prices

Bring one person from sales and one from finance or dispatch. For hybrid operations, bring a workshop user too. Give them the original PO and ask each to reconstruct the case in their normal view. Check the invoice against only the accepted centre, the receipt against the exact returned IDs, and the workshop handoff against the separately approved replacement pair. Look at the documents a real buyer would receive and make sure the original source and commercial history are preserved internally.

Write down what the demo proved and where it depended on a manual step. A workable manual check can be acceptable if the volume is manageable and responsibility is clear. A promised integration needs its own demonstration, including what happens when an update fails or a buyer reference cannot be matched. A quote revision that has to be reconstructed from a salesperson's inbox is a different risk from re-entering a workshop reference on a checked form. Decide which gaps your business can carry.

Finally, compare like with like. A plan covering supplier sales and returns may not include the workshop tooling you expect. Make sure the proposal covers the roles, exports, setup and training needed for the workflow you just tested. Do not pay for a full manufacturing tool if you only hand over approved stones. Equally, do not expect a catalogue or stock link to replace production control.

## What to verify in a CaratLogic demonstration

[CaratLogic Gem Inventory](/features/gem-inventory) documents layouts, reserves the stones used in layouts, and lets teams share branded stock links. Links can be open or password-protected and display stone details, media and certificates without exposing internal cost or supplier information. [Financial Operations](/features/invoicing-transactions) documents accepted quotation conversion into a memo or invoice, partial returns on Memo Out and invoicing approved goods. [Manufacturing](/features/manufacturing) describes rough-to-polished diamond and gemstone processing, a different workflow from assembling a finished ring.

[Book a CaratLogic demo](/contact-us?tab=demo) and bring a redacted PO reference, the two commercial order lines and your actual workshop handoff format. Ask to see permissions, quote revision traceability, external PO and job mapping and any automatic status changes in your proposed setup. If a finished-product bill of materials or workshop integration is essential, ask for a separate demonstration of that requirement. The buyer should be able to see what has been confirmed and what would still need configuration.

## Frequently asked questions

### What is jewellery wholesale software for a loose-stone supplier?

It is the system used to turn buyer stone selections into trade quotes, approvals, dispatch, returns and invoices. The useful test is whether it preserves each stone's identity along with the buyer's commercial reference.

### Do I need a workshop module if I only sell loose stones?

Not necessarily. Test whether your team can approve, dispatch and invoice the right stones and whether the buyer gets the references they need. Full production control is a separate requirement.

### Can we sell two stones as one line and still track them separately?

Yes, if the system links both component IDs to the commercial line and carries those IDs through dispatch and receipt. Ask the vendor to show what happens when only one component comes back.

### What should be visible on the trade quote?

The offered components, agreed specifications, price, currency, quote validity and terms relevant to the buyer. Check the actual buyer view and withhold internal cost and supplier details.

### Is a memo the same as an invoice?

No. A memo records which goods are sent on approval and still need a decision. The invoice reflects the accepted goods according to the applicable process. The difference matters when part of the delivery is returned.

### Should a returned pair go straight back to available stock?

Only when your receipt and inspection policy allows it. Confirm both IDs and their condition. If your system changes status automatically, test what starts that change and what happens when a component is missing.

### How should we handle a substitution?

Identify the proposed replacements, issue an updated quote or approval record and preserve what the buyer accepted. Keep the original dispatch, return and invoice traceable without silently changing records.

### What is the difference between a gemstone layout and a bill of materials?

A layout can present or organise selected stones. A bill of materials describes what a product requires and supports the manufacturing process when paired with job and inventory controls. Verify the exact workflow you need.

### What must an external workshop receive?

The approved component IDs, the agreed measurements or specifications, the buyer PO or workshop reference and information needed to receive the stones. Do not assume the workshop uses the supplier's own stock numbering.

### Is exporting a job reference the same as integrating with workshop software?

No. A structured or checked export can be enough, but a connection that updates both systems is a separate requirement. Ask who owns each field and how failed updates are identified.

### What should make a vendor fail the test?

Failure to distinguish the returned IDs from the accepted centre and the approved replacements. Other critical failures are duplicate availability, lost buyer references or the exposure of internal cost in a buyer view.
