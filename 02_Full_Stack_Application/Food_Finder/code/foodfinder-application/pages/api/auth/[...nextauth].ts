import GithubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import NextAuth from "next-auth";
import type { NextApiRequest, NextApiResponse } from "next";
import { createHash } from "crypto";
import bcrypt from "bcryptjs";

import dbConnect from "middleware/db-connect";
import UserModel from "mongoose/users/model";

const createUserId = (base: string): string => {
    return createHash("sha256").update(base).digest("hex");
};

export default async function auth(
    req: NextApiRequest,
    res: NextApiResponse
) {
    return await NextAuth(req, res, {
        providers: [
            GithubProvider({
                clientId: process.env.GITHUB_CLIENT_ID || "",
                clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
                issuer: "https://github.com/login/oauth",
            }),

            CredentialsProvider({
                id: "credentials",
                name: "Food Finder Account",

                credentials: {
                    email: {
                        label: "Email",
                        type: "email",
                    },
                    password: {
                        label: "Password",
                        type: "password",
                    },
                },

                async authorize(credentials) {
                    if (
                        !credentials?.email ||
                        !credentials?.password
                    ) {
                        return null;
                    }

                    if (
                        Buffer.byteLength(
                            credentials.password,
                            "utf8"
                        ) > 72
                    ) {
                        return null;
                    }

                    await dbConnect();

                    const email = credentials.email
                        .trim()
                        .toLowerCase();

                    const user = await UserModel.findOne({ email });

                    if (!user) {
                        return null;
                    }

                    const passwordMatches = await bcrypt.compare(
                        credentials.password,
                        user.passwordHash
                    );

                    if (!passwordMatches) {
                        return null;
                    }

                    if (!user.isEmailVerified) {
                        throw new Error(
                            "Please verify your email address before signing in."
                        );
                    }

                    return {
                        id: user._id.toString(),
                        name: user.name,
                        email: user.email,
                    };
                },
            }),
        ],

        pages: {
            signIn: "/auth/signin",
        },

        session: {
            strategy: "jwt",
        },

        callbacks: {
            async jwt({ token }) {
                if (token?.email && !token.fdlst_private_userId) {
                    token.fdlst_private_userId = createUserId(token.email);
                }

                return token;
            },

            async session({ session }) {
                if (
                    session?.user?.email &&
                    !session.user.fdlst_private_userId
                ) {
                    session.user.fdlst_private_userId = createUserId(
                        session.user.email
                    );
                }

                return session;
            },
        },

        debug: false,
    });
}
