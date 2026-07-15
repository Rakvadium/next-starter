"use client";

import { useState } from "react";

type GreetingResponse = {
  message: string;
  timestamp: string;
};

export default function GreetingDemo() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState<GreetingResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/greeting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = (await response.json()) as GreetingResponse;
      setGreeting(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-4 rounded-2xl border border-black/[.08] bg-white p-6 shadow-sm dark:border-white/[.145] dark:bg-zinc-950">
      <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
        Try the API
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
          aria-label="Your name"
          className="flex-1 rounded-full border border-black/[.12] px-4 py-2 text-black outline-none focus:border-black dark:border-white/[.2] dark:bg-black dark:text-zinc-50 dark:focus:border-white"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-foreground px-5 py-2 font-medium text-background transition-colors hover:bg-[#383838] disabled:opacity-60 dark:hover:bg-[#ccc]"
        >
          {loading ? "Loading..." : "Say hello"}
        </button>
      </form>

      {greeting && (
        <div
          role="status"
          className="rounded-xl bg-zinc-100 px-4 py-3 text-black dark:bg-zinc-900 dark:text-zinc-50"
        >
          <p className="text-lg font-medium">{greeting.message}</p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Served at {greeting.timestamp}
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
