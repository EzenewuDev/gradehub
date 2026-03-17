'use client'

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SignUp() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setLoading(true)
    setError(null)
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId: form.get('studentId'),
        email: form.get('email'),
        password: form.get('password'),
        firstName: form.get('firstName'),
        lastName: form.get('lastName'),
        department: form.get('department') || 'Unknown',
        faculty: form.get('faculty') || 'Unknown',
        level: Number(form.get('level') || 100),
        admissionYear: Number(form.get('admissionYear') || new Date().getFullYear()),
      }),
    })
    setLoading(false)
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      setError(data.error || 'Failed to register')
      return
    }
    router.push('/sign-in')
  }

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 p-4">
      <div className="w-full max-w-lg rounded-xl border bg-background p-6 shadow-lg">
        <div className="flex flex-col items-center gap-2">
          <div className="relative h-16 w-16">
            <Image src="/lcu-logo.png" alt="LCU" fill sizes="64px" className="object-contain" onErrorCapture={(e:any)=>{(e.target as HTMLImageElement).src='/logo.svg'}} />
          </div>
          <h1 className="text-xl font-bold">Create Your LCU GradeHub Account</h1>
          <p className="text-sm text-muted-foreground">Use your matric number and email</p>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input name="firstName" placeholder="First name" required />
          <Input name="lastName" placeholder="Last name" required />
          <Input name="studentId" placeholder="Matric number" required className="md:col-span-2" />
          <Input name="email" type="email" placeholder="Email" required className="md:col-span-2" />
          <Input name="password" type="password" placeholder="Password" required className="md:col-span-2" />
          <Input name="department" placeholder="Department" />
          <Input name="faculty" placeholder="Faculty" />
          <Input name="level" type="number" placeholder="Level (e.g., 300)" />
          <Input name="admissionYear" type="number" placeholder="Admission year" />
          {error && <p className="text-sm text-red-600 md:col-span-2">{error}</p>}
          <Button className="w-full md:col-span-2" type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Account'}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Already have an account? <Link href="/sign-in" className="text-primary">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

