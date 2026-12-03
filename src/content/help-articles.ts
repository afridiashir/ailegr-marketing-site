/**
 * Written guides shown under each Help & demos video.
 * Field names, options and messages match the Ailegr app (apps/dashboard in the product codebase).
 * Each article's steps follow the chapters of its video, in the same order.
 */

import { moreHelpArticles } from "./help-articles-more";

export type ArticleField = { label: string; detail: string; required?: boolean };

export type ArticleStep = {
  title: string;
  /** Where this step starts in the video, in seconds (videos with YouTube chapters). */
  start?: number;
  /** Paragraphs. */
  body: string[];
  fields?: ArticleField[];
  tip?: string;
};

export type HelpArticle = {
  intro: string;
  beforeYouStart: string[];
  steps: ArticleStep[];
  afterwards: string;
  faqs: { q: string; a: string }[];
};

const coreHelpArticles: Record<string, HelpArticle> = {
  "create-your-account": {
    intro:
      "Your Ailegr account is your personal login. You create it once, then use it to set up your company, invite your team and keep your books. It takes about two minutes and you only need a name, a work email and a password.",
    beforeYouStart: [
      "A work email address you can open: it becomes your sign-in, and you may be asked to confirm it.",
      "About two minutes.",
    ],
    steps: [
      {
        title: "Start your free trial",
        body: [
          "Go to ailegr.com and click Start free trial, or open app.ailegr.com/sign-up directly. You'll land on the Create your account page, which says you can set up Ailegr in a couple of minutes and add your company next.",
          "If you already have an account, use the Sign in link at the bottom of the page instead.",
        ],
      },
      {
        title: "Enter your full name",
        body: ["Type your first and last name in Full name. Ailegr keeps it on your account and uses it to greet you on your dashboard."],
        fields: [{ label: "Full name", detail: "Your name, up to 120 characters.", required: true }],
      },
      {
        title: "Enter your work email",
        body: [
          "Type the email address you'll use to sign in. Use an address you can open right now: depending on how sign-up is set up, Ailegr may email you a link to confirm it.",
        ],
        fields: [{ label: "Work email", detail: "Your sign-in address, for example you@company.com.", required: true }],
        tip: "Use your own address rather than a shared inbox. Teammates get their own logins later, when you invite them.",
      },
      {
        title: "Choose a password",
        body: [
          "Pick a password and watch the checklist under the field. Each rule ticks off as you type, and you can show or hide what you've typed with the eye icon.",
        ],
        fields: [
          { label: "At least 8 characters", detail: "Longer is better." },
          { label: "A letter", detail: "Any letter, upper or lower case." },
          { label: "A number", detail: "At least one digit." },
        ],
      },
      {
        title: "Create your account",
        body: [
          "Once your name and email are filled in and all three password rules are ticked, the Create account button turns on. Click it.",
          "Usually you're signed straight in and taken to set up your company. If Ailegr asks you to confirm your email instead, you'll see a Check your email page: open the link in that email to activate your account, then sign in.",
        ],
        tip: "No email after a few minutes? Look in your spam or junk folder. If you typed the address wrong, click Start again on the Check your email page.",
      },
    ],
    afterwards: "Next, set up your company: give it a name and fill in the profile that appears on your invoices.",
    faqs: [
      {
        q: "Why is the Create account button greyed out?",
        a: "It turns on only when Full name and Work email are filled in and the password meets all three rules: at least 8 characters, a letter and a number.",
      },
      {
        q: "I didn't get the confirmation email. What now?",
        a: "Give it a few minutes and check your spam or junk folder. If the address was mistyped, choose Start again and enter the right one.",
      },
      { q: "I already have an account.", a: "Use the Sign in link at the bottom of the sign-up page, or go to app.ailegr.com/sign-in." },
    ],
  },

  "set-up-your-company": {
    intro:
      "Each company in Ailegr has its own set of books, starting with a ready-made chart of accounts and nothing posted. This guide shows how to create a company, then fill in the company profile that appears on your invoices and sets your fiscal year.",
    beforeYouStart: [
      "An Ailegr account (see Create your account).",
      "Your company's legal name, contact details and address.",
      "The month your fiscal year starts, and whether you charge US sales tax or VAT.",
    ],
    steps: [
      {
        title: "Start a new company",
        body: [
          "The first time you sign in, Ailegr opens the Set up your company screen for you, so you can go straight to the next step.",
          "To add another company later, click your company's name in the top bar and choose New company, or open the Account menu (your initials, top right) and choose New company.",
        ],
        tip: "Bookkeepers and accountants can keep every client as a separate company under one login, and switch between them from the top bar.",
      },
      {
        title: "Name it",
        body: [
          "Type the name of the company whose books you'll keep and click Create company. You can change it later.",
          "Ailegr sets the new company up with its own chart of accounts and switches you to it. When you add a second company, you'll see a short confirmation that it's ready.",
        ],
        fields: [{ label: "Company name", detail: "Up to 200 characters.", required: true }],
      },
      {
        title: "Open your company settings",
        body: [
          "Go to Settings. The Company tab opens first. Until the profile is filled in, a note reminds you that it appears on invoices and sets your fiscal year.",
          "Owners and admins can change the profile. Members can see it but not edit it.",
        ],
      },
      {
        title: "Fill in the company profile",
        body: ["The Company and Address sections are how your business appears on invoices and other documents."],
        fields: [
          { label: "Legal name", detail: "Your registered business name, as it should appear on invoices." },
          {
            label: "Other names",
            detail: "Optional. Trading names, separated by commas. Ailegr uses them to recognise your company on scanned documents.",
          },
          { label: "Email, Phone, Website", detail: "Contact details printed on your invoices." },
          { label: "Street, Street line 2", detail: "Your business address. Line 2 is optional." },
          { label: "City, State, ZIP / postcode, Country", detail: "The rest of your address. Country defaults to US." },
        ],
      },
      {
        title: "Set up your books and save",
        body: ["The Books section controls how your periods and taxes are kept. When you're done, click Save profile. Undo changes puts back what was there before."],
        fields: [
          { label: "Fiscal year starts in", detail: "The month your financial year begins. Reports and the year-end close use it." },
          { label: "Tax", detail: "Not set, US sales tax, or VAT." },
          { label: "Time zone", detail: "Start typing to pick one, for example America/New_York." },
        ],
        tip: "Changing the fiscal year start later moves the periods every report and the year-end close use. Years you've already closed stay closed.",
      },
    ],
    afterwards: "Your company is ready. Next, take a quick tour of your dashboard so you know where everything is.",
    faqs: [
      {
        q: "Can I keep books for more than one company?",
        a: "Yes. Each company has its own books and chart of accounts. Add one with New company and switch between them from the company name in the top bar.",
      },
      { q: "Who can edit the company profile?", a: "Owners and admins. Members can view it but can't change it." },
      {
        q: "Where does the company profile appear?",
        a: "On your invoices and their PDFs. The fiscal year and tax settings also shape your reports and dashboard.",
      },
    ],
  },

  "add-a-new-customer": {
    intro:
      "Customers are the people and businesses you invoice. Set a customer up once with their contact and billing details, and every invoice you create for them fills in their email, due date and revenue account automatically.",
    beforeYouStart: [
      "Your company set up in Ailegr.",
      "The customer's name and email address. Everything else is optional.",
    ],
    steps: [
      {
        title: "Open Customers",
        body: [
          "In the left sidebar, under Sales, click Customers. You'll see everyone you've added, and you can search by name, company or email.",
        ],
      },
      {
        title: "Start a new customer",
        body: [
          "Click New customer. A panel slides in beside the list, titled New customer: who you invoice, with name and email needed.",
        ],
        tip: "You can also add a customer while writing an invoice: click New next to the Customer field and they're picked for that invoice once saved.",
      },
      {
        title: "Add their name and email",
        body: ["These two are the only required fields. The email is where invoices are sent, so check it carefully."],
        fields: [
          { label: "Name", detail: "The customer's name, up to 200 characters.", required: true },
          { label: "Email", detail: "Where their invoices go.", required: true },
          { label: "Company, Phone, Website", detail: "Optional contact details." },
        ],
      },
      {
        title: "Add their company and address",
        body: ["Fill in the company name in Contact if it's different from the customer's name, then their address under Address."],
        fields: [
          { label: "Street", detail: "Their street address." },
          { label: "City, State, ZIP / postcode", detail: "The rest of their address." },
        ],
      },
      {
        title: "Choose billing options",
        body: ["Billing options set how invoices for this customer behave, so you don't have to set them on every invoice."],
        fields: [
          {
            label: "Payment terms",
            detail: "Due on receipt, Net 7, Net 15, Net 30, Net 45 or Net 60. New customers start on Net 30. Invoices use it to fill in the due date.",
          },
          { label: "Revenue account", detail: "Where their sales are recorded. Leave it on The usual sales account unless you track them separately." },
          { label: "Default class", detail: "Shown if you use classes. New invoices for this customer start with it." },
          {
            label: "Send overdue reminders",
            detail: "On by default. Emails the customer when an invoice passes its due date, on your company's reminder schedule.",
          },
          { label: "Credit hold", detail: "Warns you before a new invoice is made for this customer, until you take the hold off." },
          { label: "Notes", detail: "Private notes. Only you and your team see them." },
        ],
      },
      {
        title: "Add the customer",
        body: [
          "Click Add customer. The customer appears in your list and a confirmation says they've been added.",
          "If you already have a customer with the same name, Ailegr shows them first. Click Save anyway to keep both; lists show each one's email so you can tell them apart. Two customers can't share the same email address.",
        ],
      },
    ],
    afterwards: "Your customer is ready to invoice. Next, create your first customer invoice.",
    faqs: [
      {
        q: "How do I change a customer's details later?",
        a: "Click the customer in your Customers list, change what you need and click Save changes. Invoices already sent keep the details they were sent with.",
      },
      {
        q: "Can I remove a customer?",
        a: "Owners and admins can deactivate a customer from their panel. They leave the list and can't be invoiced, but their invoices and payments stay in your books.",
      },
      {
        q: "What does Net 30 mean?",
        a: "The invoice is due 30 days after its date. Ailegr works out the due date for you from the customer's payment terms.",
      },
    ],
  },

  "create-a-customer-invoice": {
    intro:
      "An invoice in Ailegr is posted to your books as a proper double entry when you create it, and takes the next invoice number. This guide walks through building an invoice, checking the totals, creating it and emailing it to your customer with its PDF attached.",
    beforeYouStart: [
      "At least one customer (you can also add one from the invoice itself).",
      "Optional: products and services you sell, so prices and accounts fill in for you.",
    ],
    steps: [
      {
        title: "Start a new invoice",
        body: [
          "In the left sidebar, under Sales, click Invoices, then New invoice.",
          "The invoice posts to your books, and takes its number, only when you create it. To finish later, use Save as draft: drafts don't touch your books.",
        ],
      },
      {
        title: "Choose the customer",
        body: [
          "Pick the customer from the Customer list, or click New to add one on the spot. Their email and payment terms show under the field.",
          "The due date fills in from their payment terms, with a note such as From Daniel Brooks's terms: Net 30. Change it by hand if you need to.",
        ],
        fields: [
          { label: "Customer", detail: "Who the invoice is for.", required: true },
          { label: "Invoice number", detail: "Leave it empty to use the next number, shown as a hint in the field." },
          { label: "Invoice date", detail: "Today by default." },
          { label: "Due date", detail: "Filled in from the customer's payment terms." },
          { label: "Class", detail: "Shown if you use classes. Starts with the customer's default class." },
        ],
        tip: "If the customer is on credit hold, Ailegr warns you here so you can check before billing them more.",
      },
      {
        title: "Add line items",
        body: [
          "Each line has a description, quantity and price, and Ailegr works out the amount. Click Add line for more lines, or the bin icon to remove one.",
          "Under each line you can pick a saved Product, which fills in its description, price and account, or leave it as a Custom item. Account sets where that line's revenue is recorded: by default the customer's revenue account, or Services revenue (4020).",
        ],
        fields: [
          { label: "Description", detail: "What you're charging for.", required: true },
          { label: "Qty", detail: "How many." },
          { label: "Price", detail: "Price per unit." },
        ],
        tip: "For stock items, Ailegr shows how many you have on hand and warns you if there isn't enough.",
      },
      {
        title: "Check the summary and add a note",
        body: [
          "The Summary panel shows the Subtotal, any Discount and Tax, and the Total. Discount and Tax can each be an amount ($) or a percentage (%): click the symbol to switch.",
          "Use Note on the invoice for anything the customer should see, such as bank details or a thank-you. It's printed on the invoice and its PDF.",
        ],
        fields: [
          { label: "Note on the invoice", detail: "Optional, up to 500 characters. Shown on the invoice and its PDF." },
          { label: "Paid now (record a payment)", detail: "Tick it if you've already been paid. Enter the Amount received and the account it went Into." },
          { label: "Repeat", detail: "Owners and admins can make the invoice recur on a schedule." },
        ],
      },
      {
        title: "Create the invoice",
        body: [
          "Click Create invoice (or Create and repeat if you turned on Repeat). Ailegr posts it to your books, gives it its number and opens the invoice, with a confirmation such as INV-2026-0002 created for Daniel Brooks.",
        ],
      },
      {
        title: "Send it to your customer",
        body: [
          "On the invoice page, click Email. The invoice goes with its PDF attached, and replies come to your company's email.",
          "To is filled in with the customer's email. Add an optional Message to replace the standard greeting, or click Write with AI and choose Friendly, Neutral or Firm to have one drafted for you. Read it before it goes out, then click Send.",
        ],
        tip: "From the same page you can also download the PDF, record a payment when it arrives, and use Copy pay link to share a Pay Now link so the customer can pay online by card or ACH. Online payments are set up under Settings, Online payments.",
      },
    ],
    afterwards:
      "Your invoice is in your books and with your customer. If it passes its due date unpaid, Ailegr can send overdue reminders automatically for customers who have them turned on.",
    faqs: [
      {
        q: "Can I change an invoice after creating it?",
        a: "Owners and admins can choose Edit invoice from the More actions menu on an unpaid invoice dated in an open period. It keeps its number and Pay Now link. Otherwise, use Duplicate to start a new invoice from it.",
      },
      {
        q: "What's the difference between a draft and a created invoice?",
        a: "A draft is saved exactly as you left it but doesn't touch your books or take a number. Creating the invoice posts it and numbers it.",
      },
      {
        q: "Does Write with AI cost anything?",
        a: "It can use AI credits from your plan; Ailegr shows any credits used under the message. Every plan includes monthly AI credits, and they refill every month.",
      },
    ],
  },
};

export const helpArticles: Record<string, HelpArticle> = { ...coreHelpArticles, ...moreHelpArticles };
