
import type { NextApiRequest, NextApiResponse } from "next";
import { createHash } from "crypto";
import bcrypt from "bcryptjs";

import dbConnect from "middleware/db-connect";
import UserModel from "mongoose/users/model";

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
        const { token, password } = req.body;

        if (
            typeof token !== "string" ||
            typeof password !== "string" ||
            token.length !== 64 ||
            password.length < 8 ||
            password.length > 72
        ) {
            return res.status(400).json({
                message: "Invalid reset token or password. Password must be 8–72 characters.",
            });
        }

        await dbConnect();

        // Hash the supplied token before searching MongoDB.
        const resetTokenHash = createHash("sha256")
            .update(token)
            .digest("hex");

        // Find an account with a valid, unexpired token.
        const user = await UserModel.findOne({
            passwordResetTokenHash: resetTokenHash,
            passwordResetTokenExpires: {
                $gt: new Date(),
            },
        });

        if (!user) {
            return res.status(400).json({
                message: "This password reset link is invalid or has expired. Please request a new one.",
            });
        }

        // Hash the new password.
        const passwordHash = await bcrypt.hash(password, 12);

        // Update the password and invalidate the reset token.
        user.passwordHash = passwordHash;
        user.passwordResetTokenHash = null;
        user.passwordResetTokenExpires = null;

        await user.save();

        return res.status(200).json({
            message: "Your password has been reset successfully. You can now sign in.",
        });

    } catch (error) {
        console.error("Password reset error:", error);

        return res.status(500).json({
            message: "Unable to reset your password. Please try again.",
        });
    }
}
