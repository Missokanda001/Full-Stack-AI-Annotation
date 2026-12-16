import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";

let transporter: Transporter | null = null;

function getTransporter(): Transporter {
    if (transporter) return transporter;

    const provider = process.env.EMAIL_PROVIDER || "mailpit";
    const host =
        provider === "gmail"
            ? "smtp.gmail.com"
            : process.env.SMTP_HOST || "mailpit";

    const port =
        provider === "gmail"
            ? 587
            : Number(process.env.SMTP_PORT || 1025);

    const secure =
        provider === "gmail"
            ? false
            : process.env.SMTP_SECURE === "true";

    const user =
        provider === "gmail"
            ? process.env.GMAIL_USER
            : process.env.SMTP_USER;

    const pass =
        provider === "gmail"
            ? process.env.GMAIL_APP_PASSWORD
            : process.env.SMTP_PASSWORD;

    transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        ...(user && pass
            ? { auth: { user, pass } }
            : {}),
    });

    return transporter;
}

export async function sendEmail({
    to,
    subject,
    html,
}: {
    to: string;
    subject: string;
    html: string;
}) {
    const from =
        process.env.EMAIL_FROM ||
        "Food Finder <no-reply@foodfinder.local>";

    return getTransporter().sendMail({
        from,
        to,
        subject,
        html,
    });
}

export async function sendVerificationEmail(
    email: string,
    verificationUrl: string
) {
    return sendEmail({
        to: email,
        subject: "Verify your Food Finder account",
        html: `
            <h2>Welcome to Food Finder!</h2>
            <p>Please verify your email address to activate your account.</p>
            <p>
                <a href="${verificationUrl}">
                    Verify my email address
                </a>
            </p>
            <p>If you did not create this account, you can ignore this email.</p>
        `,
    });
}

export async function sendPasswordResetEmail(
    email: string,
    resetUrl: string
) {
    return sendEmail({
        to: email,
        subject: "Reset your Food Finder password",
        html: `
            <h2>Password Reset</h2>
            <p>We received a request to reset your Food Finder password.</p>
            <p>
                <a href="${resetUrl}">
                    Reset my password
                </a>
            </p>
            <p>If you did not request this, you can ignore this email.</p>
        `,
    });
}

export async function verifyEmailTransport() {
    return getTransporter().verify();
}
