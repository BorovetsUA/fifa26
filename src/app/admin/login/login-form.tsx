"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export function AdminLoginForm() {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json().catch(() => ({}));
    setLoading(false);

    if (!response.ok) {
      setError(typeof data.error === "string" ? data.error : "Не удалось войти.");
      return;
    }

    window.location.href = "/admin";
  }

  return (
    <form className="admin-login-card stack" onSubmit={submit}>
      <div>
        <h1 style={{ margin: 0, fontSize: 26 }}>Admin Login</h1>
        <p className="muted" style={{ marginBottom: 0 }}>World Cup USD Predictor</p>
      </div>
      <label className="admin-field">
        <span>Email</span>
        <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="username" required />
      </label>
      <label className="admin-field">
        <span>Password</span>
        <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" autoComplete="current-password" required minLength={8} />
      </label>
      {error ? <p className="admin-error">{error}</p> : null}
      <button className="cta" disabled={loading} type="submit">{loading ? "Проверяем..." : "Войти"}</button>
      <p className="muted" style={{ margin: 0, fontSize: 12 }}>Dev default: admin@example.com / admin12345. В production задайте bcrypt hash через env.</p>
    </form>
  );
}
