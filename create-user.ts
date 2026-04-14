import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function createUser() {
  const password = "random"; // Change this to your desired password
  const email = "admin2@amkdriving.com.au"; // Change this to your email

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        role: "ADMIN",
      },
    });

    console.log("User created successfully:");
    console.log(`Email: ${user.email}`);
    console.log(`ID: ${user.id}`);
    console.log(`Role: ${user.role}`);
  } catch (error) {
    console.error("Error creating user:", error);
  } finally {
    await prisma.$disconnect();
  }
}

createUser();