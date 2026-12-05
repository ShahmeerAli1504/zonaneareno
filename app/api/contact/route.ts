/**
 * Event inquiry form → email via Gmail SMTP (nodemailer).
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables, or .env.local):
 *   GMAIL_USER           Gmail address that sends the mail (required)
 *   GMAIL_APP_PASSWORD   Google App password for that account (required)
 *   CONTACT_TO_EMAIL     where inquiries go; comma-separate for several (default: zona.nea.nvops@gmail.com)
 *   CONTACT_FROM_NAME    sender display name (default: "Zona Nea Latin Lounge")
 *   SEND_AUTOREPLY       "false" to turn off the confirmation email sent to the guest (default: on)
 */
import { NextResponse } from "next/server";
import { getMailer } from "@/lib/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CATEGORIES = ["Social Celebration", "Corporate Event", "Exclusive Venue Rental"];

const esc = (v: unknown) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: unknown, max = 200) => String(v ?? "").trim().slice(0, max);
// strip CR/LF so nothing user-supplied can inject mail headers
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");
const to12 = (t: string) => {
  const m = /^(\d{1,2}):(\d{2})/.exec(t); if (!m) return t;
  const h = +m[1]; return `${h % 12 || 12}:${m[2]} ${h < 12 ? "AM" : "PM"}`;
};

// light per-instance rate limit: 5 inquiries / 10 min per IP
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now); hits.set(ip, list);
  return list.length > 5;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = (await req.json()) || {}; } catch { body = {}; }

  // honeypot — bots fill hidden fields
  if (body.website_url) return NextResponse.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const services = (Array.isArray(body.services) ? body.services : body.services ? [body.services] : [])
    .map((s) => clean(s, 60)).filter(Boolean).slice(0, 10);

  const data = {
    name: oneLine(clean(body.name, 120)),
    organization: clean(body.organization, 160),
    phone: clean(body.phone, 40),
    email: oneLine(clean(body.email, 200)),
    category: clean(body.category, 60),
    date: clean(body.date, 20),
    altDate: clean(body.altDate, 20),
    startTime: clean(body.startTime, 10),
    endTime: clean(body.endTime, 10),
    guests: clean(body.guests, 10),
    venue: clean(body.venue, 40),
    budget: clean(body.budget, 40),
    message: clean(body.message, 4000),
    es: body.lang === "es"
  };

  const missing = !data.name || !data.phone || !data.date || !data.startTime || !data.endTime || !data.guests || !data.budget || !data.message;
  if (missing || !CATEGORIES.includes(data.category) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || !body.age) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  const mailer = getMailer();
  if (!mailer) return NextResponse.json({ error: "Email is not configured yet" }, { status: 503 });

  const user = process.env.GMAIL_USER!;
  const fromName = process.env.CONTACT_FROM_NAME || "Zona Nea Latin Lounge";
  const to = (process.env.CONTACT_TO_EMAIL || "zona.nea.nvops@gmail.com").split(",").map((s) => s.trim()).filter(Boolean);

  const rows: [string, string][] = [
    ["Category", data.category],
    ["Name", data.name],
    ["Company / Org.", data.organization || "—"],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Preferred date", data.date],
    ["Alternative date", data.altDate || "—"],
    ["Time", `${to12(data.startTime)} – ${to12(data.endTime)}`],
    ["Guests", data.guests],
    ["Venue", data.venue || "—"],
    ["Budget", data.budget],
    ["Services", services.length ? services.join(", ") : "—"],
    ["Age confirmed", "Yes"],
    ["Site language", data.es ? "Spanish" : "English"]
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;color:#0B0B0B">
      <h2 style="color:#102E25;margin:0 0 4px">New event inquiry — Zona Nea Latin Lounge</h2>
      <p style="margin:0 0 14px;color:#666;font-size:13px">Inquiry only — not a confirmed reservation. Reply to this email to reach the guest.</p>
      <table style="border-collapse:collapse;width:100%">
        ${rows.map(([k, v]) => `<tr><td style="padding:7px 10px;background:#F3EADF;font-weight:bold;width:150px">${esc(k)}</td><td style="padding:7px 10px;border-bottom:1px solid #eee">${esc(v)}</td></tr>`).join("")}
      </table>
      <p style="white-space:pre-wrap;margin-top:16px;padding:12px;background:#fafafa;border-left:3px solid #D4AF37">${esc(data.message)}</p>
    </div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${data.message}`;

  try {
    await mailer.sendMail({
      from: { name: fromName, address: user },
      to,
      replyTo: { name: data.name, address: data.email },
      subject: oneLine(`Event Inquiry · ${data.category} — ${data.name} · ${data.date}`),
      text,
      html
    });
  } catch (err) {
    console.error("inquiry send failed", err);
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }

  // confirmation to the guest — never fails the request
  if (process.env.SEND_AUTOREPLY !== "false") {
    const first = esc(data.name.split(" ")[0]);
    const subject = data.es ? "Recibimos tu solicitud de evento · Zona Nea Latin Lounge" : "We received your event inquiry · Zona Nea Latin Lounge";
    const lines = data.es
      ? [`Hola ${first},`, "Gracias por contactar a Zona Nea Latin Lounge. Recibimos tu solicitud de evento y nuestro equipo se comunicará contigo para conversar sobre tu evento y las opciones disponibles.",
         "Ten en cuenta que una solicitud no constituye una reservación confirmada, el apartado de una mesa VIP ni un contrato de renta del local.", "— Zona Nea Latin Lounge · 434 N Virginia St, Reno, NV"]
      : [`Hi ${first},`, "Thank you for reaching out to Zona Nea Latin Lounge. We've received your event inquiry and our team will contact you to discuss your event and available options.",
         "Please note an inquiry is not a confirmed reservation, VIP table hold or venue rental agreement.", "— Zona Nea Latin Lounge · 434 N Virginia St, Reno, NV"];
    try {
      await mailer.sendMail({
        from: { name: fromName, address: user },
        to: data.email,
        replyTo: to[0],
        subject,
        text: lines.join("\n\n"),
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;color:#0B0B0B;line-height:1.6">${lines.map((l) => `<p>${l}</p>`).join("")}</div>`
      });
    } catch (err) {
      console.error("auto-reply failed", err);
    }
  }

  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405, headers: { Allow: "POST" } });
}
