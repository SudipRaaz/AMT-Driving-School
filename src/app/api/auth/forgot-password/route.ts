import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { passwordResetEmail, sendMail } from "@/lib/email";

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: true });
    }
    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
    });
    if (user) {
      const token = randomBytes(32).toString("hex");
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
      await prisma.passwordResetToken.deleteMany({ where: { userId: user.id } });
      await prisma.passwordResetToken.create({
        data: { token, userId: user.id, expiresAt },
      });
      const base = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
      const url = `${base}/admin/reset-password?token=${token}`;
      await sendMail({
        to: user.email,
        subject: "Reset your AMK admin password",
        html: passwordResetEmail(url),
      });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: true });
  }
}
