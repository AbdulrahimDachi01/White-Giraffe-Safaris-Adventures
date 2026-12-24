// Sends the booking receipt to the customer and a copy to the company.
// Sends through the company Gmail account using an App Password.
// Required environment variables (set in Vercel): GMAIL_USER (e.g. whitegirraffesafaris@gmail.com), GMAIL_APP_PASSWORD (16-character App Password).
// Optional: BOOKING_OWNER_EMAIL (defaults to GMAIL_USER).
import nodemailer from "nodemailer";

const esc = (v = "") => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function receiptHtml({ ref, name, email, phone, text }) {
  const rows = String(text || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const pairs = rows.filter((l) => l.includes(": ")).map((l) => { const i = l.indexOf(": "); return [l.slice(0, i), l.slice(i + 2)]; });
  const notes = rows.filter((l) => !l.includes(": "));
  const fixed = [["Reference", ref], ["Name", name], ["Email", email], ["Phone / WhatsApp", phone]];
  const seen = new Set(fixed.map((r) => r[0].toLowerCase()));
  const all = [...fixed, ...pairs.filter(([k]) => !seen.has(k.toLowerCase()))];
  const table = all.map(([k, v]) => `<tr><td style="padding:12px 0;border-bottom:1px solid #2a2a2a;color:#9aa3ad;font-size:14px;width:38%">${esc(k)}</td><td style="padding:12px 0;border-bottom:1px solid #2a2a2a;color:#ffffff;font-size:14px;font-weight:bold">${esc(v)}</td></tr>`).join("");
  const extra = notes.map((n) => `<p style="margin:10px 0 0;color:#c9d1d9;font-size:14px">${esc(n)}</p>`).join("");
  const wa = `https://wa.me/255693067599?text=${encodeURIComponent("Booking reference " + ref)}`;
  const first = esc(String(name || "").split(" ")[0]);
  return `<!doctype html><html><body style="margin:0;background:#1b1f23;font-family:Arial,Helvetica,sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:20px 0"><tr><td align="center">
  <table width="600" cellpadding="0" cellspacing="0" style="background:#111111;border-radius:16px;padding:32px;color:#e6edf3">
    <tr><td style="font-size:11px;letter-spacing:3px;color:#89CFF0;text-transform:uppercase">Request received</td></tr>
    <tr><td style="padding-top:8px;font-size:24px;font-weight:bold">Thank you, ${first}!</td></tr>
    <tr><td style="padding-top:14px;color:#c9d1d9;font-size:15px;line-height:1.6">We have received your trip request. Our travel team will review your details and get back to you with a personalised quotation <strong>within 48 hours</strong>.</td></tr>
    <tr><td style="padding-top:26px;font-weight:bold;font-size:15px">Summary of your request</td></tr>
    <tr><td style="padding-top:8px"><table width="100%" cellpadding="0" cellspacing="0">${table}</table></td></tr>
    ${extra ? `<tr><td>${extra}</td></tr>` : ""}
    <tr><td style="padding-top:22px;color:#c9d1d9;font-size:14px">Need to add something? Simply reply to this email or message us on WhatsApp.</td></tr>
    <tr><td style="padding-top:18px"><a href="${wa}" style="display:inline-block;background:#5C3D2E;color:#F5EFE0;text-decoration:none;padding:14px 24px;border-radius:10px;font-weight:bold;font-size:14px">Chat on WhatsApp</a></td></tr>
    <tr><td style="padding-top:26px;color:#c9d1d9;font-size:14px">Warm regards,<br><strong style="color:#ffffff">White Giraffe Safaris &amp; Adventures</strong><br>+255 693 067 599</td></tr>
  </table></td></tr></table></body></html>`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const body = req.body || {};
  if (!body.ref || !body.name || !body.email) return res.status(400).json({ error: "Missing fields" });
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return res.status(500).json({ error: "Email service is not configured" });
  const owner = process.env.BOOKING_OWNER_EMAIL || user;
  const html = receiptHtml(body);
  try {
    const transport = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    const from = `White Giraffe Safaris & Adventures <${user}>`;
    await transport.sendMail({ from, to: body.email, subject: `Your request received - ${body.ref}`, html, replyTo: owner });
    await transport.sendMail({ from, to: owner, subject: `New booking ${body.ref} from ${body.name}`, html, replyTo: body.email });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ error: "Email delivery failed" });
  }
}
