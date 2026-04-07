"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { clearAuthSession, getAuthToken, getAuthUser } from "@/lib/auth";

type TopBarAuthLinksProps = {
  locale: "en" | "ne";
};

export function TopBarAuthLinks({ locale }: TopBarAuthLinksProps) {
  const loggedIn = useSyncExternalStore(
    () => () => {},
    () => Boolean(getAuthToken() && getAuthUser()),
    () => false,
  );

  const text =
    locale === "ne"
      ? {
          login: "लगइन",
          signup: "साइनअप",
          account: "खाता",
          logout: "लगआउट",
        }
      : {
          login: "Login",
          signup: "Signup",
          account: "Account",
          logout: "Logout",
        };

  async function handleLogout() {
    const token = getAuthToken();
    const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");

    if (token) {
      await fetch(`${apiBase}/auth/logout`, {
        method: "POST",
        headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      });
    }

    clearAuthSession();
    window.location.href = `/${locale}/login`;
  }

  if (!loggedIn) {
    return (
      <>
        <Link href={`/${locale}/login`} className="font-semibold text-[var(--color-primary)] hover:underline">
          {text.login}
        </Link>
        <Link href={`/${locale}/signup`} className="font-semibold text-[var(--color-primary)] hover:underline">
          {text.signup}
        </Link>
      </>
    );
  }

  return (
    <>
      <Link href={`/${locale}/account`} className="font-semibold text-[var(--color-primary)] hover:underline">
        {text.account}
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        className="font-semibold text-[var(--color-primary)] hover:underline"
      >
        {text.logout}
      </button>
    </>
  );
}
