/**
 * The default escalation ladder and its message templates.
 *
 * Tone rules (legal + brand): polite, professional, firm — never
 * threatening. Reminders are sent in the client's name. The final notice
 * says next steps are "at the discretion of {company_name}" and makes no
 * legal threats. Escalation to legal/collections is always the client's
 * own decision, outside PayChase.
 */

export type Channel = "whatsapp" | "email" | "sms";
export type Tone = "friendly" | "professional" | "firm";

export interface LadderStepDef {
  step: number;
  dayOffset: number;
  label: string;
  channel: Channel;
  /** Adds a call-reminder task for the client at this step. */
  createsCallTask?: boolean;
}

export const DEFAULT_LADDER: LadderStepDef[] = [
  { step: 0, dayOffset: 1, label: "Friendly nudge", channel: "whatsapp" },
  { step: 1, dayOffset: 7, label: "Firmer reminder", channel: "email" },
  { step: 2, dayOffset: 14, label: "Follow-up + call reminder", channel: "email", createsCallTask: true },
  { step: 3, dayOffset: 30, label: "Final notice", channel: "email" },
];

export interface TemplateVars {
  debtor_name: string;
  company_name: string;
  invoice_number: string;
  amount: string;
  due_date: string;
  days_overdue: number;
  payment_details: string;
}

type StepTemplates = Record<Tone, { subject?: string; body: string }>;

const STEP_TEMPLATES: StepTemplates[] = [
  // Step 0 — Day 1, WhatsApp nudge
  {
    friendly: {
      body: "Hi {debtor_name}! 👋 Quick note from {company_name} — invoice {invoice_number} for {amount} was due on {due_date}. It may have simply slipped through; the invoice PDF and payment details are attached. Thanks so much!\n\n{payment_details}",
    },
    professional: {
      body: "Hello {debtor_name}, this is a courtesy reminder from {company_name}: invoice {invoice_number} for {amount} was due on {due_date}. The invoice and payment details are attached — if payment is already on its way, please disregard this message. Thank you.\n\n{payment_details}",
    },
    firm: {
      body: "Hello {debtor_name}, a reminder from {company_name} that invoice {invoice_number} for {amount} was due on {due_date} and is now outstanding. Payment details are attached; we would appreciate settlement at your earliest convenience.\n\n{payment_details}",
    },
  },
  // Step 1 — Day 7, email
  {
    friendly: {
      subject: "Friendly follow-up — invoice {invoice_number} ({amount})",
      body: "Hi {debtor_name},\n\nHope all is well! Just following up on invoice {invoice_number} for {amount}, which was due on {due_date} — {days_overdue} days ago now. I've attached the invoice again with our payment details below.\n\nIf there's anything holding this up, just reply and let me know — happy to help.\n\n{payment_details}\n\nBest regards,\n{company_name}",
    },
    professional: {
      subject: "Payment reminder — invoice {invoice_number} ({amount})",
      body: "Dear {debtor_name},\n\nOur records show invoice {invoice_number} for {amount}, due {due_date}, remains unpaid ({days_overdue} days overdue). The invoice is attached together with our payment details.\n\nIf payment has already been made, please accept our thanks and disregard this reminder. If there is a question about the invoice, reply to this email and we will resolve it promptly.\n\n{payment_details}\n\nKind regards,\n{company_name}",
    },
    firm: {
      subject: "Outstanding invoice {invoice_number} — {amount}, {days_overdue} days overdue",
      body: "Dear {debtor_name},\n\nInvoice {invoice_number} for {amount} was due on {due_date} and is now {days_overdue} days overdue. We ask that payment be arranged within the next 5 business days, or that you contact us to agree a payment date.\n\nThe invoice and payment details are attached.\n\n{payment_details}\n\nRegards,\n{company_name}",
    },
  },
  // Step 2 — Day 14, email + call reminder task
  {
    friendly: {
      subject: "Checking in again — invoice {invoice_number}",
      body: "Hi {debtor_name},\n\nMe again about invoice {invoice_number} for {amount} ({days_overdue} days past its {due_date} due date). We'd love to get this wrapped up — could you let me know when we can expect payment, or a date that works for you?\n\nI may also give you a quick call this week in case that's easier.\n\n{payment_details}\n\nThanks again,\n{company_name}",
    },
    professional: {
      subject: "Second reminder — invoice {invoice_number} ({amount})",
      body: "Dear {debtor_name},\n\nThis is a second reminder regarding invoice {invoice_number} for {amount}, now {days_overdue} days overdue. We would appreciate either payment or a confirmed payment date by the end of this week. A colleague may also call to make arrangements easier.\n\nPayment details are below and the invoice is attached.\n\n{payment_details}\n\nKind regards,\n{company_name}",
    },
    firm: {
      subject: "Second reminder — invoice {invoice_number}, response requested",
      body: "Dear {debtor_name},\n\nDespite our earlier reminders, invoice {invoice_number} for {amount} remains unpaid {days_overdue} days after its due date of {due_date}. Please arrange payment or contact us with a firm payment date within 5 business days. We will also attempt to reach you by phone.\n\n{payment_details}\n\nRegards,\n{company_name}",
    },
  },
  // Step 3 — Day 30, final notice. No legal threats; next steps are at the
  // client's discretion.
  {
    friendly: {
      subject: "Final reminder — invoice {invoice_number} ({amount})",
      body: "Hi {debtor_name},\n\nThis is our final reminder about invoice {invoice_number} for {amount}, now {days_overdue} days overdue. We really value working with you and would like to resolve this together — please get in touch today so we can agree a way forward.\n\nIf we don't hear back, any further steps will be at the discretion of {company_name}.\n\n{payment_details}\n\nWith thanks,\n{company_name}",
    },
    professional: {
      subject: "Final notice — invoice {invoice_number} ({amount})",
      body: "Dear {debtor_name},\n\nThis is a final notice regarding invoice {invoice_number} for {amount}, which is now {days_overdue} days overdue despite previous reminders. Please settle the invoice or contact us to agree a payment plan within 7 days.\n\nIf we receive no response, any further steps will be at the discretion of {company_name}.\n\n{payment_details}\n\nKind regards,\n{company_name}",
    },
    firm: {
      subject: "Final notice — invoice {invoice_number}, action required",
      body: "Dear {debtor_name},\n\nFinal notice: invoice {invoice_number} for {amount} is {days_overdue} days overdue and previous reminders have gone unanswered. Payment or a confirmed payment plan is required within 7 days.\n\nAbsent a response, next steps will be at the discretion of {company_name}.\n\n{payment_details}\n\nRegards,\n{company_name}",
    },
  },
];

export function renderTemplate(
  step: number,
  tone: Tone,
  vars: TemplateVars,
): { subject?: string; body: string } {
  const tpl = STEP_TEMPLATES[Math.min(step, STEP_TEMPLATES.length - 1)][tone];
  const fill = (s: string): string =>
    s
      .replaceAll("{debtor_name}", vars.debtor_name)
      .replaceAll("{company_name}", vars.company_name)
      .replaceAll("{invoice_number}", vars.invoice_number)
      .replaceAll("{amount}", vars.amount)
      .replaceAll("{due_date}", vars.due_date)
      .replaceAll("{days_overdue}", String(vars.days_overdue))
      .replaceAll("{payment_details}", vars.payment_details);
  return { subject: tpl.subject ? fill(tpl.subject) : undefined, body: fill(tpl.body) };
}
