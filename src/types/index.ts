// Student Types
export interface Student {
  id: string
  studentId: string
  firstName: string
  lastName: string
  middleName: string | null
  email: string
  phone: string | null
  department: string
  faculty: string
  level: number
  admissionYear: number
  profileImage: string | null
  createdAt: string
  updatedAt: string
}

// Semester Types
export interface Semester {
  id: string
  studentId: string
  name: string
  session: string
  semester: number
  level: number
  isCurrent: boolean
  createdAt: string
  updatedAt: string
  courses?: Course[]
}

// Course Types
export interface Course {
  id: string
  studentId: string
  semesterId: string
  courseCode: string
  courseTitle: string
  creditUnit: number
  grade: string | null
  score: number | null
  gradePoint: number | null
  status: string
  lecturer: string | null
  venue: string | null
  createdAt: string
  updatedAt: string
  semester?: Semester
}

// Schedule Types
export interface Schedule {
  id: string
  studentId: string
  title: string
  description: string | null
  type: 'lecture' | 'exam' | 'assignment' | 'event' | 'study'
  date: string
  endTime: string | null
  venue: string | null
  color: string
  isRecurring: boolean
  recurrence: string | null
  reminder: boolean
  createdAt: string
  updatedAt: string
}

// Task Types
export interface Task {
  id: string
  studentId: string
  title: string
  description: string | null
  category: 'study' | 'assignment' | 'project' | 'reading' | 'other'
  priority: 'low' | 'medium' | 'high'
  dueDate: string | null
  completed: boolean
  createdAt: string
  updatedAt: string
}

// Target GPA Types
export interface TargetGPA {
  id: string
  studentId: string
  targetCGPA: number
  currentCGPA: number
  remainingUnits: number
  createdAt: string
  updatedAt: string
}

// Analytics Types
export interface CGPATrend {
  name: string
  semester: string
  gpa: number
  cgpa: number
}

export interface GradeDistribution {
  name: string
  value: number
  color: string
}

export interface SemesterComparison {
  name: string
  gpa: number
  courses: number
  creditUnits: number
}

export interface AnalyticsData {
  cgpaTrend: CGPATrend[]
  gradeDistribution: GradeDistribution[]
  semesterComparison: SemesterComparison[]
  performanceInsights: string[]
}

// CGPA Result Types
export interface CGPAResult {
  cgpa: number
  totalCreditUnits: number
  totalGradePoints: number
  semesters: SemesterResult[]
}

export interface SemesterResult {
  semesterId: string
  semesterName: string
  courses: CourseResult[]
  totalCreditUnits: number
  totalGradePoints: number
  gpa: number
}

export interface CourseResult {
  id: string
  courseCode: string
  courseTitle: string
  creditUnit: number
  score: number | null
  grade: string | null
  gradePoint: number | null
}
