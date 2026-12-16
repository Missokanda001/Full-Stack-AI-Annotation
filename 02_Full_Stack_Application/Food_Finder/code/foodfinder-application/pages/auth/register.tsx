import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Head from "next/head";

export default function Register() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setMessage("");

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        if (password.length < 8) {
            setMessage("Password must contain at least 8 characters.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password }),
            });

            const result = await response.json();

            if (!response.ok) {
                setMessage(result.message || "Registration failed.");
                return;
            }

            await router.push("/auth/signin?registered=1");
        } catch {
            setMessage("Unable to connect. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Head>
                <title>Create Account | Food Finder</title>
                <meta name="description" content="Create your Food Finder account." />
            </Head>

            <main style={{
                maxWidth: "440px",
                margin: "50px auto",
                padding: "30px",
                border: "1px solid #ddd",
                borderRadius: "10px",
            }}>
                <h1>Create your account</h1>
                <p>Join Food Finder and discover great places to eat.</p>

                {message && (
                    <p role="alert" style={{ color: "crimson" }}>
                        {message}
                    </p>
                )}

                <form onSubmit={handleRegister}>
                    <label htmlFor="name">Full name</label>
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        maxLength={100}
                        autoComplete="name"
                        style={inputStyle}
                    />

                    <label htmlFor="email">Email address</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                        style={inputStyle}
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                        maxLength={72}
                        autoComplete="new-password"
                        style={inputStyle}
                    />

                    <label htmlFor="confirmPassword">Confirm password</label>
                    <input
                        id="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        maxLength={72}
                        autoComplete="new-password"
                        style={inputStyle}
                    />

                    <label style={{ display: "flex", gap: "8px", margin: "12px 0" }}>
                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={(e) => setShowPassword(e.target.checked)}
                        />
                        Show password
                    </label>

                    <button
                        type="submit"
                        disabled={loading}
                        style={buttonStyle}
                    >
                        {loading ? "Creating account..." : "Create account"}
                    </button>
                </form>

                <p style={{ marginTop: "20px" }}>
                    Already have an account?{" "}
                    <Link href="/auth/signin">Sign in</Link>
                </p>
            </main>
        </>
    );
}

const inputStyle = {
    display: "block",
    width: "100%",
    padding: "11px",
    margin: "8px 0 18px",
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
