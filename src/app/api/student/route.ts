import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireStudentId } from '@/lib/auth-helpers'
import { rateLimit } from '@/lib/rate-limit'

// GET - Fetch student profile
export async function GET() {
  try {
    const limit = rateLimit('student:get')
    if (!limit.ok) {
      return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    }
    const { studentId, res } = await requireStudentId(new Request(''))
    if (res) return res
    let student = await db.student.findUnique({ where: { id: studentId! } })

    if (!student) {
      // Create a default student if none exists
      student = await db.student.create({
        data: {
          studentId: 'LCU/0000/000',
          firstName: 'New',
          lastName: 'Student',
          email: `student-${Date.now()}@lcu.edu.ng`,
          department: 'Unknown',
          faculty: 'Unknown',
          level: 100,
          admissionYear: new Date().getFullYear(),
        },
      })
    }

    return NextResponse.json(student)
  } catch (error) {
    console.error('Error fetching student:', error)
    return NextResponse.json({ error: 'Failed to fetch student' }, { status: 500 })
  }
}

// PUT - Update student profile
export async function PUT(request: Request) {
  try {
    const limit = rateLimit('student:put')
    if (!limit.ok) {
      return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    }
    const { studentId, res } = await requireStudentId(request)
    if (res) return res
    const body = await request.json()
    const { id, ...data } = body

    if (!id || id !== studentId) {
      return NextResponse.json({ error: 'Student ID is required' }, { status: 400 })
    }

    const student = await db.student.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    })

    return NextResponse.json(student)
  } catch (error) {
    console.error('Error updating student:', error)
    return NextResponse.json({ error: 'Failed to update student' }, { status: 500 })
  }
}
