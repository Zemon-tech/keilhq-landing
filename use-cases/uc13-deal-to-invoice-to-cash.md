# Use Case 13: Go From Deal to Invoice to Cash

## 1. Use case overview

**What it is.** When a deal is won or a milestone is delivered, you create the invoice in the same workspace where the deal, the project and the client live; email it as a PDF; record payments; and import bank statements to reconcile. A finance book can be linked to a client's project space so the delivery team and finance see the same record.

**Who owns it.** The founder or finance lead owns the books and the invoice template. The account manager triggers invoices at milestones. An outside accountant keeps the statutory books.

**When you need it.** Invoices are built late from time notes or spreadsheets; nobody knows what has been billed; chasing payment relies on memory; and finance cannot see delivery status.

## 2. The problem it solves

**In buyer language.**
- "We delivered in March and invoiced in April."
- "I don't know which invoices are overdue."
- "I rebuild the same invoice every month."

**What it costs when unsolved.**
- Cash delay and collection risk. The growth agency case study models invoices going out 3 to 9 days sooner when billing starts from project data ([agency](../case-studies/growth-agency-consulting-automation.md)). This is a modeled estimate, not a measured result.
- Staff time. The operating-core case study models invoicing and collections as part of a 20 to 34 hours a week saving across RevOps, finance and the founder's office ([study](../case-studies/revops-founders-office-finance.md)).
- Billing leakage when work is not tied to an invoice trigger.
- No reliable public benchmark exists for small-business invoice delay across industries, so measure your own: days from milestone to invoice and from invoice to payment.

## 3. How it works in KeilHQ

**Modules.** Finance (books, invoices, transactions, banking, reports), CRM, Spaces, Meetings (can propose a finance transaction), AI assistant (finance specialist), Data export. **Integrations.** Email delivery of invoices; CSV and PDF bank-statement import with OCR and column auto-mapping.

Constraints:
- **No online payment link on invoices.** The code reserves a field but nothing fills it, and the payment processor in the codebase handles KeilHQ's own subscriptions. Clients pay by bank transfer, UPI or card through your own channels. You record the payment by hand.
- **No CRM link on invoices.** Client name, email and address are typed (the pipeline docs say they auto-fill; the schema and UI do not).
- Not accounting: no tax filing, payroll, e-invoicing portals or ledger audit. Your accountant's tool stays.
- Templates: modern, minimal, corporate. Statuses: draft, sent, paid, partially paid, overdue, cancelled. Currency default is INR; the docs list INR, USD, EUR, GBP, SGD and AED. An invoice can be marked recurring with an interval (daily to yearly) and a next date.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Create a Finance book | One book per company or per client group; set the default currency and template | Create Book dialog |
| 2 | Setup | Link the book to the client space | The book shows in the space; roles on the book control who sees it | Space settings, linked resources |
| 3 | Setup | Set invoice template and tax lines | Pick a template; per-line tax (GST, VAT, sales tax) and payment terms | Invoice template preview |
| 4 | Daily | Create the invoice at the trigger | Trigger: Closed Won deposit, milestone task done, month end for retainers. Enter lines, taxes, due date | Invoice form |
| 5 | Daily | Send | The send dialog emails a PDF to the client; status becomes sent | Send dialog |
| 6 | Daily | Record payment | Mark paid or partially paid with amount and date | Invoice detail |
| 7 | Weekly | Chase overdue | Review the overdue status list; send a reminder by email from the Mailbox or CRM record | Invoices page filtered by overdue |
| 8 | Monthly | Import the bank statement | Upload a PDF, photo or sheet; OCR and the auto-mapper read columns; reconcile lines against invoices | Banking import dialog |
| 9 | Reporting | Read the dashboard | Income, spend, runway in months; ask the finance assistant questions | Finance dashboard |

Live check needed: step 2 (linkage and who sees the book), step 8 (how well OCR reads your bank's format), step 9 (what the dashboard shows for runway).

## 4. Best practices

**Set up correctly on day one**
- Tie each invoice to a trigger: a deal stage, a done milestone task, or a calendar date. Write the trigger in the task or deal.
- Put one finance owner in charge of the book, and give delivery staff view access at most.
- Use consistent invoice numbers and keep a monthly check that no number is missing.
- Use recurring invoices for retainers and still review each one before it sends.

**Recommended configuration**

| Item | Setting |
|---|---|
| Book roles | Finance: manager; account managers: editor; others: none |
| Payment terms | Net 15 or Net 30; stated on every invoice; deposits on signature |
| Tax | Set per-line tax at creation; confirm with your accountant |
| Reminder rule | A recurring task at 3 days before and 3 days after due |
| Data export | Quarterly, stored outside KeilHQ |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Expecting a pay button on the invoice | Add bank details and a payment link from your payment provider in the notes field |
| Typing client details differently each time | Keep a client record and copy from it; one source of truth |
| Treating the book as your accounting system | Send exports to the accountant; statutory filings stay there |
| Recording payments late | Make "record payment" part of the weekly finance review |
| Letting everyone see the book | Roles on the book |
| Skipping overdue follow-up | A recurring task |

**Roll out.** Start with one client and one retainer for two billing cycles. Add bank-statement import after the invoice process is steady. Keep the accounting tool as the legal record.

**Governance.** The finance owner approves templates and roles; an outside accountant reviews exports; the founder reviews the overdue list weekly. Check permissions at month end.

**Habits of high performers.** Invoice on the trigger, not the month end; one overdue-review slot a week; bank statement import monthly; a reconciliation check before the accountant's close.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | Invoices created and emailed from a book; payments marked by hand |
| Intermediate | Book linked to client spaces, recurring retainers, monthly statement import, overdue review |
| Advanced | Triggers from task and deal events by habit; finance assistant questions on cash and spend; quarterly export to the accountant; meeting-proposed transactions reviewed |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Days from milestone to invoice sent | Task done date vs invoice sent date | Same day (suggested) |
| Days from invoice sent to paid | Invoice sent and payment dates | Falling quarter on quarter; agencies model 3 to 9 days sooner |
| Overdue invoices | Overdue status count and value | Under your risk limit; each with an owner |
| Invoices created from the trigger | Count per month | 100% for retainers (suggested) |
| Runway (months) | Finance dashboard | Above your policy threshold |
| Hours a month on billing and reconciliation | Survey | Falling |

## 6. Variations by team size or industry

| | Freelancer | 5 to 30 | 30+ |
|---|---|---|---|
| Fit | Strong: one book, light process | Good: books per client group | Partial: needs approvals, e-invoicing and ERP links that are not there |

- **Agencies.** Milestone and retainer invoices; keep time tracking elsewhere because there are no timesheets.
- **India.** GST lines are supported per line; e-invoice and filing portals stay with your accountant. Check each rule with them.
- **Multi-currency.** Six currencies listed in the docs; exchange handling is manual.
- **Regulated sectors.** Finance data is sensitive; restrict book roles and rely on the export manifest as evidence, not as certification.

- **Books, imports, recurring costs and reports (draft goals).** See [UC17](uc17-finance-books-and-reporting.md). Invoices are created and emailed here; there is no online payment link, and client details are typed in.
## 7. Getting started

**Prerequisites.** A finance owner, your invoice details (legal name, address, tax IDs, bank details), a list of recurring clients, and the accountant's requirements.

**Playbooks.** [Clients database fields](templates-and-playbooks.md), [roles](templates-and-playbooks.md), [review cadence](templates-and-playbooks.md).

**Help docs.** [Finance overview](../../product/features/finance/overview.mdx), [Invoicing and templates](../../product/features/finance/invoicing-and-templates.mdx), [Payments, bank OCR and runway](../../product/features/finance/payments-and-bank-ocr.mdx) (the online-payment section describes behavior the code does not run), [Project-resource linkage](../../core-features/finance/project-resource-linkage.mdx), [CRM to invoice workflow](../../product/workflows/crm-to-invoice.mdx).

## 8. See how teams use this

- [Growth agency](../case-studies/growth-agency-consulting-automation.md): invoices from project data, modeled 3 to 9 days sooner.
- [Operating core](../case-studies/revops-founders-office-finance.md): finance, RevOps and the founder's office on one record.
- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): invoices and CRM in one personal workspace.
