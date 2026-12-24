// Builds the booking receipt as a PDF. The QR code on the receipt points here,
// so scanning it downloads the receipt. The receipt data travels in the link (base64url JSON).
import PDFDocument from "pdfkit";

const clean = (v, max = 300) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").slice(0, max);

function decode(d) {
  const b64 = String(d).replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4 ? "=".repeat(4 - (b64.length % 4)) : "";
  return JSON.parse(Buffer.from(b64 + pad, "base64").toString("utf8"));
}

export default function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") return res.status(405).send("Method not allowed");
  let data;
  try { data = decode(req.query.d || ""); } catch { return res.status(400).send("Invalid receipt link"); }
  if (!data || !data.ref || !Array.isArray(data.rows)) return res.status(400).send("Invalid receipt link");

  const ref = clean(data.ref, 40).replace(/[^A-Za-z0-9-]/g, "") || "receipt";
  const brown = "#5C3D2E", muted = "#7A6657", ink = "#2B2B2B", line = "#E2D5BF";

  const doc = new PDFDocument({
    size: "A4", margin: 50,
    info: { Title: `Enquiry receipt ${ref}`, Author: "White Giraffe Safaris & Adventures" },
  });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${ref}.pdf"`);
  doc.pipe(res);

  doc.font("Helvetica-Bold").fontSize(20).fillColor(brown).text("White Giraffe Safaris & Adventures", 50, 50);
  doc.font("Helvetica").fontSize(10).fillColor(muted).text("ENQUIRY RECEIPT", 50, doc.y + 2);
  doc.moveDown(1.5);

  doc.font("Helvetica-Bold").fontSize(20).fillColor(ink).text(`Thank you, ${clean(data.name, 60)}`, 50, doc.y);
  doc.font("Helvetica").fontSize(11).fillColor(muted).text(
    "Your request is ready. Send this receipt with your reference on WhatsApp or by email so our team can reply with a quotation. Nothing is booked until you confirm.",
    50, doc.y + 6, { width: 495 });
  doc.moveDown(1);

  // reference box
  const boxY = doc.y + 10;
  doc.roundedRect(50, boxY, 280, 44, 8).dash(4, { space: 3 }).strokeColor(brown).stroke().undash();
  doc.font("Helvetica-Bold").fontSize(9).fillColor(muted).text("BOOKING REFERENCE", 66, boxY + 9);
  doc.font("Helvetica-Bold").fontSize(16).fillColor(brown).text(ref, 66, boxY + 21);
  doc.y = boxY + 60;

  // details table
  const rowFn = (label, value) => {
    const y = doc.y;
    const v = clean(value || "-", 400);
    doc.font("Helvetica-Bold").fontSize(10).fillColor(muted).text(label, 50, y, { width: 150 });
    doc.font("Helvetica").fontSize(11).fillColor(ink);
    const h = doc.heightOfString(v, { width: 330 });
    doc.text(v, 210, y, { width: 330 });
    const end = y + Math.max(h, 14);
    doc.moveTo(50, end + 9).lineTo(545, end + 9).strokeColor(line).lineWidth(0.7).stroke();
    doc.x = 50;
    doc.y = end + 18;
  };
  rowFn("Prepared", clean(data.date, 40));
  for (const pair of data.rows) {
    if (Array.isArray(pair)) rowFn(clean(pair[0], 60), clean(pair[1], 400));
  }

  doc.moveDown(1.5);
  doc.font("Helvetica").fontSize(10).fillColor(muted).text(
    "Questions? WhatsApp +255 693 067 599 or email whitegirraffesafaris@gmail.com. Stone Town, Zanzibar.",
    50, doc.y, { width: 495 });

  doc.end();
}
