
import { Schema, InferSchemaType } from "mongoose";

export const UserSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        passwordHash: {
            type: String,
            required: true,
        },
        isEmailVerified: {
            type: Boolean,
            default: false,
        },
        emailVerificationTokenHash: {
            type: String,
            default: null,
        },
        emailVerificationTokenExpires: {
            type: Date,
            default: null,
        },
        passwordResetTokenHash: {
            type: String,
            default: null,
        },
        passwordResetTokenExpires: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

export type UserType = InferSchemaType<typeof UserSchema>;

