import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { enquiryAdminEmail, sendMail } from "@/lib/email";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(6),
  email: z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
    z.string().email().optional()
  ),
  message: z.string().min(5),
  recaptchaToken: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }
    const ok = await verifyRecaptcha(parsed.data.recaptchaToken);
    if (!ok) {
      return NextResponse.json({ error: "reCAPTCHA failed" }, { status: 400 });
    }
    await prisma.enquiry.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        message: parsed.data.message,
        source: "contact",
      },
    });
    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail) {
      await sendMail({
        to: adminEmail,
        subject: `Contact form — ${parsed.data.name}`,
        html: enquiryAdminEmail({
          name: parsed.data.name,
          email: parsed.data.email ?? "(no email — phone only)",
          phone: parsed.data.phone,
          message: parsed.data.message,
          source: "contact",
        }),
      });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
