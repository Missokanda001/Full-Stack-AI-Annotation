
import type { NextApiRequest, NextApiResponse } from "next";
import { randomBytes, createHash } from "crypto";

import dbConnect from "middleware/db-connect";
import UserModel from "mongoose/users/model";
import { sendPasswordResetEmail } from "lib/email";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method !== "POST") {
        return res.status(405).json({
            message: "Method not allowed",
        });
    }

    try {
        const { email } = req.body;

        if (
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({
                message: "Please provide a valid email address.",
            });
        }

        await dbConnect();

        const normalizedEmail = email.trim().toLowerCase();

        const user = await UserModel.findOne({
            email: normalizedEmail,
            isEmailVerified: true,
        });

        // Always return the same response to avoid
        // revealing whether an account exists.
        const successMessage =
            "If an eligible account exists, a password reset link will be sent to your email.";

        if (!user) {
            return res.status(200).json({
                message: successMessage,
            });
        }

        // Generate a secure random token.
        const resetToken = randomBytes(32).toString("hex");

        // Store only the SHA-256 hash.
        const resetTokenHash = createHash("sha256")
            .update(resetToken)
            .digest("hex");

        // Token expires after one hour.
        const resetTokenExpires = new Date(
            Date.now() + 60 * 60 * 1000
        );

        user.passwordResetTokenHash = resetTokenHash;
        user.passwordResetTokenExpires = resetTokenExpires;

        await user.save();

        const baseUrl = process.env.NEXTAUTH_URL;

        if (!baseUrl) {
            throw new Error("NEXTAUTH_URL is not configured.");
        }

        const resetUrl =
            `${baseUrl}/auth/reset-password?token=${resetToken}`;

        await sendPasswordResetEmail(
            normalizedEmail,
            resetUrl
        );

        return res.status(200).json({
            message: successMessage,
        });

    } catch (error) {
        console.error("Forgot password error:", error);

        return res.status(500).json({
            message: "Unable to process your request. Please try again later.",
        });
    }
}
