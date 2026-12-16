
import { FormEvent, useState } from "react";
import Link from "next/link";
import Head from "next/head";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setSuccess("");
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "/api/auth/forgot-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to process your request."
                );
            }

            setSuccess(data.message);
            setEmail("");

        } catch (err: any) {
            setError(
                err.message || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Head>
                <title>Forgot Password | Food Finder</title>
                <meta
                    name="description"
                    content="Reset your Food Finder account password."
                />
            </Head>

            <main style={containerStyle}>
                <h1 style={headingStyle}>
                    Forgot your password?
                </h1>

                <p style={descriptionStyle}>
                    No worries! Enter the email address associated
                    with your Food Finder account, and we will
                    send you a link to reset your password.
                </p>

                {success && (
                    <div role="status" style={successStyle}>
                        <strong>Request received!</strong>
                        <p>{success}</p>
                        <p>
                            Please check your inbox and spam folder
                            for the password reset email.
                        </p>
                    </div>
                )}

                {error && (
                    <div role="alert" style={errorStyle}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">
                        Email address
                    </label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        autoComplete="email"
                        required
                        style={inputStyle}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            ...buttonStyle,
                            opacity: loading ? 0.7 : 1,
                        }}
                    >
                        {loading
                            ? "Sending reset link..."
                            : "Send reset link"}
                    </button>
                </form>

                <p style={footerStyle}>
                    Remember your password?{" "}
                    <Link href="/auth/signin">
                        Back to Sign In
                    </Link>
                </p>
            </main>
        </>
    );
}

const containerStyle = {
    maxWidth: "440px",
    margin: "50px auto",
    padding: "30px",
    border: "1px solid #ddd",
    borderRadius: "10px",
};

const headingStyle = {
    fontSize: "32px",
    marginBottom: "15px",
};

const descriptionStyle = {
    lineHeight: "1.6",
    marginBottom: "25px",
};

const inputStyle = {
    display: "block",
    width: "100%",
    padding: "12px",
    margin: "10px 0 20px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    boxSizing: "border-box" as const,
};

const buttonStyle = {
    width: "100%",
    padding: "13px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
};

const successStyle = {
    color: "#166534",
    backgroundColor: "#dcfce7",
    padding: "12px",
    borderRadius: "5px",
    margin: "15px 0",
    lineHeight: "1.6",
};

const errorStyle = {
    color: "#991b1b",
    backgroundColor: "#fee2e2",
    padding: "12px",
    borderRadius: "5px",
    margin: "15px 0",
};

const footerStyle = {
    marginTop: "25px",
    textAlign: "center" as const,
};
