
import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";
import Link from "next/link";
import Head from "next/head";

export default function SignIn() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSignIn = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setMessage(
                    "Incorrect email or password. Please check your details and verify your email."
                );
                return;
            }

            await router.push("/");
        } catch {
            setMessage("Unable to sign in. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Head>
                <title>Sign In | Food Finder</title>
            </Head>

            <main style={containerStyle}>
                <h1>Welcome back!</h1>

                <p>
                    Sign in to continue exploring Food Finder.
                </p>

                {router.isReady &&
                    router.query.verified === "true" && (
                    <div role="status" style={successStyle}>
                        <strong>Email verified successfully!</strong>
                        <p>Your account is now active. You can sign in.</p>
                    </div>
                )}

                {router.isReady &&
                    router.query.registered === "1" && (
                    <div role="status" style={successStyle}>
                        <strong>Account created successfully!</strong>
                        <p>
                            Please check your email inbox and click
                            the verification link to activate your account.
                        </p>
                        <p>
                            You must verify your email before signing in.
                        </p>
                    </div>
                )}

                {message && (
                    <div role="alert" style={errorStyle}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSignIn}>
                    <label htmlFor="email">
                        Email address
                    </label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                        style={inputStyle}
                    />

                    <label htmlFor="password">
                        Password
                    </label>

                    <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                        style={inputStyle}
                    />

                    <div style={forgotPasswordStyle}>
                        <Link href="/auth/forgot-password">
                            Forgot password?
                        </Link>
                    </div>

                    <label style={checkboxStyle}>
                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={(e) =>
                                setShowPassword(e.target.checked)
                            }
                        />
                        Show password
                    </label>

                    <button
                        type="submit"
                        disabled={loading}
                        style={buttonStyle}
                    >
                        {loading ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <div style={dividerStyle}>
                    <p>OR</p>

                    <button
                        type="button"
                        onClick={() =>
                            signIn("github", { callbackUrl: "/" })
                        }
                        style={githubStyle}
                    >
                        Continue with GitHub
                    </button>
                </div>

                <p>
                    Don&apos;t have an account?{" "}
                    <Link href="/auth/register">
                        Create an account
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

const inputStyle = {
    display: "block",
    width: "100%",
    padding: "11px",
    margin: "8px 0 18px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    boxSizing: "border-box" as const,
};

const checkboxStyle = {
    display: "flex",
    gap: "8px",
    margin: "12px 0",
};

const forgotPasswordStyle = {
    textAlign: "right" as const,
    marginTop: "-10px",
    marginBottom: "15px",
    fontSize: "14px",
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

const githubStyle = {
    ...buttonStyle,
    backgroundColor: "#24292f",
};

const dividerStyle = {
    textAlign: "center" as const,
    margin: "22px 0",
};

const successStyle = {
    color: "#166534",
    backgroundColor: "#dcfce7",
    padding: "12px",
    borderRadius: "5px",
    margin: "15px 0",
};

const errorStyle = {
    color: "crimson",
    margin: "15px 0",
};

