# AI-enabled requirements management in regulated industries

A product case study by Ram Dwivedi: an AI **review readiness check** that helps engineers at a medical device company find requirement problems before a formal design review starts, while keeping every decision human, attributable, and auditable.

**[Try the prototype](https://rdwive.github.io/AI-enabled-req-mgmt-in-regulated-industries/)** (opens in your browser, no sign-in needed)

All companies and data are fictional. "XYZ Req Corp" is a fictional maker of requirements management tools ("XYZ Req"), and "Arden Medical Systems" is a fictional maker of connected medical devices. All requirements data is synthetic.

## The problem

In regulated industries, requirements go through formal design reviews. Reviews find vague wording, missing fields, broken traceability, and conflicts late, so requirement sets bounce back and forth and review cycles grow. Generic AI writing tools don't help much here. They don't know each business unit's own rules, they raise false alarms that engineers learn to ignore, and they leave no record of how AI shaped controlled content, which quality leaders and auditors need.

## The proposal

A check that runs inside the requirements tool before a set goes to formal review:

- **Process-aware.** Each business unit sets its own template, rules, required fields, and glossary as configuration, not custom code. The AI checks drafts against that unit's rules and cites the rule behind every finding.
- **The author stays accountable.** The AI only suggests. The author edits, dismisses with a reason, or promises to fill in a field later. Safety-related items never get AI-written wording.
- **Reviews can't be bypassed.** Reviewers approve, send back, or reject each requirement individually, with a reason. Quality approval stays blocked while required fields are empty.
- **Audit-ready by default.** A quality record fills in automatically with every AI finding, the author's decision and action, who approved what and when, and how AI affected the final text.

## Results from the working test

Process-aware AI (each unit's rules and glossary) was compared with generic AI (general requirement-writing advice only). Both used the same model on the same 40 requirements from two connected-device units, with 16 planted problems in 18 requirements. The answer key was locked first, and each method ran 3 times.

| Measure | Generic AI | Process-aware AI |
|---|---|---|
| Planted problems caught (recall) | 88% (42 of 48) | 100% (48 of 48) |
| Flags that were right (precision) | 48 of 73 (25 false) | 54 of 60 (6 false) |

Generic AI missed the same two problems every time, and both depended on a unit rule. A perfect catch rate means the test set is too easy, so the next step is testing on real past reviews. In the first test round, 5 of 12 runs failed silently and looked clean, which made "say clearly when a check did not complete" a product requirement.

## What's in this repo

| File | What it is |
|---|---|
| `Review Readiness Check.html` | The working prototype. [Open it online](https://rdwive.github.io/AI-enabled-req-mgmt-in-regulated-industries/), or download it and open it in Chrome or Edge. It works offline with recorded results; the "Try your own" live check needs Claude. |
| `index.html` | A copy of the prototype, so the online link opens it directly. |
| `Ram Dwivedi_AI Review Readiness.pdf` / `.docx` | Product memo: problem choice, proposal, validation and pilot plan, evals and guardrails, commercial case |
| `Ram Dwivedi_AI Review Readiness Deck.pdf` / `.pptx` | Presentation deck, 18 slides |
| `Ram Dwivedi_AI Review Readiness Brief Coverage.pdf` / `.docx` | Checklist mapping every question in the exercise brief to where it is answered |
| `source/` | Scripts and slide files used to build the documents |

### Prototype tabs

1. **Prepare review.** Run the check on a business unit's requirements, see the unit's rules panel, act on each finding, and send the set to review.
2. **Quality record.** Item-by-item reviewer decisions next to what changed and why, the decision log, required reviews and approvals, and how AI affected the requirements.
3. **Try your own.** Paste a requirement and run a live check.
4. **Test results.** The generic vs process-aware comparison, scores for each run, limits of the test, and what to test next.

## How it was built

The prototype and the evaluation were built with Claude Code and tested with Claude Sonnet 5.5. I wrote the answer key and made the product decisions. A qualified person reviewed the two clinical time limits.

## Rebuilding the documents

```bash
npm install
node source/build_memo.js
node source/build_coverage.js
zsh source/docx_to_pdf.sh
```

The PDF script uses Microsoft Word on macOS.
