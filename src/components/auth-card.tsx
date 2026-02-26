"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { loginRobinhood, logoutRobinhood } from "@/lib/api";
import clsx from "clsx";

type Props = {
  onAuthed?: () => void;
};

export function AuthCard({ onAuthed }: Props) {
  const qc = useQueryClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mfa, setMfa] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  const login = useMutation({
    mutationFn: () => loginRobinhood({ email, password, mfaCode: mfa || undefined }),
    onSuccess: () => {
      setStatus("ok");
      qc.invalidateQueries({ queryKey: ["portfolioLive"] });
      onAuthed?.();
    },
    onError: () => setStatus("error"),
  });

  const logout = useMutation({
    mutationFn: logoutRobinhood,
    onSuccess: () => {
      setStatus("idle");
      qc.invalidateQueries({ queryKey: ["portfolioLive"] });
    },
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold">Robinhood Session</div>
          <div className="text-xs text-slate-500">Read-only. Credentials not stored.</div>
        </div>
        <div
          className={clsx(
            "h-2 w-2 rounded-full",
            status === "ok" ? "bg-green-500" : status === "error" ? "bg-red-500" : "bg-slate-300",
          )}
        />
      </div>

      <div className="mt-3 space-y-3 text-sm">
        <input
          type="email"
          placeholder="Email"
          className="w-full rounded-lg border border-slate-200 px-3 py-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-lg border border-slate-200 px-3 py-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="text"
          placeholder="MFA code (SMS/email)"
          className="w-full rounded-lg border border-slate-200 px-3 py-2"
          value={mfa}
          onChange={(e) => setMfa(e.target.value)}
        />
        <div className="flex gap-2">
          <button
            onClick={() => login.mutate()}
            disabled={login.isPending}
            className="rounded-lg bg-slate-900 px-4 py-2 text-white disabled:opacity-60"
          >
            {login.isPending ? "Signing in..." : "Sign in"}
          </button>
          <button
            onClick={() => logout.mutate()}
            className="rounded-lg border border-slate-200 px-4 py-2"
          >
            Sign out
          </button>
        </div>
        {status === "error" && <p className="text-xs text-red-600">Login failed. Check credentials/MFA.</p>}
      </div>
    </div>
  );
}

