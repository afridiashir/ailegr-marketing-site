/**
 * Bills by email: the feature page's copy. Source of truth: the product
 * (ailegr-2026, live since 22 Dec 2026). Only state what it does today.
 */

export const BILLS_BY_EMAIL_PATH = "/features/bills-by-email";

export const BILLS_BY_EMAIL_UPDATED = "2026-12-23";

export const billsByEmailSummary =
  "Give each company its own email address for bills. Vendors send invoices to it, Ailegr checks the sender, reads every invoice and credit note with AI, checks the numbers and drafts the bill. A person reviews it and posts it.";

export const steps = [
  {
    title: "Get your address",
    body: "Each company gets its own address, like yourcompany-7k2p@bills.ailegr.com. Give it to your vendors, or forward bills to it yourself.",
  },
  {
    title: "Ailegr checks the sender",
    body: "Only trusted senders get through. Every email is checked for forgery, and mail from anyone else is held for you to look at.",
  },
  {
    title: "AI reads each bill",
    body: "Each attachment is sorted first. Every invoice and credit note is read: vendor, number, dates, lines, tax and totals, with the math checked.",
  },
  {
    title: "You review and post",
    body: "The bill waits in your Bill inbox with the file beside it. Check it, change anything, then post it. Nothing posts on its own.",
  },
];

export const senderChecks = [
  { title: "Trusted senders only", body: "Trust one address, or everyone at a vendor by writing @vendor.com. Your own team is always trusted." },
  { title: "Forged mail is caught", body: "Every email is checked with SPF, DKIM and DMARC. Mail that pretends to come from someone else is held, and that sender is never trusted." },
  { title: "Held for 30 days", body: "Mail from unknown senders waits 30 days for you to release or discard it. Or have it thrown away at once." },
  { title: "Nobody is told", body: "Ailegr never replies to a sender, so whoever sent a fake bill learns nothing." },
  { title: "Safe previews", body: "Held mail shows the sender, subject, date, attachment names and a short text preview, with links switched off." },
  { title: "Kept as evidence", body: "Every email is kept exactly as it arrived, and you can download the original (.eml)." },
];

export const readingPoints = [
  "Invoices and credit notes in PDF or as images (scans and phone photos are read too)",
  "Each attachment sorted first: invoice, credit note, statement, receipt, quote or order, remittance. Logos and signatures are ignored",
  "Three invoices in one email become three bills. Statements are kept on the email and never booked",
  "Vendor, invoice number, date, due date, each line, discount, tax, total and amount due",
  "The math checked: lines, tax and totals must add up, or the bill is flagged",
  "A credit note becomes a credit, posted to the same account as the charge it credits",
  "A bill that says it is already paid is shown as paid",
];

export const draftPoints = [
  { title: "Vendor matched", body: "Found by the sender's address, their email domain or the name on the bill. A new vendor is proposed for you to confirm." },
  { title: "Accounts chosen", body: "From the vendor's default account, then how you coded their past bills, then an AI suggestion, which is always labelled so you can check it." },
  { title: "Duplicates caught", body: "A bill already in your books, or one that looks like it, is flagged before you post it twice." },
  { title: "Closed periods respected", body: "A bill dated in a closed period is flagged instead of posted." },
];

export const redFlags = [
  { title: "Bank details changed", body: "The bank account on the bill differs from the one you have for that vendor." },
  { title: "Unusual amount", body: "The total is far above what this vendor usually bills." },
  { title: "First bill", body: "The first bill from a vendor always goes to a person." },
];

export const reviewPoints = [
  "Four lists: To review, Ready to post, Posted and Rejected",
  "The bill's file beside its fields: change the vendor, lines, accounts, tax or dates, or split a line across accounts",
  "Post, Post and next, or Reject with a reason",
  "Post all the bills that are ready at once, after confirming how many and for how much",
  "Bills with an AI-picked account or a new vendor always wait for review",
  "Reverse a posted bill and reopen it, if it was wrong",
  "Who posted or rejected each bill, and when, is recorded",
];

export const linkAndForward = [
  {
    title: "Bills sent as a link",
    body: "Many vendors email a link instead of a file. When the sender is verified, Ailegr downloads the PDF safely by itself. Otherwise the bill waits with a Download it button: open the link, download the file and upload it.",
  },
  {
    title: "Bills your team forwards",
    body: "Anyone in your team can forward a bill from the address they sign in with. Ailegr reads who the original vendor was and uses that vendor, not the person who forwarded it.",
  },
  {
    title: "Mailboxes that forward on their own",
    body: "If a mailbox of yours, such as ap@yourcompany.com, forwards bills automatically, add it as a trusted sender and its bills come through. A forged original is still caught.",
  },
];

export const stayInformed = [
  { title: "A count in the menu", body: "Bill inbox shows how many bills are waiting to be reviewed or posted." },
  { title: "On your dashboard", body: "How many bills are ready to post and how many need review, with their totals. One click opens the list." },
  { title: "A daily email", body: "Once a day, admins get a short email when mail was held or new bills came in. It can be turned off." },
];

export const billsByEmailFaqs = [
  {
    q: "Does Ailegr post bills on its own?",
    a: "No. Every bill waits for a person to post it. Bills that are read cleanly go to Ready to post, and you can post those together after confirming the count and total.",
  },
  {
    q: "What happens to email from someone I haven't trusted?",
    a: "It is held for 30 days (or thrown away at once, if you choose). Nothing in it is read or booked. You can release it, and trust its sender at the same time, or discard it. The sender is never told.",
  },
  {
    q: "Can someone fake an email from my vendor?",
    a: "Ailegr checks every email with SPF, DKIM and DMARC. An email that fails, so that it pretends to come from someone else, is held even if that vendor is trusted, and its sender is never trusted.",
  },
  {
    q: "Does reading bills use AI credits?",
    a: "Yes. Reading a bill uses AI credits from your plan. A typical bill uses 2 to 3 credits. If you run out, bills wait and are read once credits are added.",
  },
  {
    q: "How long is the original email kept?",
    a: "Held mail is kept 30 days. An email that became a bill is kept for 30 days after the bill was posted or rejected, and you can download it. The bill's file stays on the posted bill for good.",
  },
  {
    q: "Who can use it?",
    a: "Permissions follow your roles: who may see the Bill inbox, who may change its senders and settings, and who may post bills.",
  },
  {
    q: "Can another system read the bills?",
    a: "Yes. A company owner can make an API key so another system, such as your ERP, reads the bills that came by email. A key works for one company only, does only what you allow, and can be revoked at once.",
  },
];
