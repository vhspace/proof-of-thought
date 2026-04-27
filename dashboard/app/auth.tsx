"use client"

import { useState, useEffect, type ReactNode } from "react"
import { Lock } from "lucide-react"

const STORAGE_KEY = "pot-auth"

export function AuthGate({ children }: { children: ReactNode }) {
  const [authed, setAuthed] = useState(false)
  const [checking, setChecking] = useState(true)
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    if (saved) {
      verifyPassword(saved).then((ok) => {
        if (ok) setAuthed(true)
        setChecking(false)
      })
    } else {
      setChecking(false)
    }
  }, [])

  async function verifyPassword(pw: string): Promise<boolean> {
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `${window.location.protocol}//${window.location.hostname}:3001`
      const res = await fetch(`${apiBase}/api/auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      })
      return res.ok
    } catch {
      return false
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    const ok = await verifyPassword(password)
    if (ok) {
      sessionStorage.setItem(STORAGE_KEY, password)
      setAuthed(true)
    } else {
      setError("Invalid password")
    }
  }

  if (checking) return null

  if (authed) return <>{children}</>

  return (
    <div className="h-screen bg-background flex items-center justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <div className="flex flex-col items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center">
            <Lock size={20} className="text-accent" />
          </div>
          <h1 className="font-mono font-bold text-lg tracking-wider">PROOF OF THOUGHT</h1>
          <p className="text-xs text-muted">Enter password to access the dashboard</p>
        </div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoFocus
          className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-accent placeholder:text-muted"
        />
        {error && <p className="text-xs text-red-400">{error}</p>}
        <button
          type="submit"
          className="w-full bg-accent text-background text-sm font-semibold py-2.5 rounded-lg hover:bg-accent/85 transition"
        >
          Access Dashboard
        </button>
      </form>
    </div>
  )
}
