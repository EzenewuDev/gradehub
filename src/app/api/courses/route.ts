import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { scoreToGrade, scoreToGradePoint, gradeToGradePoint } from '@/lib/grade-utils'
import { requireStudentId } from '@/lib/auth-helpers'
import { rateLimit } from '@/lib/rate-limit'

// GET - Fetch all courses for a student or semester
export async function GET(request: Request) {
  try {
    const limit = rateLimit('courses:get')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const semesterId = searchParams.get('semesterId')

    // Auth
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res

    if (semesterId) {
      const courses = await db.course.findMany({
        where: { semesterId, studentId: sessionId! },
        orderBy: { courseCode: 'asc' },
      })
      return NextResponse.json(courses)
    }

    const targetId = studentId && studentId === sessionId ? studentId : sessionId

    const courses = await db.course.findMany({
      where: { studentId: targetId! },
      include: {
        semester: true,
      },
      orderBy: [{ semester: { session: 'desc' } }, { courseCode: 'asc' }],
    })

    return NextResponse.json(courses)
  } catch (error) {
    console.error('Error fetching courses:', error)
    return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 })
  }
}

// POST - Create a new course
export async function POST(request: Request) {
  try {
    const limit = rateLimit('courses:post')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const body = await request.json()
    const { studentId, semesterId, courseCode, courseTitle, creditUnit, score, grade, lecturer, venue, status } = body
    if (!studentId || studentId !== sessionId) {
      return NextResponse.json({ error: 'Invalid student' }, { status: 400 })
    }

    // Calculate grade and gradePoint from score if provided
    let finalGrade = grade
    let gradePoint: number | null = null

    if (score !== null && score !== undefined) {
      finalGrade = scoreToGrade(Number(score))
      gradePoint = scoreToGradePoint(Number(score))
    } else if (grade) {
      gradePoint = gradeToGradePoint(grade)
    }

    const course = await db.course.create({
      data: {
        studentId,
        semesterId,
        courseCode: courseCode.toUpperCase(),
        courseTitle,
        creditUnit: parseInt(creditUnit),
        score: score ? parseInt(score) : null,
        grade: finalGrade || null,
        gradePoint,
        lecturer,
        venue,
        status: status || 'ongoing',
      },
    })

    return NextResponse.json(course)
  } catch (error) {
    console.error('Error creating course:', error)
    return NextResponse.json({ error: 'Failed to create course' }, { status: 500 })
  }
}

// PUT - Update a course
export async function PUT(request: Request) {
  try {
    const limit = rateLimit('courses:put')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const body = await request.json()
    const { id, score, grade, ...data } = body

    // Calculate grade and gradePoint from score if provided
    let updateData: Record<string, unknown> = { ...data, updatedAt: new Date() }

    if (score !== undefined) {
      updateData.score = score ? parseInt(score) : null
      if (score) {
        updateData.grade = scoreToGrade(parseInt(score))
        updateData.gradePoint = scoreToGradePoint(parseInt(score))
      } else {
        updateData.grade = null
        updateData.gradePoint = null
      }
    } else if (grade !== undefined) {
      updateData.grade = grade || null
      updateData.gradePoint = grade ? gradeToGradePoint(grade) : null
    }

    const course = await db.course.update({
      where: { id, studentId: sessionId! } as any,
      data: updateData,
    })

    return NextResponse.json(course)
  } catch (error) {
    console.error('Error updating course:', error)
    return NextResponse.json({ error: 'Failed to update course' }, { status: 500 })
  }
}

// DELETE - Delete a course
export async function DELETE(request: Request) {
  try {
    const limit = rateLimit('courses:delete')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Course ID is required' }, { status: 400 })
    }

    await db.course.deleteMany({ where: { id, studentId: sessionId! } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting course:', error)
    return NextResponse.json({ error: 'Failed to delete course' }, { status: 500 })
  }
}
