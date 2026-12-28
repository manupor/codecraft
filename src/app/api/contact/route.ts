import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { allow } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!allow(request, "contact", 5)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured");
      return NextResponse.json(
        { error: "Email service not configured" },
        { status: 500 }
      );
    }
    const resend = new Resend(apiKey);

    const body = await request.json();
    const { name, email, phone, company, projectType, message, website } = body;

    // Hidden field: only bots fill it in.
    if (website) return NextResponse.json({ success: true });

    // Validate required fields
    if (!name || !email || !projectType || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if ([name, email, projectType, message].some((v) => typeof v !== "string" || v.length > 5000)) {
      return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: "CodeCraftt <hello@codecraftt.com>",
      to: "hello@codecraftt.com",
      replyTo: email,
      subject: `New Project Inquiry: ${projectType} — ${name}`,
      text: `
New Quote Request from CodeCraftt Website

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Company: ${company || "Not provided"}
Project Type: ${projectType}

Project Details:
${message}

---
Sent from CodeCraftt Contact Form
      `.trim(),
    });
    if (error) throw new Error(error.message);

    return NextResponse.json(
      { 
        success: true, 
        message: "Quote request received. We'll contact you within 24 hours." 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
