# Use Case 17: Run Books, Transactions and Finance Reports
## 1. Use case overview
**What it is.** You keep all money movement in one place: expenses, subscriptions, income and profit, across several books, accounts and vendors. You import bank and UPI lines, reconcile them, track recurring payments and read profit and loss and runway. [UC13](uc13-deal-to-invoice-to-cash.md) covers the deal-to-invoice flow; this page covers the books behind it.
**Who owns it.** A founder or finance lead owns the books. An outside accountant keeps the statutory books.
**When you need it.** Expenses sit in spreadsheets, subscriptions renew unnoticed, and month-end reconciliation takes days.
## 2. The problem it solves
**In buyer language.**
- "I don't know what we spend on subscriptions."
- "Month-end reconciliation eats a weekend."
- "I want a runway number without building a model."
**What it costs when unsolved.**
- Unused subscriptions keep billing. Zylo's 2026 index (vendor customers, mostly larger organizations) found 36% of SaaS licenses unused.
- Receipts get lost, and reconciling late means matching lines from memory.
## 3. How it works in KeilHQ
**Modules.** Finance (books, transactions, accounts, vendors, banking import, reports, budgets), AI assistant (finance specialist). **Integrations.** CSV and PDF bank-statement import with OCR and column auto-mapping; email delivery.
Constraints to state up front:
- **Multiple books.** The Create Book dialog makes one book per company or client group. Each book has its own transactions, banking, invoices and reports pages.
- **Transactions.** Expenses and income are recorded per book. A transaction can be marked recurring with an interval and a next date. The code has a recurring-transaction email template. Whether a notice goes out before the billing date was not confirmed; check this before promising "notify me before I get billed".
- **Import from banks and UPI.** You upload a statement file; there is no live bank feed. The statement parser and its tests mention UPI references.
- **Reconciliation.** A transaction carries a verification status (unverified, matched, reconciled, verified) that a person sets. Automatic matching at month end was not confirmed.
- **Receipts.** You can upload a receipt file (PDF, PNG, JPG, WEBP, up to 25 MB) to a transaction. Taking a photo and having the system create and reconcile the transaction on its own is not confirmed; the draft goal "capture an image of the receipt and get transactions with automatic reconciliation" is only partly there.
- **Vendors and accounts.** Vendors and bank accounts can be managed per book (Finance settings and Banking page).
- **Reports.** The reports page and dashboard show income, spend, profit and runway in months.
- Not accounting: no tax filing, payroll or ledger audit.
| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Create books | One per company or client group; set currency | Create Book dialog |
| 2 | Setup | Add accounts and vendors | Bank, UPI and card accounts; vendors for recurring costs | Banking page; settings |
| 3 | Daily | Record or upload a receipt | Add the transaction; attach the receipt file | Transaction form |
| 4 | Weekly | Mark recurring costs | Set interval and next date on subscriptions | Transaction detail |
| 5 | Monthly | Import the statement | Upload; check the column mapping | Banking import dialog |
| 6 | Monthly | Reconcile | Set matched and reconciled status line by line | Transactions list |
| 7 | Monthly | Read reports | Profit and loss, runway; ask the finance assistant | Reports page |
Live check needed: step 4 (when the recurring email fires), step 6 (any automatic matching).
## 4. Best practices
- Create one book per legal entity. Do not mix personal and company money.
- Attach the receipt when you record the transaction, not at month end.
- Reconcile monthly and close the month in the accountant's tool.
| Mistake | Fix |
|---|---|
| Treating the import as a live bank feed | Import monthly |
| Skipping vendors | Add vendors for every recurring cost so reports group them |
| Using it as accounting | Keep the accountant's tool for tax and statutory books |
**Roll out.** Run one book for one month in parallel with the spreadsheet.
**Governance.** The finance lead assigns book roles; an accountant gets read access.
**Maturity path**
| Level | Looks like |
|---|---|
| Basic | One book, manual entries |
| Intermediate | Imported statements, recurring costs, monthly reconciliation |
| Advanced | Several books, vendor reports, assistant-written monthly summary |
## 5. Metrics to track
| Metric | How to measure | What "good" looks like |
|---|---|---|
| Days to reconcile a month | Calendar | Falling |
| Transactions without a receipt | Filter in the book | Near zero |
| Recurring costs reviewed | Quarterly count | Every recurring cost has a named owner |
## 6. Variations by team size or industry
- **Solo.** One book; see [UC15](uc15-solo-and-micro-team-operating-system.md).
- **Agencies.** A book per client group, linked to the client space.
- **Regulated or large finance teams.** Keep a full accounting system.
## 7. Getting started
**Prerequisites.** A currency decision, account list, vendor list.
**Playbooks.** [Naming conventions](templates-and-playbooks.md), [review cadence](templates-and-playbooks.md).
**Help docs.** See the Finance pages in `docs/product/features/finance/`.
## 8. See how teams use this
- [Operating core](../case-studies/revops-founders-office-finance.md): finance view and runway.
- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): one book for one person.
