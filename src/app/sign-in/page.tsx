'use client'

import { Suspense, useState } from "react"
import Image from "next/image"
import { signIn } from "next-auth/react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function SignIn() {
  return (
    <Suspense>
      <SignInForm />
    </Suspense>
  )
}

function SignInForm() {
  const [identifier, setIdentifier] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const params = useSearchParams()
  const callbackUrl = params.get("callbackUrl") || "/"

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const res = await signIn("credentials", {
      redirect: false,
      identifier,
      password,
      callbackUrl,
    })
    setLoading(false)
    if (res?.error) {
      setError("Invalid credentials")
    } else {
      window.location.assign(callbackUrl)
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 p-4">
      <div className="w-full max-w-md rounded-xl border bg-background p-6 shadow-lg">
        <div className="flex flex-col items-center gap-2">
          <div className="relative h-16 w-16">
            <Image src="/lcu-logo.png" alt="LCU" fill sizes="64px" className="object-contain" onErrorCapture={(e:any)=>{(e.target as HTMLImageElement).src='/logo.svg'}} />
          </div>
          <h1 className="text-xl font-bold">LCU GradeHub</h1>
          <p className="text-sm text-muted-foreground">Sign in with your matric number or email</p>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <div>
            <Input
              placeholder="Matric No or Email"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          </div>
          <div>
            <Input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button className="w-full" disabled={loading} type="submit">
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          No account? <Link href="/sign-up" className="text-primary">Create one</Link>
        </p>
      </div>
    </div>
  )
}
