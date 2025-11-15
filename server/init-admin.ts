import { db } from "./db";
import { admins } from "@shared/schema";
import { hashPassword } from "./auth";
import { eq } from "drizzle-orm";

async function initAdmin() {
  try {
    console.log("Checking for existing admin...");
    
    const existingAdmin = await db.select().from(admins).where(eq(admins.username, "admin")).limit(1);
    
    if (existingAdmin.length > 0) {
      console.log("Admin user already exists!");
      console.log("Username: admin");
      console.log("Use your existing password to login.");
      process.exit(0);
    }

    console.log("Creating default admin user...");
    const hashedPassword = await hashPassword("admin123");
    
    await db.insert(admins).values({
      username: "admin",
      password: hashedPassword,
    });

    console.log("✓ Default admin created successfully!");
    console.log("═══════════════════════════════════");
    console.log("Username: admin");
    console.log("Password: admin123");
    console.log("═══════════════════════════════════");
    console.log("⚠️  Please change this password after first login!");
    
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
}

initAdmin();
