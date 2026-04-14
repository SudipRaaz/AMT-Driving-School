import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { reviewSubmittedAdminEmail, sendMail } from "@/lib/email";

const schema = z.object({
  name: z.string().min(2),
  suburb: z.string().min(2),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10),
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
    await prisma.review.create({
      data: {
        name: parsed.data.name,
        suburb: parsed.data.suburb,
        rating: parsed.data.rating,
        comment: parsed.data.comment,
        isApproved: false,
        isVisible: false,
      },
    });
    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail) {
      await sendMail({
        to: adminEmail,
        subject: "New review pending approval",
        html: reviewSubmittedAdminEmail(parsed.data.name),
      });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
