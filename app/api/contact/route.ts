import { NextResponse } from "next/server";

const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now - record.lastReset > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, lastReset: now });
    return false;
  }

  if (record.count >= MAX_REQUESTS) {
    return true;
  }

  record.count += 1;
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: Request) {
  try {
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait a moment before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const { name, email, message, website } = body;

    // Honeypot check: reject automated submissions that fill the hidden website field.
    if (typeof website === "string" && website.trim() !== "") {
      return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
    }

    if (!name || typeof name !== "string" || name.trim() === "") {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email address is required." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim() === "") {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const emailTextContent = [
        "PORTFOLIO CONTACT INQUIRY",
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        "",
        "Message:",
        cleanMessage,
        "",
        `Timestamp: ${new Date().toLocaleString("en-US", { timeZone: "Asia/Karachi" })} PKT`,
      ].join("\n");

      const emailHtmlContent = `
        <!DOCTYPE html>
        <html lang="en">
        <body style="margin:0;padding:24px;background-color:#08090a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#f2f0eb;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background-color:#111214;border:1px solid rgba(255,255,255,0.09);border-radius:12px;">
            <tr>
              <td style="padding:24px;border-bottom:1px solid rgba(255,255,255,0.09);">
                <p style="margin:0 0 6px 0;font-family:monospace;font-size:12px;color:#f5a524;text-transform:uppercase;">Portfolio inquiry</p>
                <h1 style="margin:0;font-size:20px;font-weight:400;color:#ffffff;">New message from ${escapeHtml(cleanName)}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;">
                <p style="margin:0 0 6px 0;font-family:monospace;font-size:12px;color:#9a9a9f;">EMAIL</p>
                <p style="margin:0 0 20px 0;font-size:15px;color:#f5a524;">${escapeHtml(cleanEmail)}</p>
                <p style="margin:0 0 6px 0;font-family:monospace;font-size:12px;color:#9a9a9f;">MESSAGE</p>
                <p style="margin:0;font-size:15px;line-height:1.6;color:#f2f0eb;white-space:pre-wrap;">${escapeHtml(cleanMessage)}</p>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `.trim();

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "onboarding@resend.dev",
          to: ["ahmadimran67208@gmail.com"],
          replyTo: cleanEmail,
          subject: `Portfolio inquiry: ${cleanName}`,
          text: emailTextContent,
          html: emailHtmlContent,
        }),
      });

      if (!resendRes.ok) {
        const resendErr = await resendRes.json();
        console.error("Resend API error:", resendErr);
        return NextResponse.json(
          { error: "Failed to dispatch email notification." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Message received successfully. Thank you for reaching out!",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
