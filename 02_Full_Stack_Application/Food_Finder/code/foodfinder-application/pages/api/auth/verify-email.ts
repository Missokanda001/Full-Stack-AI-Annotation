import type { NextApiRequest, NextApiResponse } from "next";
import { createHash } from "crypto";

import dbConnect from "middleware/db-connect";
import UserModel from "mongoose/users/model";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method !== "GET") {
        return res.status(405).send("Method not allowed.");
    }

    try {
        const token = req.query.token;

        if (!token || typeof token !== "string") {
            return res.status(400).send(
                "Invalid verification link."
            );
        }

        await dbConnect();

        const tokenHash = createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await UserModel.findOne({
            emailVerificationTokenHash: tokenHash,
            emailVerificationTokenExpires: {
                $gt: new Date()
            }
        });

        if (!user) {
            return res.status(400).send(
                "This verification link is invalid or has expired."
            );
        }

        user.isEmailVerified = true;
        user.emailVerificationTokenHash = null;
        user.emailVerificationTokenExpires = null;

        await user.save();

        return res.redirect(
            302,
            "/auth/signin?verified=true"
        );

    } catch (error) {
        console.error("Email verification error:", error);

        return res.status(500).send(
            "Unable to verify your email. Please try again."
        );
    }
}
