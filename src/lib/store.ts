import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Course {
  id: string
  courseCode: string
  courseTitle: string
  creditUnit: number
  grade: string | null
  score: number | null
  gradePoint: number | null
  status: string
  lecturer: string | null
  venue: string | null
  semesterId: string
}

export interface Semester {
  id: string
  name: string
  session: string
  semester: number
  level: number
  isCurrent: boolean
  courses: Course[]
}

export interface ScheduleEvent {
  id: string
  title: string
  description: string | null
  type: 'lecture' | 'exam' | 'assignment' | 'event' | 'study'
  date: string
  endTime: string | null
  venue: string | null
  color: string
  isRecurring: boolean
  reminder: boolean
}

export interface Task {
  id: string
  title: string
  description: string | null
  category: 'study' | 'assignment' | 'project' | 'reading' | 'other'
  priority: 'low' | 'medium' | 'high'
  dueDate: string | null
  completed: boolean
}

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
}

export interface TargetGPA {
  targetCGPA: number
  currentCGPA: number
  remainingUnits: number
}

interface AppState {
  student: Student | null
  semesters: Semester[]
  schedules: ScheduleEvent[]
  tasks: Task[]
  targetGPA: TargetGPA | null
  activeTab: string

  // Actions
  setStudent: (student: Student) => void
  updateStudent: (data: Partial<Student>) => void
  setSemesters: (semesters: Semester[]) => void
  addSemester: (semester: Semester) => void
  updateSemester: (id: string, data: Partial<Semester>) => void
  deleteSemester: (id: string) => void
  addCourse: (semesterId: string, course: Course) => void
  updateCourse: (semesterId: string, courseId: string, data: Partial<Course>) => void
  deleteCourse: (semesterId: string, courseId: string) => void
  setSchedules: (schedules: ScheduleEvent[]) => void
  addSchedule: (schedule: ScheduleEvent) => void
  updateSchedule: (id: string, data: Partial<ScheduleEvent>) => void
  deleteSchedule: (id: string) => void
  setTasks: (tasks: Task[]) => void
  addTask: (task: Task) => void
  updateTask: (id: string, data: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleTaskComplete: (id: string) => void
  setTargetGPA: (target: TargetGPA) => void
  setActiveTab: (tab: string) => void
  resetState: () => void
}

const initialState = {
  student: null,
  semesters: [],
  schedules: [],
  tasks: [],
  targetGPA: null,
  activeTab: 'dashboard',
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...initialState,

      setStudent: (student) => set({ student }),

      updateStudent: (data) =>
        set((state) => ({
          student: state.student ? { ...state.student, ...data } : null,
        })),

      setSemesters: (semesters) => set({ semesters }),

      addSemester: (semester) =>
        set((state) => ({
          semesters: [...state.semesters, semester],
        })),

      updateSemester: (id, data) =>
        set((state) => ({
          semesters: state.semesters.map((s) => (s.id === id ? { ...s, ...data } : s)),
        })),

      deleteSemester: (id) =>
        set((state) => ({
          semesters: state.semesters.filter((s) => s.id !== id),
        })),

      addCourse: (semesterId, course) =>
        set((state) => ({
          semesters: state.semesters.map((s) =>
            s.id === semesterId ? { ...s, courses: [...s.courses, course] } : s
          ),
        })),

      updateCourse: (semesterId, courseId, data) =>
        set((state) => ({
          semesters: state.semesters.map((s) =>
            s.id === semesterId
              ? {
                  ...s,
                  courses: s.courses.map((c) => (c.id === courseId ? { ...c, ...data } : c)),
                }
              : s
          ),
        })),

      deleteCourse: (semesterId, courseId) =>
        set((state) => ({
          semesters: state.semesters.map((s) =>
            s.id === semesterId
              ? { ...s, courses: s.courses.filter((c) => c.id !== courseId) }
              : s
          ),
        })),

      setSchedules: (schedules) => set({ schedules }),

      addSchedule: (schedule) =>
        set((state) => ({
          schedules: [...state.schedules, schedule],
        })),

      updateSchedule: (id, data) =>
        set((state) => ({
          schedules: state.schedules.map((s) => (s.id === id ? { ...s, ...data } : s)),
        })),

      deleteSchedule: (id) =>
        set((state) => ({
          schedules: state.schedules.filter((s) => s.id !== id),
        })),

      setTasks: (tasks) => set({ tasks }),

      addTask: (task) =>
        set((state) => ({
          tasks: [...state.tasks, task],
        })),

      updateTask: (id, data) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...data } : t)),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),

      toggleTaskComplete: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
        })),

      setTargetGPA: (target) => set({ targetGPA: target }),

      setActiveTab: (tab) => set({ activeTab: tab }),

      resetState: () => set(initialState),
    }),
    {
      name: 'scholartrack-lcu-storage',
    }
  )
)
