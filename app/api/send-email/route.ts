
import { NextRequest, NextResponse } from "next/server";
import transporter from "@/lib/mailer";

// Prevents From HTML Injection
function escapeHtml(str: string): string {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json().catch(() => null);

        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return NextResponse.json(
                { success: false, message: "Invalid request payload." },
                { status: 400 }
            );
        }

        const { name, email, message } = body;

        // Validate required fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof message !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !message.trim()
        ) {
            return NextResponse.json(
                { success: false, message: "All fields are required." },
                { status: 400 }
            );
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return NextResponse.json(
                { success: false, message: "Please provide a valid email address." },
                { status: 400 }
            );
        }

        // Prevent excessively large submissions
        if (
            name.length > 100 ||
            email.length > 254 ||
            message.length > 5000
        ) {
            return NextResponse.json(
                { success: false, message: "One or more fields are too long." },
                { status: 400 }
            );
        }

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email.trim(),
            subject: `Portfolio Contact from ${name.trim()}`,

            text: `
Name: ${name}
Email: ${email}

Message:
${message}
            `,

            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; color: #333;">
                    <h2 style="color: #BD6724;">New Portfolio Contact Message</h2>

                    <p><strong>Name:</strong> ${escapeHtml(name.trim())}</p>
                    <p><strong>Email:</strong> ${escapeHtml(email.trim())}</p>

                    <div style="margin-top: 20px;">
                        <strong>Message:</strong>
                        <p style="line-height: 1.6;">
                            ${escapeHtml(message.trim()).replace(/\n/g, "<br>")}
                        </p>
                    </div>
                </div>
            `,
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json(
            {
                success: true,
                message: "Your message has been sent successfully!",
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Email sending error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to send your message. Please try again later.",
            },
            { status: 500 }
        );
    }
}
