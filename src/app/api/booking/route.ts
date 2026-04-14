import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { verifyRecaptcha } from "@/lib/recaptcha";
import {
  bookingAdminEmail,
  bookingCustomerAutoReply,
  sendMail,
} from "@/lib/email";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  packageId: z.string().min(1),
  date: z.string(),
  time: z.string(),
  licenseType: z.enum(["Learner", "Intermediate", "Full"]),
  carType: z.enum(["Automatic", "Manual"]),
  notes: z.string().optional(),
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
    const pkg = await prisma.package.findUnique({
      where: { id: parsed.data.packageId },
    });
    if (!pkg) {
      return NextResponse.json({ error: "Package not found" }, { status: 400 });
    }
    const date = new Date(parsed.data.date);
    const booking = await prisma.booking.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        packageId: pkg.id,
        date,
        time: parsed.data.time,
        licenseType: parsed.data.licenseType,
        carType: parsed.data.carType,
        notes: parsed.data.notes,
      },
    });
    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail) {
      await sendMail({
        to: adminEmail,
        subject: `New booking — ${parsed.data.name}`,
        html: bookingAdminEmail({
          name: parsed.data.name,
          email: parsed.data.email,
          phone: parsed.data.phone,
          packageName: pkg.title,
          date: date.toLocaleDateString("en-AU"),
          time: parsed.data.time,
          license: parsed.data.licenseType,
          car: parsed.data.carType,
          notes: parsed.data.notes,
        }),
      });
    }
    await sendMail({
      to: parsed.data.email,
      subject: "We received your booking — AMK Driving School",
      html: bookingCustomerAutoReply(parsed.data.name),
    });
    return NextResponse.json({ ok: true, id: booking.id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
