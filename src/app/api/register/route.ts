import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      studentId,
      email,
      password,
      firstName,
      lastName,
      middleName,
      department,
      faculty,
      level,
      admissionYear,
    } = body

    if (!studentId || !email || !password || !firstName || !lastName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const exists = await db.student.findFirst({
      where: { OR: [{ email }, { studentId }] },
    })
    if (exists) {
      return NextResponse.json({ error: "Account already exists" }, { status: 409 })
    }

    const passwordHash = await bcrypt.hash(password, 12)
    const student = await db.student.create({
      data: {
        studentId,
        email,
        firstName,
        lastName,
        middleName: middleName ?? null,
        department: department ?? "Unknown",
        faculty: faculty ?? "Unknown",
        level: Number(level ?? 100),
        admissionYear: Number(admissionYear ?? new Date().getFullYear()),
        passwordHash,
      },
    })
    return NextResponse.json({ id: student.id })
  } catch (e) {
    console.error("Register error", e)
    return NextResponse.json({ error: "Failed to register" }, { status: 500 })
  }
}

