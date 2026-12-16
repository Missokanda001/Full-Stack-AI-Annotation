
import { FormEvent, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Head from "next/head";

export default function ResetPassword() {
    const router = useRouter();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setSuccess("");
        setError("");

        if (password.length < 8 || password.length > 72) {
            setError("Password must contain 8–72 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Your passwords do not match.");
            return;
        }

        const token = router.query.token;

        if (typeof token !== "string" || token.length !== 64) {
            setError("Invalid or missing reset link. Please request a new one.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                "/api/auth/reset-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        token,
                        password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to reset your password."
                );
            }

            setSuccess(data.message);
            setPassword("");
            setConfirmPassword("");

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
                <title>Reset Password | Food Finder</title>
                <meta
                    name="description"
                    content="Create a new Food Finder password."
                />
            </Head>

            <main style={containerStyle}>
                <h1>Reset your password</h1>

                <p style={descriptionStyle}>
                    Create a new password for your Food Finder account.
                    Choose a secure password that you have not used before.
                </p>

                {success && (
                    <div role="status" style={successStyle}>
                        <strong>Password reset successful!</strong>
                        <p>{success}</p>
                        <Link href="/auth/signin">
                            Go to Sign In
                        </Link>
                    </div>
                )}

                {error && (
                    <div role="alert" style={errorStyle}>
                        {error}
                    </div>
                )}

                {!success && (
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="password">
                            New password
                        </label>

                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            placeholder="Enter new password"
                            required
                            minLength={8}
                            maxLength={72}
                            autoComplete="new-password"
                            style={inputStyle}
                        />

                        <label htmlFor="confirmPassword">
                            Confirm new password
                        </label>

                        <input
                            id="confirmPassword"
                            type={showPassword ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                            placeholder="Confirm new password"
                            required
                            minLength={8}
                            maxLength={72}
                            autoComplete="new-password"
                            style={inputStyle}
                        />

                        <label style={checkboxStyle}>
                            <input
                                type="checkbox"
                                checked={showPassword}
                                onChange={(e) =>
                                    setShowPassword(e.target.checked)
                                }
                            />
                            Show passwords
                        </label>

                        <p style={hintStyle}>
                            Password must contain between 8 and 72 characters.
                        </p>

                        <button
                            type="submit"
                            disabled={loading || !router.isReady}
                            style={buttonStyle}
                        >
                            {loading
                                ? "Resetting password..."
                                : "Reset password"}
                        </button>
                    </form>
                )}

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

const descriptionStyle = {
    lineHeight: "1.6",
    marginBottom: "25px",
};

const inputStyle = {
    display: "block",
    width: "100%",
    padding: "12px",
    margin: "10px 0 18px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    boxSizing: "border-box" as const,
};

const checkboxStyle = {
    display: "flex",
    gap: "8px",
    margin: "12px 0",
};

const hintStyle = {
    fontSize: "13px",
    color: "#666",
    marginBottom: "18px",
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
    padding: "15px",
    borderRadius: "5px",
    margin: "20px 0",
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
    textAlign: "center" as const,
    marginTop: "25px",
};
