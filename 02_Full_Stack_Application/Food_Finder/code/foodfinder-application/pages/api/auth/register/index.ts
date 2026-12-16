import type { NextApiRequest, NextApiResponse } from "next";
import bcrypt from "bcryptjs";
import { randomBytes, createHash } from "crypto";

import dbConnect from "middleware/db-connect";
import UserModel from "mongoose/users/model";
import { sendVerificationEmail } from "lib/email";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method !== "POST") {
        return res.status(405).json({
            message: "Method not allowed"
        });
    }

    let createdUser: any = null;

    try {
        const { name, email, password } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            password.length < 8 ||
            password.length > 72
        ) {
            return res.status(400).json({
                message: "Provide a valid name, email and password of 8–72 characters."
            });
        }

        await dbConnect();

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await UserModel.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const verificationToken = randomBytes(32).toString("hex");

        const verificationTokenHash = createHash("sha256")
            .update(verificationToken)
            .digest("hex");

        const verificationTokenExpires = new Date(
            Date.now() + 24 * 60 * 60 * 1000
        );

        createdUser = await UserModel.create({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash,
            isEmailVerified: false,
            emailVerificationTokenHash: verificationTokenHash,
            emailVerificationTokenExpires: verificationTokenExpires
        });

        const baseUrl = process.env.NEXTAUTH_URL;

        if (!baseUrl) {
            throw new Error("NEXTAUTH_URL is not configured.");
        }

        const verificationUrl =
            `${baseUrl}/api/auth/verify-email?token=${verificationToken}`;

        await sendVerificationEmail(
            normalizedEmail,
            verificationUrl
        );

        return res.status(201).json({
            message: "Account created! Please check your email to verify your account."
        });

    } catch (error: any) {
        if (createdUser?._id) {
            await UserModel.deleteOne({
                _id: createdUser._id
            }).catch(() => null);
        }

        if (error?.code === 11000) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Unable to create account. Please try again."
        });
    }
}
