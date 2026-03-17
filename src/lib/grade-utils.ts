// Nigerian University Grading System (5.0 Scale)
// Lead City University Standard

export interface GradeInfo {
  grade: string
  minScore: number
  maxScore: number
  gradePoint: number
  remark: string
}

export const GRADING_SYSTEM: GradeInfo[] = [
  { grade: 'A', minScore: 70, maxScore: 100, gradePoint: 5.0, remark: 'Excellent' },
  { grade: 'B', minScore: 60, maxScore: 69, gradePoint: 4.0, remark: 'Very Good' },
  { grade: 'C', minScore: 50, maxScore: 59, gradePoint: 3.0, remark: 'Good' },
  { grade: 'D', minScore: 45, maxScore: 49, gradePoint: 2.0, remark: 'Pass' },
  { grade: 'E', minScore: 40, maxScore: 44, gradePoint: 1.0, remark: 'Weak Pass' },
  { grade: 'F', minScore: 0, maxScore: 39, gradePoint: 0.0, remark: 'Fail' },
]

export const GRADE_OPTIONS = ['A', 'B', 'C', 'D', 'E', 'F']

export function scoreToGrade(score: number): string {
  for (const gradeInfo of GRADING_SYSTEM) {
    if (score >= gradeInfo.minScore && score <= gradeInfo.maxScore) {
      return gradeInfo.grade
    }
  }
  return 'F'
}

export function scoreToGradePoint(score: number): number {
  for (const gradeInfo of GRADING_SYSTEM) {
    if (score >= gradeInfo.minScore && score <= gradeInfo.maxScore) {
      return gradeInfo.gradePoint
    }
  }
  return 0.0
}

export function gradeToGradePoint(grade: string): number {
  const gradeInfo = GRADING_SYSTEM.find((g) => g.grade === grade.toUpperCase())
  return gradeInfo ? gradeInfo.gradePoint : 0.0
}

export function getGradeRemark(grade: string): string {
  const gradeInfo = GRADING_SYSTEM.find((g) => g.grade === grade.toUpperCase())
  return gradeInfo ? gradeInfo.remark : 'Unknown'
}

export function calculateGPA(courses: Array<{ creditUnit: number; gradePoint: number | null }>): {
  gpa: number
  totalUnits: number
  totalPoints: number
} {
  let totalUnits = 0
  let totalPoints = 0

  for (const course of courses) {
    if (course.gradePoint !== null && course.gradePoint !== undefined) {
      totalUnits += course.creditUnit
      totalPoints += course.creditUnit * course.gradePoint
    }
  }

  const gpa = totalUnits > 0 ? totalPoints / totalUnits : 0

  return {
    gpa: Math.round(gpa * 100) / 100,
    totalUnits,
    totalPoints: Math.round(totalPoints * 100) / 100,
  }
}

export function calculateCGPA(
  semesters: Array<{
    courses: Array<{ creditUnit: number; gradePoint: number | null }>
  }>
): {
  cgpa: number
  totalUnits: number
  totalPoints: number
} {
  let totalUnits = 0
  let totalPoints = 0

  for (const semester of semesters) {
    const semesterGPA = calculateGPA(semester.courses)
    totalUnits += semesterGPA.totalUnits
    totalPoints += semesterGPA.totalPoints
  }

  const cgpa = totalUnits > 0 ? totalPoints / totalUnits : 0

  return {
    cgpa: Math.round(cgpa * 100) / 100,
    totalUnits,
    totalPoints: Math.round(totalPoints * 100) / 100,
  }
}

export function getCGPAClassification(cgpa: number): { class: string; color: string } {
  if (cgpa >= 4.5) return { class: 'First Class Honours', color: 'text-yellow-500' }
  if (cgpa >= 3.5) return { class: 'Second Class Honours (Upper Division)', color: 'text-green-500' }
  if (cgpa >= 2.5) return { class: 'Second Class Honours (Lower Division)', color: 'text-blue-500' }
  if (cgpa >= 1.5) return { class: 'Third Class Honours', color: 'text-orange-500' }
  if (cgpa >= 1.0) return { class: 'Pass', color: 'text-gray-500' }
  return { class: 'Fail', color: 'text-red-500' }
}

export function getGradeColor(grade: string): string {
  switch (grade.toUpperCase()) {
    case 'A':
      return 'bg-green-500'
    case 'B':
      return 'bg-blue-500'
    case 'C':
      return 'bg-yellow-500'
    case 'D':
      return 'bg-orange-500'
    case 'E':
      return 'bg-amber-600'
    case 'F':
      return 'bg-red-500'
    default:
      return 'bg-gray-500'
  }
}

export function getGradeColors(grade: string): { bg: string; text: string; border: string } {
  const g = grade.toUpperCase()
  if (g === 'A') return { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', border: 'border-green-300 dark:border-green-800' }
  if (g === 'B') return { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-300 dark:border-blue-800' }
  if (g === 'C') return { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', border: 'border-yellow-300 dark:border-yellow-800' }
  if (g === 'D') return { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400', border: 'border-orange-300 dark:border-orange-800' }
  if (g === 'E') return { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-300 dark:border-amber-800' }
  return { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', border: 'border-red-300 dark:border-red-800' }
}

export function getGPABarColor(gpa: number): string {
  if (gpa >= 4.5) return 'bg-gradient-to-r from-yellow-400 to-yellow-600'
  if (gpa >= 3.5) return 'bg-gradient-to-r from-green-400 to-green-600'
  if (gpa >= 2.5) return 'bg-gradient-to-r from-blue-400 to-blue-600'
  if (gpa >= 1.5) return 'bg-gradient-to-r from-orange-400 to-orange-600'
  return 'bg-gradient-to-r from-red-400 to-red-600'
}

// Calculate required GPA to achieve target CGPA
export function calculateRequiredGPA(
  currentCGPA: number,
  currentTotalUnits: number,
  targetCGPA: number,
  futureUnits: number
): {
  requiredGPA: number
  isAchievable: boolean
  message: string
} {
  if (futureUnits <= 0) {
    return {
      requiredGPA: 0,
      isAchievable: currentCGPA >= targetCGPA,
      message: currentCGPA >= targetCGPA ? 'Target already achieved!' : 'No more units to improve CGPA',
    }
  }

  const currentPoints = currentCGPA * currentTotalUnits
  const targetPoints = targetCGPA * (currentTotalUnits + futureUnits)
  const requiredPoints = targetPoints - currentPoints
  const requiredGPA = requiredPoints / futureUnits

  const isAchievable = requiredGPA <= 5.0 && requiredGPA >= 0

  let message = ''
  if (!isAchievable) {
    if (requiredGPA > 5.0) {
      message = 'Target is not achievable with remaining units'
    } else {
      message = 'Invalid calculation'
    }
  } else if (requiredGPA <= currentCGPA) {
    message = `Maintain or improve your current performance`
  } else {
    message = `You need to achieve a GPA of ${requiredGPA.toFixed(2)} in future semesters`
  }

  return {
    requiredGPA: Math.round(requiredGPA * 100) / 100,
    isAchievable,
    message,
  }
}
