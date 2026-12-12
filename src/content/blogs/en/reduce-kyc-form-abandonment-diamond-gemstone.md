## Summary

Find where potential customers stop before changing your KYC form. An invitation that never reaches or opens for the authorized contact is different from a form that someone started but could not submit. Use a fixed observation window, count unique delivered invitations and starts, and treat submission as a separate event from review or approval. Then confirm what actually caused the gap instead of assigning a reason from a dashboard alone.

In the fictional KYC-071 example, 40 unique invitations were confirmed delivered, 30 recipients started and 24 submitted within seven days of their own delivery date. That is 60% completion among delivered invitations and 80% among starts. Ten contacts did not start and six started but had not submitted. Check recipient, delivery and access for the first group. For the second, look for unclear questions, trouble obtaining the right evidence, upload errors or interruptions. Make the experience easier without removing evidence your business genuinely needs.

## Define a start and a finish

A small gemstone wholesaler can issue an invitation while preparing a quote, then wait for finance to review the prospective buyer. When someone asks how many buyers completed onboarding, the answer depends on which event you mean. The invitation might have been sent, the contact might have begun entering details, the form might have been submitted, or an accountable person might have approved the relationship. Counting those events as if they were interchangeable can hide where the process fails.

Write down operational definitions first. Sent means an invitation was issued. Delivered means you have the agreed evidence that it reached the target endpoint, not that the buyer understood it or saw it. Started means an agreed event that reflects real progress, such as the first form interaction you can reliably record. Submitted means the response reached the intake workflow. Review and approval have their own records and follow later. An email open or a security scanner’s link visit should not be counted as a form start without evidence the metric is appropriate.

Specify one observation window across the group. If you measure within seven days, first give every invitation its seven days. Do not compare fresh invitations issued this morning with last month’s mature group. Distinguish delivery failures from pending delivery or lack of telemetry. If you can only observe invitations sent, report a sent-to-submitted measure and explain its limits rather than relabeling it as delivered-to-submitted.

## Turn the numbers into two investigations

The illustrative KYC-071 cohort follows 40 unique delivered invitations for seven days from delivery. Confirmed undelivered invitations and duplicates are recorded separately and left out of the 40. Thirty contacts started within the window, and 24 submitted. The relationships among the counts matter more than any single percentage.

| **Metric** | **Calculation** | **What it helps locate** |
|---|---|---|
| Delivered to submitted | 24 divided by 40, or 60% | Overall completion in the defined period |
| Started to submitted | 24 divided by 30, or 80% | Friction after an actual start |
| Delivered but did not start | 40 minus 30, or 10 | Invitation, recipient, timing or access issues to investigate |
| Started but not submitted | 30 minus 24, or 6 | Form, evidence, upload or interruption issues to investigate |

The remaining 16 cannot all be called form abandonments. Ten did not start, so rewriting a document field may not affect their experience. Six interacted with the form and then did not submit by the cutoff. Some may return later; the observation window is a measurement choice, not a contractual or legal deadline. Do not infer a cause or a refusal from absence alone.

If two people at one company work on the same application, define how the invitation or case counts. An authorized reissue for a lost link can otherwise appear as a second buyer. Match records under your approved process and retain separate counts for operational incidents. If submissions arrive outside the original window, record them in a later view rather than moving the cutoff after seeing results.

## For a contact who has not started, test the handoff

Check whether the invited email goes to the person who can complete the request. The buyer on a trade show card might be the person who chooses stones, while a director or finance employee controls company records. A name on a mailing list does not establish that the recipient may share the requested information. Confirm the appropriate recipient and authorized process before reissuing an invitation or advising a contact to forward a link.

Read the subject and first few lines on a phone. The recipient should understand who is requesting information, why it is needed for the proposed relationship, what the first step is, and where to ask for help. Present the name of the inviting business clearly and give the recipient a way to verify the request using an established route. Do not put sensitive evidence in the reminder or ask for documents through an improvised channel because the applicant did not click.

Check the link and access experience in a safe test. A new invitation might be unnecessary if an existing one is still the right route. If it has expired or is tied to the wrong recipient, follow the approved reissue process and make clear which invitation is current. Verify the actual behavior of old and new links before giving instructions. A small group of direct, approved follow-ups can help distinguish a timing issue from delivery or access without sending generic messages to everyone.

## For someone who started, test the form and evidence request

Look for the first point at which the person could not take the next meaningful step. They may not know which legal entity details are being requested, need to find a document they do not have, or be trying to upload an unsupported file from a phone. The right response depends on the observed problem. Counting partial forms tells you where to look; it does not identify the particular field or the cause.

Use the [GOV.UK question page design pattern](https://design-system.service.gov.uk/patterns/question-pages/) for practical ideas on focused prompts, and its [error message guidance](https://design-system.service.gov.uk/components/error-message/) for giving an actionable correction. For example, a message that says the file is over the permitted size and names the actual limit is more useful than “invalid upload.” State accepted formats and limits only after testing the configured service, and place key instructions near the upload control rather than hiding them in a generic help page.

Try the process as a first-time company contact on a phone and a desktop. Prepare synthetic versions of the evidence in common formats, test the errors the applicant might encounter, and check what happens when the session is interrupted. Do not promise saved progress or unlimited access unless you have verified the relevant configuration and circumstances. Test whether the person can discover the correct way back and see clear information about what still needs to be done.

Clarify document names for the applicant’s context. A phrase familiar to your analyst might not be familiar to a foreign supplier or to a staff member whose job is procuring gemstones. Explain what the evidence needs to show and, where policy permits, accepted alternatives. Prepare examples with fictional details. If a document is not genuinely necessary at this stage, ask the policy owner whether it should be collected later or omitted; do not make that decision solely to improve completion.

## Fix a confirmed cause and compare fairly

In the KYC-071 example, the company owner assigns an operations employee to examine the ten not-started cases and a reviewer to examine the six started but unsubmitted cases. The first group prompts checks for missing buyer authorization, incorrect recipients and unusable links. The second group prompts tests for unintelligible questions, missing document preparation and upload behavior. These are hypotheses, not claims about what happened. A real change should be guided by a documented reason, support contact or reproducible test.

Make one meaningful change at a time when possible. You might add a short evidence checklist to the invitation, rewrite one confusing question, or correct the upload error text so the applicant knows what to do next. Keep the review rules intact unless the responsible policy owner approves a change. Check whether the revised invitation clearly tells the applicant what to gather before starting, rather than adding more prose that obscures the link.

Compare the new cohort with a similar earlier one using the same delivery or issue definition, start event, window and treatment of duplicates. Separate routes for customers and intermediaries when their requirements differ. A rise in completions can be encouraging, but do not assume a change caused it if a different mix of applicants or a trade show altered the sample. With a small group, document the direction and the operational observations rather than using exaggerated precision. A team may learn more from one reproducible upload problem than from a single overall percentage.

## Design the recovery handoff before the next round

Agree who handles delivery questions, who helps applicants with the form, and who reviews submitted evidence. An employee can help a customer find the right request without deciding whether the customer meets the review criteria. Keep administrative assistance and review decisions separate. For a group account, document who is authorized to receive help and which company the application covers so the team does not create a second case for the same relationship.

If an invitation does not complete, make the next action specific. For example, an operations employee can verify the recipient while the reviewer clarifies an evidence request that was confusing. A follow-up about inability to open a link should not recite every required document. For a contact who already started, ask which step failed and what the person saw, without asking them to send a screenshot containing confidential information through an inappropriate channel.

Keep separate queues for unsent, issued, started, submitted, and awaiting review where those distinctions can be observed reliably. Agree which events can be measured with available tools and whether a manual sample is appropriate. If the team cannot see starts, call it a visibility gap rather than recording all non-submissions as not started. Use relevant operational records and authorized user feedback rather than inserting extra tracking into a KYC process without checking privacy and permission.

Include one control case in your test: a buyer who successfully completes the current form without help. Note how the buyer recognized the invitation, collected evidence and confirmed submission. Comparing that path with a failed case can show, for example, that the upload works but that an instruction is ambiguous on a narrow screen. Keep the test device and other conditions comparable. If the difference cannot be reproduced, record it as an open question rather than changing the form based on a guess.

## What to check in CaratLogic

[CaratLogic’s KYC review page](/features/kyc-review) describes status tracking and editable email templates for events such as invitations, submissions, additional information and decisions. It also describes targeted follow-up and review by the team. Do not infer native delivery telemetry, analytics for each form page or a specific reminder schedule from those descriptions. Verify how you can measure your chosen events and manage links in the actual setup.

Bring two synthetic examples to a [CaratLogic demo](/contact-us?tab=demo): an authorized contact whose invitation fails to start, and a buyer who starts but does not finish after a document prompt. Ask what the team can see in each case, what can be verified separately, how the recipient resumes after an interruption and what happens to the reviewer’s status as a result. A useful demonstration ends with the applicant understanding the next step and the reviewer still being able to make an independent decision on the evidence.

## Frequently asked questions

### What is KYC form abandonment?

For operational measurement it can mean a form that was started but not submitted within a declared period, provided the start and submission events are reliable. Report non-starts separately rather than assuming that every missing submission represents abandonment inside the form.

### What is a good KYC form completion rate?

There is no single benchmark in this example. Define the denominator and window, compare similar populations, and look at how many contacts never start versus stop after starting. A percentage detached from that context can send the team to the wrong problem.

### How do I calculate delivered-to-submitted completion?

Divide submissions within the observation window by unique delivered invitations in the same cohort. In KYC-071, 24 divided by 40 gives 60%. If delivery is not verified, use a clearly labeled measure based on invitations sent or another event you can actually establish.

### How do I calculate started-to-submitted completion?

Divide the number who submitted by the number who started in the same eligible group and window. With 24 submissions and 30 starts, the example gives 80%. Late responses need consistent handling rather than silently moving one part of the cohort.

### Why might an invited customer never begin?

Check recipient, identity of the requesting business, delivery, link access, timing and who is authorized to provide company information. Confirm the reason where possible. A message arriving in the wrong department can look like low engagement even if no intended recipient saw it.

### Why might a customer start but not submit?

Possible causes include unclear evidence requests, unavailable documents, unsupported file formats, interruptions and confusing error messages. Reproduce what happened when you can. Do not infer a particular cause from an incomplete status alone.

### Do reminders solve KYC abandonment?

They can help when the person needs a clear next action or a timely prompt. A generic reminder will not fix a broken link, inaccessible upload or unclear request. Choose the follow-up based on what the team knows and avoid duplicate invitations.

### Should we remove mandatory fields to increase completion?

Only after the responsible owner determines which fields are unnecessary or placed at the wrong stage. Improve instructions and usability first. Do not remove evidence the approved rules require just to make more forms appear complete.

### Does submission mean KYC is approved?

No. Submission means the intake received a response. A reviewer still evaluates it and records a decision under the applicable criteria. Track submission and approval as separate milestones.

### What should I verify with CaratLogic before relying on form metrics?

Check what the configured product records for invitation, start, return, submission and review. Public descriptions cover status and communications; particular analytics, messaging events and recovery behaviors should be demonstrated before using them as measurement inputs.
