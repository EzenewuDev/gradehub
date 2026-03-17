import { gradeToGradePoint, scoreToGradePoint } from './grade-utils'
export { getCGPAClassification } from './grade-utils'

export interface CourseResult {
  id: string
  courseCode: string
  courseTitle: string
  creditUnit: number
  score?: number | null
  grade?: string | null
  gradePoint?: number | null
}

export interface SemesterResult {
  semesterId: string
  semesterName: string
  courses: CourseResult[]
  totalCreditUnits: number
  totalGradePoints: number
  gpa: number
}

export interface CGPAResult {
  semesters: SemesterResult[]
  totalCreditUnits: number
  totalGradePoints: number
  cgpa: number
}

export function calculateGPA(courses: CourseResult[]): {
  totalCreditUnits: number
  totalGradePoints: number
  gpa: number
} {
  let totalCreditUnits = 0
  let totalGradePoints = 0

  for (const course of courses) {
    // Skip courses without grades
    if (!course.grade && !course.score) continue

    let gradePoint: number | null = null

    if (course.grade) {
      gradePoint = gradeToGradePoint(course.grade)
    } else if (course.score !== null && course.score !== undefined) {
      gradePoint = scoreToGradePoint(course.score)
    }

    if (gradePoint !== null) {
      totalCreditUnits += course.creditUnit
      totalGradePoints += course.creditUnit * gradePoint
    }
  }

  const gpa = totalCreditUnits > 0 ? totalGradePoints / totalCreditUnits : 0

  return {
    totalCreditUnits,
    totalGradePoints,
    gpa: Math.round(gpa * 100) / 100,
  }
}

export function calculateCGPA(semesterResults: SemesterResult[]): {
  totalCreditUnits: number
  totalGradePoints: number
  cgpa: number
} {
  let totalCreditUnits = 0
  let totalGradePoints = 0

  for (const semester of semesterResults) {
    totalCreditUnits += semester.totalCreditUnits
    totalGradePoints += semester.totalGradePoints
  }

  const cgpa = totalCreditUnits > 0 ? totalGradePoints / totalCreditUnits : 0

  return {
    totalCreditUnits,
    totalGradePoints,
    cgpa: Math.round(cgpa * 100) / 100,
  }
}

export function calculateRequiredGPA(
  targetCGPA: number,
  currentCGPA: number,
  currentCreditUnits: number,
  remainingCreditUnits: number
): number {
  if (remainingCreditUnits <= 0) return 0

  const currentTotalPoints = currentCGPA * currentCreditUnits
  const targetTotalPoints = targetCGPA * (currentCreditUnits + remainingCreditUnits)
  const requiredPoints = targetTotalPoints - currentTotalPoints

  const requiredGPA = requiredPoints / remainingCreditUnits

  // Cap at 5.0 (maximum possible GPA)
  return Math.min(Math.max(Math.round(requiredGPA * 100) / 100, 0), 5.0)
}

export function canAchieveTarget(
  targetCGPA: number,
  currentCGPA: number,
  currentCreditUnits: number,
  remainingCreditUnits: number
): { achievable: boolean; requiredGPA: number; message: string } {
  const requiredGPA = calculateRequiredGPA(
    targetCGPA,
    currentCGPA,
    currentCreditUnits,
    remainingCreditUnits
  )

  if (requiredGPA > 5.0) {
    return {
      achievable: false,
      requiredGPA,
      message: `Target CGPA of ${targetCGPA.toFixed(2)} is no longer achievable. You would need a GPA of ${requiredGPA.toFixed(2)} (maximum is 5.0) in remaining courses.`,
    }
  }

  if (requiredGPA <= 0) {
    return {
      achievable: true,
      requiredGPA: 0,
      message: `Congratulations! You have already achieved your target CGPA of ${targetCGPA.toFixed(2)}.`,
    }
  }

  return {
    achievable: true,
    requiredGPA,
    message: `You need a minimum GPA of ${requiredGPA.toFixed(2)} in your remaining ${remainingCreditUnits} credit units to achieve your target CGPA of ${targetCGPA.toFixed(2)}.`,
  }
}

// Format CGPA for display
export function formatCGPA(cgpa: number): string {
  return cgpa.toFixed(2)
}

// Get CGPA progress percentage
export function getCGPAProgress(cgpa: number): number {
  return Math.min((cgpa / 5.0) * 100, 100)
}
