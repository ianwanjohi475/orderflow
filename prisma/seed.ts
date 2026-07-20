import { PrismaClient } from "@prisma/client";
import { hashSync } from "bcryptjs";

const db = new PrismaClient();

async function main(): Promise<void> {
  // Demo login for local development.
  await db.user.upsert({
    where: { email: "demo@orderflow.io" },
    update: {},
    create: {
      name: "Marta Kowalski",
      email: "demo@orderflow.io",
      company: "Bergmann Industrial GmbH",
      passwordHash: hashSync("demo1234", 10),
      role: "Reviewer",
      onboardedAt: new Date(),
    },
  });
  console.log("Seeded demo user: demo@orderflow.io / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
