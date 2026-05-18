import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { siteConfig } from "@/lib/config";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Neplatná data formuláře", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { name, phone, email, serviceType, description } = parsed.data;

    // Rate limiting via header (Vercel KV or similar can be added)
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() ?? "unknown";
    void ip; // used for rate limiting integration

    const emailHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #C4521A; margin-bottom: 1rem;">Nová poptávka — ${siteConfig.name}</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #7A7569; width: 140px;">Jméno</td><td style="padding: 8px 0; font-weight: 600;">${name}</td></tr>
          <tr><td style="padding: 8px 0; color: #7A7569;">Telefon</td><td style="padding: 8px 0;"><a href="tel:${phone}">${phone}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #7A7569;">E-mail</td><td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #7A7569;">Typ prací</td><td style="padding: 8px 0;">${serviceType}</td></tr>
        </table>
        <div style="margin-top: 1rem; padding: 1rem; background: #F5F0E8; border-radius: 8px;">
          <p style="color: #7A7569; margin: 0 0 0.5rem; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em;">Popis projektu</p>
          <p style="margin: 0;">${description.replace(/\n/g, "<br>")}</p>
        </div>
        <p style="margin-top: 1.5rem; font-size: 12px; color: #A89F93;">
          Odesláno ze stavira.cz — ${new Date().toLocaleString("cs-CZ")}
        </p>
      </div>
    `;

    // Send via Resend (or swap for any transactional email service)
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const TO = process.env.CONTACT_EMAIL_TO ?? "info@stavira.cz";
    const FROM = process.env.CONTACT_EMAIL_FROM ?? "noreply@stavira.cz";

    if (RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: `${siteConfig.name} <${FROM}>`,
          to: [TO],
          replyTo: email,
          subject: `Nová poptávka od ${name} — ${serviceType}`,
          html: emailHtml,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        console.error("Resend error:", err);
        return NextResponse.json(
          { error: "Chyba při odesílání e-mailu" },
          { status: 500 },
        );
      }
    } else {
      // Development: just log
      console.log("📬 Contact form submission:", { name, phone, email, serviceType });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Interní chyba serveru" },
      { status: 500 },
    );
  }
}
