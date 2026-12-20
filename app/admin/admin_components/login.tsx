"use client";

import { useEffect, useState } from "react";

type loginParams = {
    logIn: React.Dispatch<React.SetStateAction<boolean>>;
};

const Login = ({ logIn }: loginParams) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loginError, setLoginError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        void fetch("/api/admin/session")
            .then(async (response) => {
                if (!response.ok) return;
                const session: unknown = await response.json();
                if (
                    typeof session === "object" &&
                    session !== null &&
                    "authenticated" in session &&
                    session.authenticated === true
                ) {
                    logIn(true);
                }
            })
            .catch((error: unknown) => {
                console.error("Could not restore admin session:", error);
            });
    }, [logIn]);

    const checkCredentials = async () => {
        setIsSubmitting(true);
        try {
            const response = await fetch("/api/admin/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            if (!response.ok) {
                const payload: unknown = await response.json().catch(() => null);
                const message =
                    typeof payload === "object" &&
                    payload !== null &&
                    "error" in payload &&
                    typeof payload.error === "string"
                        ? payload.error
                        : "Prijava ni uspela.";
                setLoginError(response.status === 401
                    ? "Email ali geslo ni pravilno"
                    : message);
                logIn(false);
                return;
            }
            setLoginError(null);
            logIn(true);
        } catch (error) {
            console.error("Could not sign in admin:", error);
            setLoginError("Prijava ni uspela. Poskusite znova.");
            logIn(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div
            className="flex h-screen bg-[#0F1115] font-sans"
            style={{ fontFamily: "Inter, system-ui, sans-serif" }}
        >
            <div className="w-full max-w-xs m-auto bg-[#161A20] border border-white/5 rounded-xl shadow-lg shadow-black/40 p-8">
                <header>
                    <img className="w-20 mx-auto mb-6" src="logotip.webp" alt="Kokovit" />
                </header>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    checkCredentials();
                }}>
                    <div>
                        <label
                            className="block mb-2 text-sm font-medium text-slate-300"
                            htmlFor="email"
                        >
                            Email
                        </label>

                        <input
                            className="w-full p-2.5 mb-6 text-slate-100 bg-[#0F1115] border border-white/10 rounded-lg outline-none transition-all duration-200 focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                            type="email"
                            name="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label
                            className="block mb-2 text-sm font-medium text-slate-300"
                            htmlFor="password"
                        >
                            Password
                        </label>

                        <input
                            className="w-full p-2.5 mb-6 text-slate-100 bg-[#0F1115] border border-white/10 rounded-lg outline-none transition-all duration-200 focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                            type="password"
                            name="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div>
                        <button
                            disabled={isSubmitting}
                            className="w-full bg-[#4CAF50] hover:bg-[#43A047] text-white font-semibold py-2.5 px-4 mb-2 rounded-lg cursor-pointer shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                            type="submit"
                        >
                            {isSubmitting ? "Prijava..." : "Prijava"}
                        </button>
                    </div>

                    {loginError && (
                        <div className="w-full text-center mt-4">
                            <p className="text-red-400 text-sm font-medium">
                                {loginError}
                            </p>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default Login;
