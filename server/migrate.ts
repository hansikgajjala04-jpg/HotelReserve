import { drizzle } from "drizzle-orm/neon-serverless";
import { migrate } from "drizzle-orm/neon-serverless/migrator";
import { neonConfig, Pool } from "@neondatabase/serverless";
import ws from "ws";
import { hashPassword } from "./auth";
import { admins } from "@shared/schema";

neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set");
}

async function runMigration() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle(pool);

  console.log("Running migrations...");
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log("Migrations completed!");

  console.log("Creating default admin user...");
  try {
    const hashedPassword = await hashPassword("admin123");
    await db.insert(admins).values({
      username: "admin",
      password: hashedPassword,
    });
    console.log("Default admin created successfully!");
    console.log("Username: admin");
    console.log("Password: admin123");
    console.log("Please change this password in production!");
  } catch (error: any) {
    if (error.code === '23505') {
      console.log("Admin user already exists, skipping...");
    } else {
      console.error("Error creating admin:", error);
    }
  }

  await pool.end();
  process.exit(0);
}

runMigration().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
