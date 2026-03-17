import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Student, Semester, Course, Schedule, Task, TargetGPA, AnalyticsData, CGPAResult } from '@/types'

interface ScholarTrackState {
  // UI State
  activeTab: string
  sidebarOpen: boolean
  initialized: boolean

  // Data
  student: Student | null
  semesters: Semester[]
  courses: Course[]
  schedules: Schedule[]
  tasks: Task[]
  targetGPA: TargetGPA | null
  analytics: AnalyticsData | null
  cgpaResult: CGPAResult | null

  // Loading states
  isLoading: boolean

  // Actions
  setActiveTab: (tab: string) => void
  setSidebarOpen: (open: boolean) => void
  setInitialized: (initialized: boolean) => void
  setStudent: (student: Student | null) => void
  setSemesters: (semesters: Semester[]) => void
  setCourses: (courses: Course[]) => void
  setSchedules: (schedules: Schedule[]) => void
  setTasks: (tasks: Task[]) => void
  setTargetGPA: (targetGPA: TargetGPA | null) => void
  setAnalytics: (analytics: AnalyticsData | null) => void
  setCGPAResult: (result: CGPAResult | null) => void
  setIsLoading: (loading: boolean) => void

  // Optimistic updates
  addCourse: (course: Course) => void
  updateCourse: (id: string, data: Partial<Course>) => void
  removeCourse: (id: string) => void

  addSemester: (semester: Semester) => void
  updateSemester: (id: string, data: Partial<Semester>) => void
  removeSemester: (id: string) => void

  addSchedule: (schedule: Schedule) => void
  updateSchedule: (id: string, data: Partial<Schedule>) => void
  removeSchedule: (id: string) => void

  addTask: (task: Task) => void
  updateTask: (id: string, data: Partial<Task>) => void
  removeTask: (id: string) => void

  // Reset
  reset: () => void
}

const initialState = {
  activeTab: 'dashboard',
  sidebarOpen: true,
  initialized: false,
  student: null,
  semesters: [],
  courses: [],
  schedules: [],
  tasks: [],
  targetGPA: null,
  analytics: null,
  cgpaResult: null,
  isLoading: true,
}

export const useScholarTrackStore = create<ScholarTrackState>()(
  persist(
    (set) => ({
      ...initialState,

      setActiveTab: (tab) => set({ activeTab: tab }),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setInitialized: (initialized) => set({ initialized }),
      setStudent: (student) => set({ student }),
      setSemesters: (semesters) => set({ semesters }),
      setCourses: (courses) => set({ courses }),
      setSchedules: (schedules) => set({ schedules }),
      setTasks: (tasks) => set({ tasks }),
      setTargetGPA: (targetGPA) => set({ targetGPA }),
      setAnalytics: (analytics) => set({ analytics }),
      setCGPAResult: (result) => set({ cgpaResult: result }),
      setIsLoading: (loading) => set({ isLoading: loading }),

      // Course actions
      addCourse: (course) => set((state) => ({ courses: [...state.courses, course] })),
      updateCourse: (id, data) => set((state) => ({
        courses: state.courses.map((c) => (c.id === id ? { ...c, ...data } : c)),
      })),
      removeCourse: (id) => set((state) => ({
        courses: state.courses.filter((c) => c.id !== id),
      })),

      // Semester actions
      addSemester: (semester) => set((state) => ({ semesters: [...state.semesters, semester] })),
      updateSemester: (id, data) => set((state) => ({
        semesters: state.semesters.map((s) => (s.id === id ? { ...s, ...data } : s)),
      })),
      removeSemester: (id) => set((state) => ({
        semesters: state.semesters.filter((s) => s.id !== id),
      })),

      // Schedule actions
      addSchedule: (schedule) => set((state) => ({ schedules: [...state.schedules, schedule] })),
      updateSchedule: (id, data) => set((state) => ({
        schedules: state.schedules.map((s) => (s.id === id ? { ...s, ...data } : s)),
      })),
      removeSchedule: (id) => set((state) => ({
        schedules: state.schedules.filter((s) => s.id !== id),
      })),

      // Task actions
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
      updateTask: (id, data) => set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...data } : t)),
      })),
      removeTask: (id) => set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
      })),

      reset: () => set(initialState),
    }),
    {
      name: 'scholar-track-storage',
      partialize: (state) => ({
        activeTab: state.activeTab,
        sidebarOpen: state.sidebarOpen,
      }),
    }
  )
)
