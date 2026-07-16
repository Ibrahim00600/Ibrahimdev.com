import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Server-side validation
    if (!name || !name.trim()) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }
    if (!email || !email.trim() || !email.includes("@")) {
      return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
    }
    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    // Simulate database storage or email transmission
    console.log("=== New Contact Submission ===");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Subject:", subject || "N/A");
    console.log("Message:", message);
    console.log("===============================");

    // In a real environment, we could store messages in a DB (MongoDB/PostgreSQL) 
    // or send them via an email client (Nodemailer, SendGrid, Resend, etc.)

    return NextResponse.json({ success: true, message: "Message received successfully!" });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Failed to process message." }, { status: 500 });
  }
}
