"use server";

import { revalidatePath } from "next/cache";
import { BookingStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { bookingStatusEmail, sendMail } from "@/lib/email";
import { upsertSetting } from "@/lib/settings";

async function guard() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
}

export async function updateBookingStatus(id: string, status: BookingStatus) {
  await guard();
  const booking = await prisma.booking.update({
    where: { id },
    data: { status },
    include: { package: true },
  });
  try {
    await sendMail({
      to: booking.email,
      subject: `Your lesson is ${status} — AMK Driving School`,
      html: bookingStatusEmail(status, booking.name),
    });
  } catch (e) {
    console.error("booking status email", e);
  }
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

export async function markEnquiryRead(id: string, read: boolean) {
  await guard();
  await prisma.enquiry.update({ where: { id }, data: { isRead: read } });
  revalidatePath("/admin/enquiries");
}

export async function markEnquiryResponded(id: string, responded: boolean) {
  await guard();
  await prisma.enquiry.update({ where: { id }, data: { responded } });
  revalidatePath("/admin/enquiries");
}

export async function sendEnquiryReply(id: string, replyBody: string) {
  await guard();
  const e = await prisma.enquiry.findUnique({ where: { id } });
  if (!e?.email) throw new Error("No email on file");
  await sendMail({
    to: e.email,
    subject: "Re: Your enquiry — AMK Driving School",
    html: `<p>Hi ${e.name},</p><p>${replyBody.replace(/\n/g, "<br/>")}</p><p>— AMK Driving School</p>`,
  });
  await prisma.enquiry.update({
    where: { id },
    data: { responded: true, isRead: true },
  });
  revalidatePath("/admin/enquiries");
}

export async function updateReview(
  id: string,
  data: {
    isApproved?: boolean;
    isVisible?: boolean;
    comment?: string;
    rating?: number;
  }
) {
  await guard();
  await prisma.review.update({ where: { id }, data });
  revalidatePath("/admin/reviews");
  revalidatePath("/reviews");
}

export async function deleteReview(id: string) {
  await guard();
  await prisma.review.delete({ where: { id } });
  revalidatePath("/admin/reviews");
}

export async function upsertPackageAction(input: {
  id?: string;
  title: string;
  duration: string;
  price: string;
  description: string;
  badge?: string | null;
  isActive: boolean;
  order: number;
}) {
  await guard();
  if (input.id) {
    await prisma.package.update({
      where: { id: input.id },
      data: {
        title: input.title,
        duration: input.duration,
        price: input.price,
        description: input.description,
        badge: input.badge || null,
        isActive: input.isActive,
        order: input.order,
      },
    });
  } else {
    await prisma.package.create({
      data: {
        title: input.title,
        duration: input.duration,
        price: input.price,
        description: input.description,
        badge: input.badge || null,
        isActive: input.isActive,
        order: input.order,
      },
    });
  }
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
}

export async function deletePackage(id: string) {
  await guard();
  await prisma.package.delete({ where: { id } });
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
}

export async function upsertTipAction(input: {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  readTime: string;
  isPublished: boolean;
}) {
  await guard();
  if (input.id) {
    await prisma.tip.update({
      where: { id: input.id },
      data: {
        title: input.title,
        slug: input.slug,
        excerpt: input.excerpt,
        content: input.content,
        readTime: input.readTime,
        isPublished: input.isPublished,
      },
    });
  } else {
    await prisma.tip.create({
      data: {
        title: input.title,
        slug: input.slug,
        excerpt: input.excerpt,
        content: input.content,
        readTime: input.readTime,
        isPublished: input.isPublished,
      },
    });
  }
  revalidatePath("/admin/tips");
  revalidatePath("/tips");
}

export async function deleteTip(id: string) {
  await guard();
  await prisma.tip.delete({ where: { id } });
  revalidatePath("/admin/tips");
  revalidatePath("/tips");
}

export async function saveSettingsAction(entries: Record<string, string>) {
  await guard();
  for (const [key, value] of Object.entries(entries)) {
    await upsertSetting(key, value);
  }
  revalidatePath("/admin/settings");
  revalidatePath("/contact");
  revalidatePath("/");
}

export async function setRevenueMonthCents(cents: number) {
  await guard();
  await upsertSetting("revenue_month_cents", String(cents));
  revalidatePath("/admin");
}
