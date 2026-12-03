/**
 * Written guides for the Help & demos videos added 4 Dec 2026.
 * Field names, options and messages match the Ailegr app (apps/dashboard in the product codebase).
 * Steps follow each video's chapters; `start` is the chapter's time in the video.
 */

import type { HelpArticle } from "./help-articles";

export const moreHelpArticles: Record<string, HelpArticle> = {
  "dashboard-tour": {
    intro:
      "The dashboard is the first thing you see when you sign in. It answers the questions every business owner asks: how much did we make, how much cash came in and went out, and what needs doing today. Everything on it comes straight from your books, so it's always up to date.",
    beforeYouStart: [
      "Your company set up in Ailegr.",
      "Some invoices, bills or expenses recorded. A brand-new company shows an empty dashboard until you record something.",
    ],
    steps: [
      {
        title: "Your net profit at a glance",
        body: [
          "At the top, Ailegr greets you and tells you how much you have in the bank and how many items need your attention today.",
          "Choose a period with the buttons at the top right, and every figure below changes to match. Four cards show Revenue, Expenses, Net profit and Cash. Each card shows the previous period and how much it's up or down, with a small trend line.",
        ],
        fields: [
          { label: "1M, 3M, 6M", detail: "The last month, the last 3 months, or the last 6 months." },
          { label: "1Y", detail: "The last year." },
          { label: "YTD", detail: "Your fiscal year to date, based on the fiscal year start in your company profile." },
        ],
        tip: "The Ask about your books bar sits right on the dashboard. Type a question such as “Who do I owe next week?” to get an answer from the AI assistant. The New button starts an invoice, bill, expense, journal entry, bank statement import, fixed asset or recurring entry.",
      },
      {
        title: "Cash in vs cash out",
        body: [
          "The Cash in vs cash out chart shows the actual money through your bank accounts month by month, with the Total cash in, Total cash out and Net change for the period.",
          "Click a month or a total to see the receipts and payments behind it.",
          "Further down, Financial health rates key figures as Healthy, Watch or Needs attention, and a Fixed assets strip shows their net book value and monthly depreciation.",
        ],
        fields: [
          { label: "Revenue growth, Net profit margin, Gross margin", detail: "How your sales and profit are trending." },
          { label: "Operating cash flow, Working capital", detail: "Whether cash keeps up with the business." },
          { label: "Current ratio, Quick ratio, Debt / equity", detail: "How comfortably you can cover what you owe." },
        ],
      },
      {
        title: "The numbers that need your attention",
        body: [
          "Needs your attention collects everything waiting on you, each with its total and a button to deal with it straight away.",
          "Bills to pay groups what you owe into Overdue, This week and Later, with a Pay button. Money owed to you groups what customers owe by how late it is: Current, 1–30 days late and 30+ days late. If customers are paying late, Set up automatic reminders takes you to overdue reminders.",
          "Recent activity lists the latest postings to your books. Click View all to see them all.",
        ],
        fields: [
          { label: "Overdue customer invoices", detail: "Money you're owed past its due date." },
          { label: "Overdue bills, Bills due this week", detail: "What you need to pay soon." },
          { label: "Draft journal entries awaiting review", detail: "Imported or saved entries that haven't posted yet." },
          { label: "Invoices not yet sent to customer", detail: "Invoices you created but haven't emailed." },
        ],
      },
    ],
    afterwards: "Now meet the AI assistant: ask it questions about your numbers, or tell it what to record.",
    faqs: [
      {
        q: "Why is my dashboard empty?",
        a: "The dashboard shows what's in your books. Once you record invoices, bills or expenses, the figures and charts fill in.",
      },
      {
        q: "Which dates does YTD use?",
        a: "Your fiscal year to date. The fiscal year start is set under Settings, Company, in the Books section.",
      },
      {
        q: "Can I see the transactions behind a number?",
        a: "Yes. Click a month or total in Cash in vs cash out to see the receipts and payments behind it, or use View all under Recent activity.",
      },
    ],
  },

  "ai-assistant": {
    intro:
      "The Ailegr AI assistant answers questions about your books in plain English and does the data entry for you. Whenever it wants to record something, it prepares a draft on an approval card. Nothing posts until you approve it.",
    beforeYouStart: [
      "Your company set up in Ailegr.",
      "AI credits, which every plan includes each month: 50 on Basic, 500 on Mid and 1,500 on Full.",
    ],
    steps: [
      {
        title: "Ask about your books",
        start: 9,
        body: [
          "Ask from the Ask about your books bar on your dashboard, or open AI assistant in the left sidebar. The assistant page starts with suggestions such as How did we do last month?, Who owes us money?, Record an expense and Bills due soon.",
          "Type your question in your own words. Your conversations are saved under Chats so you can open them again later, and New chat starts fresh. The page also shows how many AI credits you have left.",
        ],
      },
      {
        title: "Get instant reports",
        start: 21,
        body: [
          "Ask for a report, such as last month's profit and loss, and the assistant answers with the figures (revenue, expenses and net income) and explains them in plain language.",
          "It can also answer questions like who owes you money, which bills are due soon, how this quarter compares with the last, or your biggest expense categories.",
        ],
      },
      {
        title: "Record a transaction, with your approval",
        start: 34,
        body: [
          "Tell the assistant what to record, for example “Record a $64.20 team lunch at Joe's Diner, paid from Operating Checking”. It prepares a draft expense on an approval card, matched to your real vendors and accounts.",
          "Check the card, fix anything that's marked, then click Approve to post it, or Reject to throw the draft away. Once posted, the card says so and links to the new record.",
        ],
        fields: [
          { label: "Vendor, Date, Amount", detail: "Who was paid, when and how much." },
          { label: "Expense account", detail: "Where the cost is recorded, for example Meals & Entertainment." },
          { label: "Paid from", detail: "The bank or card account the money came out of." },
          { label: "Description, Receipt or invoice number", detail: "Optional details kept with the expense." },
        ],
        tip: "The same approval cards are used for invoices, bills, payments, new customers and vendors, fixed assets, import rules, emailing an invoice and voiding a record.",
      },
      {
        title: "Handle bulk tasks",
        start: 52,
        body: [
          "The assistant can also do several things at once, such as creating a list of new accounts in your chart of accounts. You still review and approve the draft before anything is saved.",
        ],
      },
    ],
    afterwards: "Next, learn the everyday sales workflow, starting with adding a customer.",
    faqs: [
      {
        q: "Can the AI change my books without asking?",
        a: "No. Every change it wants to make is a draft on an approval card. Nothing posts until you click Approve, and permissions follow your role.",
      },
      {
        q: "How do AI credits work?",
        a: "Every plan includes AI credits each month (50, 500 or 1,500 depending on the plan), and they refill monthly. The assistant page shows how many you have left.",
      },
      {
        q: "Where do I find an earlier conversation?",
        a: "Under Chats on the AI assistant page. You can open any earlier chat again, or remove it.",
      },
    ],
  },

  "vendors-bills-and-payments": {
    intro:
      "Accounts payable is everything you owe to suppliers. In Ailegr it's three steps: add the vendor once, enter each bill they send (by hand or from a photo), then pay bills individually or everything due in one batch.",
    beforeYouStart: [
      "Your company set up in Ailegr, with a bank account in your chart of accounts to pay from.",
      "A vendor's bill to enter, as a paper copy, photo or PDF.",
    ],
    steps: [
      {
        title: "Add a new vendor",
        start: 9,
        body: [
          "In the left sidebar, under Purchases, click Vendors, then New vendor. A panel opens: who you buy from, and only the name is needed.",
        ],
        fields: [
          { label: "Name", detail: "The vendor's name.", required: true },
          { label: "Email, Company, Phone, Website", detail: "Optional contact details." },
          { label: "Street, City, State, ZIP / postcode", detail: "Optional address." },
          { label: "Payment terms", detail: "None, Due on receipt, Net 7, 15, 30, 45 or 60. Bills use it to fill in the due date." },
          {
            label: "Expense account",
            detail: "Leave it as Chosen on each bill, or pick one: new bills and expenses from this vendor start with it.",
          },
          { label: "Notes", detail: "Private notes for you and your team." },
        ],
      },
      {
        title: "Enter a vendor bill",
        start: 54,
        body: [
          "Go to Bills and click New bill. To save typing, use Upload a bill: drop in a photo or PDF and Ailegr reads it to fill in the form, shows the fields it read and how confident it is, and keeps the file with the bill. If the vendor's name doesn't match one you have, it's added to your vendors.",
          "Check or fill in the details, then click Enter bill. The bill posts to your books and shows in what you owe.",
        ],
        fields: [
          { label: "Vendor", detail: "Who sent the bill. Click New to add one on the spot.", required: true },
          { label: "Bill number", detail: "Optional. The vendor's own invoice number." },
          { label: "Bill date, Due date", detail: "The due date follows the vendor's payment terms." },
          { label: "Lines", detail: "Description, quantity, cost and account for each item. Pick a product to fill these in." },
          { label: "Amount paid, Paid from", detail: "Only if you've already paid part or all of it." },
        ],
      },
      {
        title: "Pay vendor bills",
        start: 112,
        body: [
          "Click Pay bills and choose how to pay.",
          "Everything due by a date finds every bill due on or before the date you pick, with one payment per vendor. Click Find bills to pay, change amounts or click Leave out for any bill you're not paying yet, choose the Date paid and the account it's Paid from, then click Pay with the total.",
          "One vendor makes one payment shared across that vendor's open bills. Enter what you're paying against each bill, or click All to pay a bill in full. You can also record an early payment discount.",
        ],
        fields: [
          { label: "Date paid", detail: "When the money left your account." },
          { label: "Paid from", detail: "The bank or card account you're paying from." },
          { label: "Method", detail: "How it was paid. In a batch, each vendor's own method is used." },
          { label: "Reference", detail: "Optional. A check number or transfer reference." },
        ],
        tip: "Every payment you've made is listed under Bills, Payments made, with the bills it settled. Filter by vendor, method or date, and void a payment if needed: it's reversed in your books and the bills are owed again.",
      },
    ],
    afterwards: "For purchases you've already paid, like card or cash receipts, record them as expenses instead of bills.",
    faqs: [
      {
        q: "What's the difference between a bill and an expense?",
        a: "A bill is something you'll pay later: it's recorded as money owed until you pay it. An expense is a purchase you've already paid for, such as a card payment or a cash receipt.",
      },
      {
        q: "Which files can I upload for a bill?",
        a: "A photo or a PDF of the bill. Ailegr reads it to fill in the form and keeps the file with the bill.",
      },
      {
        q: "Can I undo a payment?",
        a: "Yes. In Payments made, choose Void on the payment and give an optional reason. A reversing entry is posted and the bills it paid are owed again.",
      },
    ],
  },

  "record-expenses": {
    intro:
      "An expense in Ailegr is a purchase you've already paid for, like a card payment, a bank transfer or a cash receipt. Upload the receipt and Ailegr reads it for you, adds new payees to your vendors, and suggests the right expense account.",
    beforeYouStart: [
      "Your company set up in Ailegr.",
      "The receipt, as a photo or PDF, if you have one.",
    ],
    steps: [
      {
        title: "Start a new expense",
        start: 10,
        body: [
          "In the left sidebar, under Purchases, click Expenses, then New expense. The expense posts to your books when you record it.",
          "Use Upload a receipt to drop in a photo or PDF. Ailegr reads it to fill in the form and keeps it with the expense.",
        ],
      },
      {
        title: "Choose the payee, payment account and expense account",
        start: 27,
        body: [
          "Enter who you paid. If they're new, Ailegr tells you they'll be added to your vendors when you record the expense.",
          "Choose the account the money came from in Paid from. Under What was bought, Ailegr suggests an expense account, such as 6060 · Travel Expense, based on where this vendor was booked before or what the purchase looks like. Lines without an account go to the suggested one.",
        ],
        fields: [
          { label: "Vendor", detail: "Who was paid.", required: true },
          { label: "Date paid", detail: "When the money left your account." },
          { label: "Receipt number", detail: "Optional." },
          { label: "Paid from", detail: "The bank, card or cash account you paid from." },
          { label: "What was bought", detail: "Description, quantity, price and account for each item." },
        ],
      },
      {
        title: "Record the expense",
        start: 43,
        body: [
          "Check the Summary: Subtotal, any Discount and Tax, and the Total paid. Click Record expense. Ailegr confirms the amount and who it went to, and the expense is in your books with its receipt attached.",
        ],
      },
    ],
    afterwards: "Next, connect your bank side of things: add your bank account and set up import rules.",
    faqs: [
      {
        q: "Do I have to upload a receipt?",
        a: "No. You can type the expense in by hand. Uploading a receipt just fills in the form for you and keeps a copy with the expense.",
      },
      {
        q: "What if the suggested account is wrong?",
        a: "Pick a different account on the line. The suggestion is only used for lines you leave without an account.",
      },
      {
        q: "How do I record something I'll pay later?",
        a: "Enter it as a bill instead. Bills are for purchases you haven't paid yet.",
      },
    ],
  },

  "bank-accounts-and-import-rules": {
    intro:
      "Bring your bank transactions into Ailegr without typing them. Add your bank account and its opening balance, set up import rules for the transactions you see every month, then import your bank statement and let rules and AI categorise each line before anything posts.",
    beforeYouStart: [
      "Your company set up in Ailegr.",
      "Your bank balance on the day your books start.",
      "A bank statement exported as a CSV or Excel file.",
    ],
    steps: [
      {
        title: "Add your bank account",
        start: 9,
        body: [
          "Add the account in your Chart of accounts with New account. Accounts coded 1000 to 1199 are treated as bank and cash accounts, and credit card liabilities as cards, so they appear on the Banking page.",
        ],
        tip: "Give each account a clear name, such as Operating Checking, so it's easy to pick when you pay or import.",
      },
      {
        title: "Set the opening balance",
        start: 41,
        body: [
          "On the Banking page, choose Opening balance for the account. Enter the date your books start and the balance the bank showed that morning, then click Set opening balance.",
          "Ailegr posts the difference from your books against Owner Equity the day before, so your bank account starts at the right figure.",
        ],
        fields: [
          { label: "Books start on", detail: "The first day you're keeping books in Ailegr." },
          { label: "Balance that morning", detail: "What the bank showed at the start of that day." },
        ],
      },
      {
        title: "Create import rules",
        start: 52,
        body: [
          "Import rules tell Ailegr where recurring transactions go, for example any line containing UBER goes to Travel Expense. Open Settings, Import rules and click New rule.",
          "Test it with Try a description: paste a line from a statement and Ailegr shows where it would go. To add many rules at once, use Import from a file with a CSV or Excel file. Download a sample file shows the layout, and each row is marked as new, a change, already there, or a problem.",
        ],
        fields: [
          {
            label: "Description contains",
            detail: "Not case sensitive. Use the part of the description that names who it is, not dates or card numbers.",
            required: true,
          },
          { label: "Applies to", detail: "Money out, Money in, or Money in or out." },
          { label: "Goes to", detail: "The account those lines are recorded in.", required: true },
        ],
      },
      {
        title: "Import your bank statement",
        start: 102,
        body: [
          "Go to Journal entries and click Import, or choose Bank statement import from the New button on the dashboard. Choose your CSV or Excel file. Ailegr detects that it's a bank statement and its columns; choose the bank account the statement is for and the date order, then continue.",
          "Choose Categorize with AI or Categorize manually. Ailegr then shows what it did: how many lines your rules filled in, how many the AI categorised, how many still need an account, and the credits it used.",
        ],
      },
      {
        title: "Review and post",
        start: 134,
        body: [
          "Review the entries. Pick an account for any that still need one, or use one account for all of them; entries left without an account aren't posted. Use Remember to save a new import rule from a line so it's handled automatically next time.",
          "Nothing is posted yet when the import finishes: the entries wait as drafts. An owner or admin checks them and posts them, several at a time, from the journal's Drafts. If an import was a mistake, Undo import voids every entry it posted.",
        ],
      },
    ],
    afterwards: "With your transactions in, reconcile the account against your bank statement so your books and the bank agree.",
    faqs: [
      {
        q: "Why doesn't my bank account show on the Banking page?",
        a: "Banking lists accounts coded 1000 to 1199 (bank and cash) and credit card liabilities. Check the account's code and type in your chart of accounts.",
      },
      {
        q: "Do import rules change entries I've already posted?",
        a: "No. Rules apply to later imports. Deleting a rule doesn't change entries already posted either.",
      },
      {
        q: "What file formats can I import?",
        a: "CSV or Excel files. Ailegr detects the columns, and you choose the date order (month/day/year, day/month/year or year-month-day).",
      },
    ],
  },

  "bank-reconciliation": {
    intro:
      "A bank reconciliation checks that your books match your bank statement. In Ailegr you enter the statement's dates and ending balance, match or tick the transactions that cleared, and complete it once the difference is exactly zero.",
    beforeYouStart: [
      "Your bank account set up in Ailegr, with its transactions recorded or imported.",
      "Your bank statement for the period: its start and end dates and ending balance, and optionally the statement file.",
    ],
    steps: [
      {
        title: "Start a reconciliation",
        start: 8,
        body: [
          "Open Banking. Each bank and card account shows when it was last reconciled and how many transactions haven't cleared yet. Click Reconcile on the account.",
          "Enter the statement period and the ending balance from your statement, then click Start reconciling. If a reconciliation is already under way, the button says Continue reconciling instead.",
        ],
        fields: [
          { label: "Statement from, Statement to", detail: "The dates your bank statement covers." },
          { label: "Ending balance", detail: "The closing balance printed on the statement.", required: true },
        ],
      },
      {
        title: "Tick cleared transactions",
        start: 25,
        body: [
          "Upload the statement file to match lines automatically: each statement line is paired with a transaction in your books of the same amount. For a line that isn't in your books yet, click Record it, choose the account, and Record and pair.",
          "Or tick the transactions in your books that appear on the statement by hand. Hide cleared keeps the list short, and Tick every transaction is there when everything matches.",
          "The Totals panel shows the statement ending balance and the difference as you go.",
        ],
        tip: "Stuck on a difference? Click Ask AI next to it and the AI assistant helps you track it down.",
      },
      {
        title: "Complete the reconciliation",
        start: 46,
        body: [
          "When the difference is exactly $0.00, click Complete. Ailegr saves the reconciliation, and you can download its Report for your records.",
          "Reconciliations are listed on the Banking page. You can Reopen one later if something changes, or delete it.",
        ],
      },
    ],
    afterwards: "Reconcile every bank and card account each month, after the statement arrives, to keep your books accurate.",
    faqs: [
      {
        q: "Why can't I complete the reconciliation?",
        a: "Complete only works when the difference is exactly zero. Look for transactions on the statement that aren't in your books (use Record it), or ticked items that didn't clear.",
      },
      {
        q: "What statement files can I upload?",
        a: "A statement export with a date, description and amount (or money in and money out columns). You choose the date order, and can flip the signs if your bank shows them the other way round.",
      },
      {
        q: "Can I change a completed reconciliation?",
        a: "Yes. Open it from the Banking page and choose Reopen.",
      },
    ],
  },

  "chart-of-accounts": {
    intro:
      "Your chart of accounts is the list of every account your transactions are recorded in: bank accounts, income, expenses, assets and so on. Ailegr starts every company with a standard chart, and you can add accounts one at a time or several at once with the AI assistant.",
    beforeYouStart: ["Your company set up in Ailegr.", "Owner or admin access to add or change accounts."],
    steps: [
      {
        title: "Add a new account",
        start: 10,
        body: [
          "In the left sidebar, under Accounting, click Chart of accounts. Filter by account type, or search by code or name. Each account shows its code, detail type and balance, with tags for default, contra and inactive accounts.",
          "Click New account. Choose the type and Ailegr suggests the next free code for it. Give it a name, and optionally a detail type and a parent account to group it under.",
        ],
        fields: [
          { label: "Type", detail: "Asset, liability, equity, revenue or expense.", required: true },
          { label: "Code", detail: "Suggested for you; change it if you number accounts your own way.", required: true },
          { label: "Name", detail: "For example Marketing Software.", required: true },
          { label: "Detail type", detail: "Optional, such as Operating Expense. Shown beside the account to group it." },
          { label: "Under", detail: "Another account this one rolls up into, or Top level." },
        ],
        tip: "Tick Contra account for an account that grows on the opposite side to its type, like accumulated depreciation or sales returns.",
      },
      {
        title: "Bulk-add accounts with AI",
        start: 46,
        body: [
          "To add several accounts at once, open the AI assistant and list them, for example: add Website Hosting, Professional Memberships and Staff Training Materials as expense accounts.",
          "The assistant prepares the accounts with codes on an approval card. Check them and click Approve.",
        ],
      },
    ],
    afterwards: "With your accounts in place, record adjustments and opening balances with journal entries.",
    faqs: [
      {
        q: "Can I delete an account?",
        a: "You can deactivate an account to hide it from pickers; its history stays in your books, and you can reactivate it later. Unused accounts can be deleted.",
      },
      {
        q: "Who can change the chart of accounts?",
        a: "Owners and admins.",
      },
      {
        q: "Can I import my existing chart of accounts?",
        a: "Yes. Every plan includes bulk chart of accounts import from a CSV or Excel file.",
      },
    ],
  },

  "journal-entries": {
    intro:
      "Journal entries record anything that isn't an invoice, bill or expense: adjustments, accruals, opening balances or corrections. Create them by hand, with debits and credits that must balance, or upload many at once from a spreadsheet.",
    beforeYouStart: [
      "Your chart of accounts set up.",
      "For uploads: a CSV or Excel file of entries or a bank statement.",
    ],
    steps: [
      {
        title: "Create a journal entry",
        start: 11,
        body: [
          "In the left sidebar, under Accounting, click Journal entries, then New entry. Each line debits or credits one account, and debits must equal credits to post.",
          "Fill in the entry details, then add lines: pick an account by name or code, add a description, and enter a debit or a credit. Use Add a line for more. The Totals show Debits, Credits and the Difference.",
          "Click Post entry to record it, or Save draft to finish later.",
        ],
        fields: [
          { label: "Title", detail: "What the entry is for, for example Accrue October rent." },
          { label: "Date", detail: "The date it belongs to." },
          { label: "Reference", detail: "Optional. Your own document number." },
          { label: "Account, Description, Debit, Credit", detail: "One line per account. Class is optional." },
        ],
        tip: "To undo a posted entry, void it. Ailegr posts a reversing entry automatically, so your history stays complete.",
      },
      {
        title: "Upload journal entries from a file",
        start: 56,
        body: [
          "Click Import and choose a CSV or Excel file. Sample files (a ledger sample and a bank statement sample) show what Ailegr expects. Ailegr detects what the file is and its columns; check them, pick the date order, and continue.",
        ],
        fields: [
          { label: "Bank statement", detail: "One row per transaction. Each becomes an entry between your bank account and the account you pick." },
          { label: "One account per row", detail: "A list such as expenses: each row names one account and amount, and you pick the other side." },
          { label: "Debit and credit per row", detail: "Each row names both accounts and one amount." },
          { label: "Multi-line entries", detail: "A ledger export, one row per line, grouped into entries." },
        ],
      },
      {
        title: "Review and post",
        start: 82,
        body: [
          "Categorise the entries with AI or by hand, then review them. Show only the entries that need something, and pick accounts for any still missing one.",
          "Imported entries wait as drafts. An owner or admin posts them, several at a time, from the journal's Drafts. Earlier imports are listed too, and Undo import voids every entry an import posted, each reversed on its own date.",
        ],
      },
    ],
    afterwards: "Next, set up the products and services you sell so invoices and bills fill in for you.",
    faqs: [
      {
        q: "Why can't I post my entry?",
        a: "Debits must equal credits. Check the Difference under Totals: it must be zero before the entry can post.",
      },
      {
        q: "How do I correct a posted entry?",
        a: "Void it and create a new one. Voiding posts an automatic reversal; if the original period is closed, the reversal lands in the current period.",
      },
      {
        q: "Can AI help with an import?",
        a: "Yes. Choose Categorize with AI and it fills in accounts for the entries, alongside your import rules. AI bulk journal-entry suggestions are included in every plan.",
      },
    ],
  },

  "products-and-inventory": {
    intro:
      "Products and services are what you sell or buy. Set them up once and invoices and bills fill in their price, cost and account. Stocked goods are tracked as inventory: Ailegr knows what's on the shelf, what it cost (first in, first out), and records the cost of goods sold when you sell.",
    beforeYouStart: ["Your company set up in Ailegr.", "For stocked goods: what you have on hand today and what it cost."],
    steps: [
      {
        title: "Create a product",
        start: 11,
        body: [
          "In the left sidebar, under Operations, click Products & services, then New product. Choose the type, then fill in the details and prices.",
        ],
        fields: [
          { label: "Stocked goods", detail: "Counted, with a cost of goods when sold." },
          { label: "Service", detail: "Work or fees; nothing is stocked." },
          { label: "Name, SKU, Barcode, Unit", detail: "How you identify it. Search works on name, SKU and barcode.", required: false },
          { label: "Description", detail: "Shown on invoices and bills." },
          { label: "Selling price, Purchase cost", detail: "What you charge, and optionally what you pay." },
          { label: "Usual vendor", detail: "Who you normally buy it from." },
        ],
      },
      {
        title: "Set its accounts and opening stock",
        start: 31,
        body: [
          "Choose the accounts its sales and costs are recorded in. For stocked goods, Opening stock records what's on the shelf today, posted to your books against owner's equity.",
        ],
        fields: [
          { label: "Sales account", detail: "Where its sales are recorded." },
          { label: "Cost of goods account, Inventory account", detail: "For stocked goods: what it cost when sold, and its value while on the shelf." },
          { label: "Opening stock", detail: "Optional: Quantity, Cost each, and the date it was Counted on." },
        ],
      },
      {
        title: "Track stock value and insights",
        start: 45,
        body: [
          "The products list shows each item's price, unit cost, margin, units sold in the last 30 days, quantity on hand, stock value and days on hand.",
          "Insights flag what needs a look: out of stock, running low, slow moving, aged stock, thin margins, and your best and worst sellers, alongside your stock value, revenue and gross margin for the last 30 days. Valuation shows what your stock is worth.",
        ],
      },
      {
        title: "Record stock adjustments",
        start: 61,
        body: [
          "After a stock count, or when goods are damaged or lost, open Stock adjustments and click New adjustment so the books match the shelf.",
          "Pick the products and enter the change, such as +5 or -2. A decrease is taken from the oldest stock at what it cost. Click Record adjustment.",
        ],
        fields: [
          { label: "Date, Reason, Reference", detail: "When and why, for example a stock count and its count sheet number." },
          { label: "Set against", detail: "Where the change in value goes, by default 5900 · Inventory Shrinkage." },
        ],
      },
    ],
    afterwards: "Finally, track the bigger things your business owns in the fixed asset register.",
    faqs: [
      {
        q: "How is stock valued?",
        a: "First in, first out. Each product's stock lots show what was received and what's left, and sales take the cost of the oldest stock first.",
      },
      {
        q: "Does selling a stocked product update the books?",
        a: "Yes. When you invoice it, Ailegr records the cost of goods sold and reduces stock automatically.",
      },
      {
        q: "How does stock come in after the opening count?",
        a: "Bills that receive the product into stock add to it, and stock adjustments add or remove it.",
      },
    ],
  },

  "fixed-assets": {
    intro:
      "Fixed assets are things your business owns and uses for more than a year, like vehicles, equipment and computers. Add them to Ailegr's fixed asset register and straight-line depreciation posts itself at every month end.",
    beforeYouStart: [
      "Your company set up in Ailegr.",
      "The asset's cost, purchase date, the date you started using it, and how many months it will last.",
    ],
    steps: [
      {
        title: "Add a fixed asset",
        start: 10,
        body: [
          "In the left sidebar, under Operations, click Fixed assets, then New asset. Fill in the asset and its value. The Summary shows how much will be depreciated and what posts each month as you type.",
        ],
        fields: [
          { label: "Name", detail: "For example Delivery van or Office laptops.", required: true },
          { label: "Category", detail: "Group it, or use Add the standard categories to set them up." },
          { label: "Bought from, Bought on", detail: "Who you bought it from and when." },
          { label: "First used on", detail: "Depreciation starts that month." },
          { label: "Cost", detail: "What it cost.", required: true },
          { label: "Worth at the end", detail: "Optional. What it should sell for after its life." },
          { label: "Useful life, in months", detail: "How long you expect to use it.", required: true },
        ],
      },
      {
        title: "Record the purchase",
        start: 33,
        body: [
          "Under The purchase in your books, choose Post it now to record the cost against the account it was paid from (or equity, for something you already owned). Choose Already recorded only if a bill or expense already coded it to the asset account.",
          "Add any notes, such as the serial number, location or warranty, and click Add asset.",
        ],
      },
      {
        title: "Read the depreciation schedule",
        start: 49,
        body: [
          "The asset's page shows its cost, depreciation to date, book value and next depreciation, with the method (straight line, monthly) and the accounts it uses.",
          "History lists what has posted, and Depreciation still to come shows every month end ahead with its depreciation and the book value after.",
        ],
        tip: "When you sell or scrap an asset, use Dispose: enter what it sold for (0 for a write-off) and where the money went, and Ailegr records the gain or loss.",
      },
      {
        title: "Check the register before month end",
        start: 67,
        body: [
          "The Fixed assets list shows every asset's cost, book value and next depreciation, filtered by In use, Fully depreciated or Disposed. Book vs tax compares book and tax depreciation.",
          "Before closing a month, open Ledger tie-out: it compares the asset register against your ledger at a date. Both should agree and the month's depreciation should have posted. If they don't, Ask AI helps you find out why.",
        ],
      },
    ],
    afterwards: "That's the full Ailegr tutorial series. Explore the rest of Help & demos any time, or start your free trial.",
    faqs: [
      {
        q: "Do I have to post depreciation myself?",
        a: "No. Straight-line depreciation posts by itself at each month end, starting in the month the asset was first used.",
      },
      {
        q: "I already entered the purchase as a bill. What do I choose?",
        a: "Choose Already recorded, but only if that bill or expense coded the cost to the asset account. Otherwise choose Post it now.",
      },
      {
        q: "What happens when I dispose of an asset?",
        a: "Ailegr records the sale or write-off, works out the gain or loss, and stops future depreciation.",
      },
    ],
  },
};
