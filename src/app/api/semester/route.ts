import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireStudentId } from '@/lib/auth-helpers'
import { rateLimit } from '@/lib/rate-limit'

// GET - Fetch all semesters for a student
export async function GET(request: Request) {
  try {
    const limit = rateLimit('semester:get')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')

    const targetId = studentId && studentId === sessionId ? studentId : sessionId

    const semesters = await db.semester.findMany({
      where: { studentId: targetId! },
      include: {
        courses: true,
      },
      orderBy: [{ session: 'desc' }, { semester: 'desc' }],
    })

    return NextResponse.json(semesters)
  } catch (error) {
    console.error('Error fetching semesters:', error)
    return NextResponse.json({ error: 'Failed to fetch semesters' }, { status: 500 })
  }
}

// POST - Create a new semester
export async function POST(request: Request) {
  try {
    const limit = rateLimit('semester:post')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const body = await request.json()
    const { studentId, name, session, semester, level, isCurrent } = body
    if (!studentId || studentId !== sessionId) {
      return NextResponse.json({ error: 'Invalid student' }, { status: 400 })
    }

    // If setting as current, unset other current semesters
    if (isCurrent) {
      await db.semester.updateMany({
        where: { studentId },
        data: { isCurrent: false },
      })
    }

    const newSemester = await db.semester.create({
      data: {
        studentId,
        name,
        session,
        semester,
        level,
        isCurrent: isCurrent || false,
      },
    })

    return NextResponse.json(newSemester)
  } catch (error) {
    console.error('Error creating semester:', error)
    return NextResponse.json({ error: 'Failed to create semester' }, { status: 500 })
  }
}

// PUT - Update a semester
export async function PUT(request: Request) {
  try {
    const limit = rateLimit('semester:put')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const body = await request.json()
    const { id, studentId, ...data } = body
    if (!id || !studentId || studentId !== sessionId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    // If setting as current, unset other current semesters
    if (data.isCurrent) {
      await db.semester.updateMany({
        where: { studentId },
        data: { isCurrent: false },
      })
    }

    const semester = await db.semester.update({
      where: { id, studentId } as any,
      data: {
        ...data,
        updatedAt: new Date(),
      },
    })

    return NextResponse.json(semester)
  } catch (error) {
    console.error('Error updating semester:', error)
    return NextResponse.json({ error: 'Failed to update semester' }, { status: 500 })
  }
}

// DELETE - Delete a semester
export async function DELETE(request: Request) {
  try {
    const limit = rateLimit('semester:delete')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Semester ID is required' }, { status: 400 })
    }

    await db.semester.deleteMany({ where: { id, studentId: sessionId! } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting semester:', error)
    return NextResponse.json({ error: 'Failed to delete semester' }, { status: 500 })
  }
}
