"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { setAuthSession } from "@/lib/auth";
import { getOrCreateGuestToken } from "@/lib/api/cv";

type AuthClientProps = {
  mode: "login" | "signup";
  locale: "en" | "ne";
};

export function AuthClient({ mode, locale }: AuthClientProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const t =
    locale === "ne"
      ? {
          loginTitle: "लगइन",
          signupTitle: "साइन अप",
          name: "नाम",
          phone: "फोन नम्बर",
          email: "इमेल",
          password: "पासवर्ड",
          confirmPassword: "पासवर्ड पुष्टि",
          submitLogin: "लगइन गर्नुहोस्",
          submitSignup: "खाता बनाउनुहोस्",
          switchToLogin: "पहिले नै खाता छ? लगइन",
          switchToSignup: "खाता छैन? साइन अप",
          failed: "अनुरोध सफल भएन। पुन: प्रयास गर्नुहोस्।",
        }
      : {
          loginTitle: "Login",
          signupTitle: "Sign Up",
          name: "Name",
          phone: "Phone Number",
          email: "Email",
          password: "Password",
          confirmPassword: "Confirm Password",
          submitLogin: "Login",
          submitSignup: "Create Account",
          switchToLogin: "Already have an account? Login",
          switchToSignup: "No account yet? Sign up",
          failed: "Request failed. Please try again.",
        };

  const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const body =
        mode === "signup"
          ? { name, phone, email, password, password_confirmation: passwordConfirmation }
          : { email, password };
      const response = await fetch(`${apiBase}/auth/${mode === "signup" ? "register" : "login"}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "X-Guest-Token": getOrCreateGuestToken(),
        },
        body: JSON.stringify(body),
      });

      const payload = (await response.json()) as {
        token?: string;
        user?: { id: number; name: string; email: string; phone?: string | null };
        message?: string;
      };
      if (!response.ok || !payload.token || !payload.user) {
        setError(payload.message ?? t.failed);
        return;
      }

      setAuthSession(payload.token, payload.user);
      router.push(`/${locale}/account`);
      router.refresh();
    } catch {
      setError(t.failed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-[var(--color-border)] bg-white p-7">
      <h1 className="text-3xl font-semibold text-[var(--foreground)]">
        {mode === "signup" ? t.signupTitle : t.loginTitle}
      </h1>
      {mode === "signup" ? (
        <Input placeholder={t.name} value={name} onChange={(e) => setName(e.target.value)} required />
      ) : null}
      {mode === "signup" ? (
        <Input placeholder={t.phone} value={phone} onChange={(e) => setPhone(e.target.value)} required />
      ) : null}
      <Input placeholder={t.email} value={email} onChange={(e) => setEmail(e.target.value)} required />
      <Input
        type="password"
        placeholder={t.password}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {mode === "signup" ? (
        <Input
          type="password"
          placeholder={t.confirmPassword}
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          required
        />
      ) : null}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button type="submit" className="w-full justify-center" disabled={loading}>
        {mode === "signup" ? t.submitSignup : t.submitLogin}
      </Button>
      <a className="block text-center text-sm text-[var(--color-primary)]" href={`/${locale}/${mode === "signup" ? "login" : "signup"}`}>
        {mode === "signup" ? t.switchToLogin : t.switchToSignup}
      </a>
    </form>
  );
}
