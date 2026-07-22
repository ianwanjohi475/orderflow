import { PrismaClient } from "@prisma/client";
import { hashSync } from "bcryptjs";
import { feeCalculator } from "../src/lib/services/fees";
import {
  DEFAULT_LADDER,
  renderTemplate,
  type Tone,
} from "../src/lib/services/ladder-templates";

const db = new PrismaClient();

// Deterministic pseudo-random so every reseed produces the same demo.
let rngState = 42;
function rng(): number {
  rngState = (rngState * 1103515245 + 12345) % 2147483648;
  return rngState / 2147483648;
}
function pick<T>(arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

const NOW = new Date();
function daysAgo(n: number): Date {
  return new Date(NOW.getTime() - n * 86400000);
}
function daysAhead(n: number): Date {
  return new Date(NOW.getTime() + n * 86400000);
}
function eur(n: number): string {
  return (
    "€" +
    n.toLocaleString("en-IE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  );
}

const DEBTORS = [
  { name: "Jonas Weber", company: "Weber Bau GmbH", score: 78, channel: "email" },
  { name: "Sofia Lindqvist", company: "Lindqvist Interiors AB", score: 91, channel: "email" },
  { name: "Pieter van Dam", company: "Van Dam Renovaties BV", score: 34, channel: "whatsapp" },
  { name: "Carla Moretti", company: "Moretti Costruzioni SRL", score: 55, channel: "whatsapp" },
  { name: "Tomás Ferreira", company: "Ferreira & Filhos Lda", score: 62, channel: "email" },
  { name: "Anna Kovács", company: "Kovács Épker Kft", score: 47, channel: "email" },
  { name: "Marc Dubois", company: "Dubois Toitures SARL", score: 25, channel: "whatsapp" },
  { name: "Elena Petrova", company: "Petrova Design Studio", score: 88, channel: "email" },
  { name: "Stefan Bauer", company: "Bauer Sanitär GmbH", score: 71, channel: "sms" },
  { name: "Lucía Fernández", company: "Fernández Reformas SL", score: 40, channel: "whatsapp" },
  { name: "Karel Novák", company: "Novák Stavby s.r.o.", score: 58, channel: "email" },
  { name: "Ingrid Halvorsen", company: "Halvorsen Bygg AS", score: 83, channel: "email" },
  { name: "Ahmed El-Sayed", company: "El-Sayed Contracting", score: 52, channel: "whatsapp" },
  { name: "Marta Wiśniewska", company: "Wiśniewska Instalacje", score: 66, channel: "email" },
  { name: "Diederik Claes", company: "Claes Dakwerken BVBA", score: 30, channel: "email" },
];

async function main(): Promise<void> {
  console.log("Seeding PayChase demo data…");

  // Idempotent: wipe domain tables (dependency order) so re-running the
  // seed always produces the same clean demo dataset.
  await db.activityLog.deleteMany();
  await db.recovery.deleteMany();
  await db.promiseToPay.deleteMany();
  await db.message.deleteMany();
  await db.ladder.deleteMany();
  await db.invoice.deleteMany();
  await db.debtor.deleteMany();
  await db.user.deleteMany();
  await db.client.deleteMany();

  // ---------- Client + user ----------
  const client = await db.client.create({
    data: {
      name: "Atlas Building Supplies Ltd",
      industry: "Building materials distribution",
      paymentDetails:
        "Bank transfer to Atlas Building Supplies Ltd\nIBAN: DE89 3704 0044 0532 0130 00 · BIC: COBADEFFXXX\nReference: the invoice number",
      currency: "EUR",
      plan: "success_fee",
      feePercent: 4,
      defaultTone: "professional",
    },
  });

  await db.user.create({
    data: {
      name: "Marta Kowalski",
      email: "demo@paychase.io",
      company: client.name,
      passwordHash: hashSync("demo1234", 10),
      role: "Owner",
      onboardedAt: NOW,
      clientId: client.id,
    },
  });

  // ---------- Debtors ----------
  const debtors = [];
  for (let i = 0; i < DEBTORS.length; i++) {
    const d = DEBTORS[i];
    const slug = d.name.toLowerCase().replace(/[^a-z]+/g, ".");
    debtors.push(
      await db.debtor.create({
        data: {
          clientId: client.id,
          name: d.name,
          company: d.company,
          email: `${slug}@${d.company.toLowerCase().replace(/[^a-z]+/g, "")}.example`,
          phone: `+49 30 ${String(2000000 + i * 13577).slice(0, 7)}`,
          whatsapp: d.channel === "whatsapp" ? `+49 151 ${String(4000000 + i * 9241).slice(0, 7)}` : null,
          preferredChannel: d.channel,
          behaviorScore: d.score,
          doNotChase: i === 7 || i === 11, // Petrova + Halvorsen: reliable, chased manually
          notes:
            i === 7
              ? "Key account — owner prefers to call personally. Do not chase automatically."
              : i === 2
                ? "Slow payer; responds best on WhatsApp after a call."
                : null,
        },
      }),
    );
  }

  // ---------- Invoices ----------
  // 45 invoices across aging buckets and every status.
  // plan rows: [count, status, daysOverdue range or negative for not-yet-due]
  interface InvPlan {
    status: string;
    overdueMin: number;
    overdueMax: number;
    ladder?: { step: number; state: string };
    pendingApproval?: boolean;
    promise?: "kept" | "broken" | "pending";
    recover?: "full" | "partial";
  }

  const plans: InvPlan[] = [
    // 6 pending (not yet due)
    ...Array.from({ length: 6 }, () => ({ status: "pending", overdueMin: -21, overdueMax: -3 })),
    // 20 overdue across buckets, ladders at various steps.
    // 12 of these have a message waiting in the approval inbox.
    ...Array.from({ length: 5 }, (_, i) => ({ status: "overdue", overdueMin: 2, overdueMax: 25, ladder: { step: i % 2, state: "active" }, pendingApproval: i < 4 })),
    ...Array.from({ length: 6 }, (_, i) => ({ status: "overdue", overdueMin: 31, overdueMax: 58, ladder: { step: 1 + (i % 2), state: "active" }, pendingApproval: i < 4 })),
    ...Array.from({ length: 5 }, (_, i) => ({ status: "overdue", overdueMin: 61, overdueMax: 88, ladder: { step: 2 + (i % 2), state: i === 4 ? "paused" : "active" }, pendingApproval: i < 3 })),
    ...Array.from({ length: 4 }, (_, i) => ({ status: "overdue", overdueMin: 92, overdueMax: 160, ladder: { step: 3, state: i === 3 ? "paused" : "active" }, pendingApproval: i < 1 })),
    // 4 promised
    { status: "promised", overdueMin: 18, overdueMax: 34, ladder: { step: 1, state: "paused" }, promise: "pending" },
    { status: "promised", overdueMin: 25, overdueMax: 40, ladder: { step: 2, state: "paused" }, promise: "pending" },
    { status: "promised", overdueMin: 45, overdueMax: 60, ladder: { step: 2, state: "active" }, promise: "broken" },
    { status: "promised", overdueMin: 70, overdueMax: 95, ladder: { step: 3, state: "active" }, promise: "broken" },
    // 3 partially paid
    ...Array.from({ length: 3 }, () => ({ status: "partially_paid", overdueMin: 20, overdueMax: 75, ladder: { step: 2, state: "active" }, recover: "partial" as const })),
    // 9 paid (recovered by PayChase)
    ...Array.from({ length: 9 }, (_, i) => ({ status: "paid", overdueMin: 10, overdueMax: 80, ladder: { step: i % 4, state: "completed" }, recover: "full" as const, promise: i % 4 === 1 ? ("kept" as const) : undefined })),
    // 2 disputed, 1 written off
    { status: "disputed", overdueMin: 35, overdueMax: 55, ladder: { step: 1, state: "stopped" } },
    { status: "disputed", overdueMin: 60, overdueMax: 90, ladder: { step: 2, state: "stopped" } },
    { status: "written_off", overdueMin: 180, overdueMax: 260, ladder: { step: 3, state: "stopped" } },
  ];

  const AMOUNTS = [420.5, 684, 890.25, 1240, 1580.75, 1975, 2340.6, 2890, 3420.4, 4150, 4980.9, 5620, 6740.35, 7980, 9450.8, 11200, 12750.5, 14900];

  let invoiceNo = 2301;
  let pendingApprovalCount = 0;
  let recoveredTotal = 0;
  let feeTotal = 0;
  const activity: Array<{ actor: string; action: string; detail: string; entityType: string; entityId: string; createdAt: Date }> = [];

  for (const plan of plans) {
    const debtor = debtors[Math.floor(rng() * debtors.length)];
    const amount = pick(AMOUNTS) + Math.round(rng() * 200);
    const overdueDays = Math.round(plan.overdueMin + rng() * (plan.overdueMax - plan.overdueMin));
    const dueDate = overdueDays >= 0 ? daysAgo(overdueDays) : daysAhead(-overdueDays);
    const issueDate = new Date(dueDate.getTime() - 30 * 86400000);
    const number = `INV-${invoiceNo++}`;

    const paidAmount =
      plan.recover === "full" ? amount : plan.recover === "partial" ? Math.round(amount * (0.3 + rng() * 0.4) * 100) / 100 : 0;

    const invoice = await db.invoice.create({
      data: {
        clientId: client.id,
        debtorId: debtor.id,
        number,
        amount,
        currency: "EUR",
        issueDate,
        dueDate,
        status: plan.status,
        pdfUrl: `/demo-invoices/${number}.pdf`,
        paidAmount,
        paidDate: plan.recover ? daysAgo(Math.max(1, Math.round(overdueDays * rng()))) : null,
      },
    });

    // Ladder
    if (plan.ladder) {
      const tone: Tone = debtor.behaviorScore < 40 ? "firm" : debtor.behaviorScore > 75 ? "friendly" : "professional";
      const nextStepDef = DEFAULT_LADDER[Math.min(plan.ladder.step, 3)];
      await db.ladder.create({
        data: {
          invoiceId: invoice.id,
          currentStep: plan.ladder.step,
          state: plan.ladder.state,
          tone,
          nextActionAt:
            plan.ladder.state === "active"
              ? daysAhead(Math.round(rng() * 5) + 1)
              : null,
        },
      });

      // Messages for completed steps
      const vars = {
        debtor_name: debtor.name.split(" ")[0],
        company_name: client.name,
        invoice_number: number,
        amount: eur(amount),
        due_date: dueDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
        days_overdue: Math.max(overdueDays, 1),
        payment_details: client.paymentDetails ?? "",
      };

      for (let s = 0; s < plan.ladder.step; s++) {
        const stepDef = DEFAULT_LADDER[s];
        const rendered = renderTemplate(s, tone, vars);
        const replied = rng() > 0.75;
        await db.message.create({
          data: {
            invoiceId: invoice.id,
            step: s,
            channel: stepDef.channel,
            subject: rendered.subject ?? null,
            draftBody: rendered.body,
            status: replied ? "replied" : rng() > 0.4 ? "delivered" : "sent",
            sentAt: daysAgo(Math.max(1, overdueDays - stepDef.dayOffset)),
            approvedBy: "Marta Kowalski",
            replyBody: replied
              ? pick([
                  "Thanks for the reminder — accounts will process this on Friday.",
                  "Apologies for the delay, we had an issue with the goods receipt. Sorting it now.",
                  "Can you resend the invoice PDF? Can't find it on our side.",
                  "We'll pay half now, half at month end — is that acceptable?",
                ])
              : null,
          },
        });
      }

      // Message awaiting approval at the current step (exactly 12 total)
      if (plan.pendingApproval && pendingApprovalCount < 12) {
        const rendered = renderTemplate(plan.ladder.step, tone, vars);
        await db.message.create({
          data: {
            invoiceId: invoice.id,
            step: plan.ladder.step,
            channel: nextStepDef.channel,
            subject: rendered.subject ?? null,
            draftBody: rendered.body,
            status: "pending_approval",
          },
        });
        pendingApprovalCount++;
        activity.push({
          actor: "PayChase AI",
          action: "drafted_reminder",
          detail: `Drafted step ${plan.ladder.step + 1} (${nextStepDef.label}) for ${number} — waiting for approval`,
          entityType: "message",
          entityId: invoice.id,
          createdAt: daysAgo(Math.round(rng() * 2)),
        });
      }
    }

    // Promises to pay
    if (plan.promise) {
      await db.promiseToPay.create({
        data: {
          invoiceId: invoice.id,
          promisedDate:
            plan.promise === "pending" ? daysAhead(Math.round(rng() * 10) + 2) : daysAgo(Math.round(rng() * 15) + 3),
          promisedAmount: plan.recover === "partial" ? paidAmount : amount,
          kept: plan.promise === "kept" ? true : plan.promise === "broken" ? false : null,
        },
      });
      if (plan.promise === "broken") {
        activity.push({
          actor: "Scheduler",
          action: "promise_broken",
          detail: `Promise to pay ${number} passed without payment — ladder resumed`,
          entityType: "invoice",
          entityId: invoice.id,
          createdAt: daysAgo(Math.round(rng() * 6) + 1),
        });
      }
    }

    // Recoveries
    if (plan.recover) {
      const fee = feeCalculator.calculate({
        recoveredAmount: paidAmount,
        feePercent: client.feePercent,
        plan: "success_fee",
      });
      await db.recovery.create({
        data: {
          invoiceId: invoice.id,
          amount: paidAmount,
          recoveredDate: invoice.paidDate ?? daysAgo(5),
          feePercent: fee.feePercent,
          feeAmount: fee.feeAmount,
        },
      });
      recoveredTotal += paidAmount;
      feeTotal += fee.feeAmount;
      activity.push({
        actor: "Marta Kowalski",
        action: "marked_paid",
        detail: `${number} marked ${plan.recover === "full" ? "paid" : "partially paid"} — ${eur(paidAmount)} recovered, ladder ${plan.recover === "full" ? "completed" : "continues"}`,
        entityType: "recovery",
        entityId: invoice.id,
        createdAt: invoice.paidDate ?? daysAgo(5),
      });
    }

    if (plan.status === "disputed") {
      activity.push({
        actor: "Marta Kowalski",
        action: "marked_disputed",
        detail: `${number} marked as disputed — chasing stopped pending resolution`,
        entityType: "invoice",
        entityId: invoice.id,
        createdAt: daysAgo(Math.round(rng() * 10) + 2),
      });
    }
  }

  // ---------- Activity log ----------
  activity.push(
    { actor: "Marta Kowalski", action: "imported_invoices", detail: "Imported 45 invoices from atlas-q3-receivables.csv", entityType: "import", entityId: "csv-1", createdAt: daysAgo(28) },
    { actor: "Scheduler", action: "ladders_advanced", detail: "Nightly run advanced 9 ladders and queued 12 drafts for approval", entityType: "scheduler", entityId: "run-latest", createdAt: daysAgo(0) },
    { actor: "Marta Kowalski", action: "approved_batch", detail: "Approved and sent 6 step-1 reminders in one batch", entityType: "message", entityId: "batch-1", createdAt: daysAgo(1) },
  );
  for (const a of activity) {
    await db.activityLog.create({ data: { clientId: client.id, ...a } });
  }

  const counts = {
    debtors: await db.debtor.count(),
    invoices: await db.invoice.count(),
    ladders: await db.ladder.count(),
    messages: await db.message.count(),
    pendingApprovals: await db.message.count({ where: { status: "pending_approval" } }),
    promises: await db.promiseToPay.count(),
    recoveries: await db.recovery.count(),
    activities: await db.activityLog.count(),
  };
  console.log("Seeded:", counts);
  console.log(`Recovered total: ${eur(recoveredTotal)} · PayChase fees (4%): ${eur(feeTotal)}`);
  console.log("Demo login: demo@paychase.io / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
