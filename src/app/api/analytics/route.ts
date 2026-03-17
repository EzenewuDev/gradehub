import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { GRADING_SYSTEM } from '@/lib/grade-utils'
import { requireStudentId } from '@/lib/auth-helpers'
import { rateLimit } from '@/lib/rate-limit'

// GET - Fetch analytics data for a student
export async function GET(request: Request) {
  try {
    const limit = rateLimit('analytics:get')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')

    const targetStudentId = studentId && studentId === sessionId ? studentId : sessionId

    // Get all semesters with courses
    const semesters = await db.semester.findMany({
      where: { studentId: targetStudentId },
      include: {
        courses: true,
      },
      orderBy: [{ session: 'asc' }, { semester: 'asc' }],
    })

    // CGPA Trend Data
    const cgpaTrend: Array<{ name: string; semester: string; gpa: number; cgpa: number }> = []
    let cumulativePoints = 0
    let cumulativeUnits = 0

    for (const semester of semesters) {
      let semesterPoints = 0
      let semesterUnits = 0

      for (const course of semester.courses) {
        if (course.gradePoint !== null && course.creditUnit > 0) {
          semesterPoints += course.gradePoint * course.creditUnit
          semesterUnits += course.creditUnit
        }
      }

      cumulativePoints += semesterPoints
      cumulativeUnits += semesterUnits

      const semesterGPA = semesterUnits > 0 ? semesterPoints / semesterUnits : 0
      const cumulativeGPA = cumulativeUnits > 0 ? cumulativePoints / cumulativeUnits : 0

      cgpaTrend.push({
        name: semester.name,
        semester: semester.name.split(' ')[0].charAt(0) + semester.name.split(' ')[1]?.charAt(0) || '',
        gpa: Math.round(semesterGPA * 100) / 100,
        cgpa: Math.round(cumulativeGPA * 100) / 100,
      })
    }

    // Grade Distribution
    const allCourses = semesters.flatMap((s) => s.courses)
    const gradeCount: Record<string, number> = {}
    GRADING_SYSTEM.forEach((g) => {
      gradeCount[g.grade] = 0
    })

    for (const course of allCourses) {
      if (course.grade) {
        gradeCount[course.grade] = (gradeCount[course.grade] || 0) + 1
      }
    }

    const gradeDistribution = GRADING_SYSTEM.map((g) => ({
      name: g.grade,
      value: gradeCount[g.grade] || 0,
      color: g.grade === 'A' ? '#22C55E' : g.grade === 'B' ? '#3B82F6' : g.grade === 'C' ? '#F59E0B' : g.grade === 'D' ? '#F97316' : g.grade === 'E' ? '#A16207' : '#EF4444',
    })).filter((g) => g.value > 0)

    // Semester Comparison
    const semesterComparison = semesters.map((semester) => {
      let totalUnits = 0
      let totalPoints = 0

      for (const course of semester.courses) {
        if (course.gradePoint !== null && course.creditUnit > 0) {
          totalUnits += course.creditUnit
          totalPoints += course.gradePoint * course.creditUnit
        }
      }

      const gpa = totalUnits > 0 ? totalPoints / totalUnits : 0

      return {
        name: semester.name.split(' ').slice(0, 2).join(' '),
        gpa: Math.round(gpa * 100) / 100,
        courses: semester.courses.length,
        creditUnits: totalUnits,
      }
    })

    // Performance Insights
    const insights = generateInsights(cgpaTrend, gradeDistribution, allCourses)

    return NextResponse.json({
      cgpaTrend,
      gradeDistribution,
      semesterComparison,
      performanceInsights: insights,
    })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}

function generateInsights(
  cgpaTrend: { name: string; gpa: number; cgpa: number }[],
  gradeDistribution: { name: string; value: number }[],
  allCourses: { grade?: string | null; creditUnit: number }[]
) {
  const insights: string[] = []

  if (cgpaTrend.length === 0) {
    insights.push('Start adding courses to see your performance insights.')
    return insights
  }

  const latestCGPA = cgpaTrend[cgpaTrend.length - 1]?.cgpa || 0

  // CGPA Classification
  if (latestCGPA >= 4.5) {
    insights.push('🎉 Excellent! You are on track for a First Class degree.')
  } else if (latestCGPA >= 3.5) {
    insights.push('👍 Great work! You are in Second Class Upper division.')
  } else if (latestCGPA >= 2.5) {
    insights.push('📈 Good progress! You are in Second Class Lower division.')
  } else if (latestCGPA >= 1.5) {
    insights.push('💪 Keep pushing! You are in Third Class division.')
  }

  // Trend Analysis
  if (cgpaTrend.length >= 2) {
    const recentGPA = cgpaTrend[cgpaTrend.length - 1].gpa
    const previousGPA = cgpaTrend[cgpaTrend.length - 2].gpa

    if (recentGPA > previousGPA) {
      insights.push(`📈 Your GPA improved from ${previousGPA.toFixed(2)} to ${recentGPA.toFixed(2)} this semester!`)
    } else if (recentGPA < previousGPA) {
      insights.push(`📉 Your GPA dropped from ${previousGPA.toFixed(2)} to ${recentGPA.toFixed(2)}. Focus on improving!`)
    } else {
      insights.push(`➡️ Your GPA remained stable at ${recentGPA.toFixed(2)}.`)
    }
  }

  // Grade Distribution Insights
  const totalGradedCourses = gradeDistribution.reduce((sum, g) => sum + g.value, 0)
  const passRate = allCourses.filter((c) => c.grade && c.grade !== 'F').length / allCourses.length * 100

  if (passRate > 0) {
    insights.push(`📊 Your pass rate is ${passRate.toFixed(1)}% across ${allCourses.length} courses.`)
  }

  // Most Common Grade
  const mostCommonGrade = gradeDistribution.sort((a, b) => b.value - a.value)[0]
  if (mostCommonGrade && mostCommonGrade.value > 0) {
    insights.push(`📝 Your most frequent grade is ${mostCommonGrade.name} (${mostCommonGrade.value} courses).`)
  }

  return insights
}
