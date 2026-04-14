import nodemailer from "nodemailer";

const gold = "#C9A84C";
const black = "#0A0A0A";
const card = "#111111";

function wrapHtml(title: string, body: string) {
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${title}</title></head>
<body style="margin:0;background:${black};color:#eee;font-family:Inter,system-ui,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${black};padding:24px;">
    <tr><td align="center">
      <table width="600" style="max-width:600px;background:${card};border:1px solid ${gold};border-radius:12px;padding:24px;">
        <tr><td style="color:${gold};font-size:20px;font-weight:700;padding-bottom:16px;">AMK Driving School</td></tr>
        <tr><td style="color:#ddd;line-height:1.6;">${body}</td></tr>
        <tr><td style="padding-top:24px;font-size:12px;color:#888;">Kilkenny, Adelaide SA 5009</td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

export function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendMail(opts: {
  to: string;
  subject: string;
  html: string;
}) {
  const transport = getTransport();
  const from = process.env.SMTP_FROM ?? process.env.SMTP_USER;
  const admin = process.env.ADMIN_EMAIL;
  if (!transport || !from) {
    console.warn("[email] SMTP not configured; skipping send to", opts.to);
    return { skipped: true as const };
  }
  await transport.sendMail({
    from: `"AMK Driving School" <${from}>`,
    to: opts.to,
    replyTo: admin,
    subject: opts.subject,
    html: opts.html,
  });
  return { skipped: false as const };
}

export function bookingAdminEmail(payload: {
  name: string;
  email: string;
  phone: string;
  packageName: string;
  date: string;
  time: string;
  license: string;
  car: string;
  notes?: string;
}) {
  const rows = [
    ["Name", payload.name],
    ["Email", payload.email],
    ["Phone", payload.phone],
    ["Package", payload.packageName],
    ["Date", payload.date],
    ["Time", payload.time],
    ["Licence", payload.license],
    ["Car", payload.car],
    ["Notes", payload.notes ?? "—"],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 0;color:${gold};width:140px;">${k}</td><td>${v}</td></tr>`
    )
    .join("");
  return wrapHtml(
    "New booking",
    `<p style="margin:0 0 16px;">New lesson booking received.</p><table>${rows}</table>`
  );
}

export function bookingCustomerAutoReply(name: string) {
  return wrapHtml(
    "Booking received",
    `<p>Hi ${name},</p><p>Thanks for booking with AMK Driving School. We have received your request and will confirm shortly.</p><p>— AMK Driving School</p>`
  );
}

export function enquiryAdminEmail(payload: {
  name: string;
  email: string;
  phone?: string;
  message: string;
  source?: string;
}) {
  return wrapHtml(
    "New enquiry",
    `<p><strong>From:</strong> ${payload.name} &lt;${payload.email}&gt;</p>
     ${payload.phone ? `<p><strong>Phone:</strong> ${payload.phone}</p>` : ""}
     ${payload.source ? `<p><strong>Source:</strong> ${payload.source}</p>` : ""}
     <p>${payload.message.replace(/\n/g, "<br/>")}</p>`
  );
}

export function bookingStatusEmail(status: string, name: string) {
  return wrapHtml(
    `Booking ${status}`,
    `<p>Hi ${name},</p><p>Your lesson status is now: <strong style="color:${gold}">${status}</strong>.</p><p>If you have questions, reply to this email.</p>`
  );
}

export function reviewSubmittedAdminEmail(name: string) {
  return wrapHtml(
    "Review pending approval",
    `<p>A new review was submitted by <strong>${name}</strong> and is awaiting approval in the admin dashboard.</p>`
  );
}

export function passwordResetEmail(resetUrl: string) {
  return wrapHtml(
    "Reset your password",
    `<p>We received a request to reset your AMK admin password.</p>
     <p><a href="${resetUrl}" style="color:${gold};">Click here to reset your password</a></p>
     <p style="font-size:12px;color:#888;">If you did not request this, you can ignore this email.</p>`
  );
}
