import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { calculateGPA, calculateCGPA, type SemesterResult, type CourseResult } from '@/lib/cgpa-calculator'
import { requireStudentId } from '@/lib/auth-helpers'
import { rateLimit } from '@/lib/rate-limit'

// GET - Calculate CGPA for a student
export async function GET(request: Request) {
  try {
    const limit = rateLimit('cgpa:get')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')

    const targetId = studentId && studentId === sessionId ? studentId : sessionId

    return calculateCGPAResponse(targetId!)
  } catch (error) {
    console.error('Error calculating CGPA:', error)
    return NextResponse.json({ error: 'Failed to calculate CGPA' }, { status: 500 })
  }
}

async function calculateCGPAResponse(studentId: string) {
  // Get all semesters with their courses
  const semesters = await db.semester.findMany({
    where: { studentId },
    include: {
      courses: true,
    },
    orderBy: [{ session: 'asc' }, { semester: 'asc' }],
  })

  // Calculate GPA for each semester
  const semesterResults: SemesterResult[] = semesters.map((semester) => {
    const courses: CourseResult[] = semester.courses.map((course) => ({
      id: course.id,
      courseCode: course.courseCode,
      courseTitle: course.courseTitle,
      creditUnit: course.creditUnit,
      score: course.score,
      grade: course.grade,
      gradePoint: course.gradePoint,
    }))

    const gpaResult = calculateGPA(courses)

    return {
      semesterId: semester.id,
      semesterName: semester.name,
      courses,
      totalCreditUnits: gpaResult.totalCreditUnits,
      totalGradePoints: gpaResult.totalGradePoints,
      gpa: gpaResult.gpa,
    }
  })

  // Calculate overall CGPA
  const cgpaResult = calculateCGPA(semesterResults)

  return NextResponse.json({
    cgpa: cgpaResult.cgpa,
    totalCreditUnits: cgpaResult.totalCreditUnits,
    totalGradePoints: cgpaResult.totalGradePoints,
    semesters: semesterResults,
  })
}
