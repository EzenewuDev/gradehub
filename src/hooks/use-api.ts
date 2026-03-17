'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Student, Semester, Course, Schedule, Task, TargetGPA, AnalyticsData, CGPAResult } from '@/types'

// Fetch helper
async function fetchApi<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options)
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`)
  }
  return response.json()
}

// Student hooks
export function useStudent() {
  return useQuery<Student>({
    queryKey: ['student'],
    queryFn: () => fetchApi<Student>('/api/student'),
  })
}

export function useUpdateStudent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Student> & { id: string }) =>
      fetchApi<Student>('/api/student', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['student'] })
    },
  })
}

// Semester hooks
export function useSemesters(studentId?: string) {
  const url = studentId ? `/api/semester?studentId=${studentId}` : '/api/semester'
  return useQuery<Semester[]>({
    queryKey: ['semesters', studentId],
    queryFn: () => fetchApi<Semester[]>(url),
  })
}

export function useCreateSemester() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Omit<Semester, 'id' | 'createdAt' | 'updatedAt' | 'courses'>) =>
      fetchApi<Semester>('/api/semester', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['semesters'] })
    },
  })
}

export function useUpdateSemester() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Semester> & { id: string; studentId: string }) =>
      fetchApi<Semester>('/api/semester', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['semesters'] })
    },
  })
}

export function useDeleteSemester() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) =>
      fetchApi<{ success: boolean }>(`/api/semester?id=${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['semesters'] })
    },
  })
}

// Course hooks
export function useCourses(semesterId?: string, studentId?: string) {
  const params = new URLSearchParams()
  if (semesterId) params.set('semesterId', semesterId)
  if (studentId) params.set('studentId', studentId)
  const url = `/api/courses${params.toString() ? `?${params.toString()}` : ''}`
  return useQuery<Course[]>({
    queryKey: ['courses', semesterId, studentId],
    queryFn: () => fetchApi<Course[]>(url),
  })
}

export function useCreateCourse() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Omit<Course, 'id' | 'createdAt' | 'updatedAt' | 'semester'>) =>
      fetchApi<Course>('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] })
      queryClient.invalidateQueries({ queryKey: ['cgpa'] })
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
    },
  })
}

export function useUpdateCourse() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Course> & { id: string }) =>
      fetchApi<Course>('/api/courses', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] })
      queryClient.invalidateQueries({ queryKey: ['cgpa'] })
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
    },
  })
}

export function useDeleteCourse() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) =>
      fetchApi<{ success: boolean }>(`/api/courses?id=${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] })
      queryClient.invalidateQueries({ queryKey: ['cgpa'] })
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
    },
  })
}

// CGPA hooks
export function useCGPA(studentId?: string) {
  const url = studentId ? `/api/cgpa?studentId=${studentId}` : '/api/cgpa'
  return useQuery<CGPAResult>({
    queryKey: ['cgpa', studentId],
    queryFn: () => fetchApi<CGPAResult>(url),
  })
}

// Schedule hooks
export function useSchedules(studentId?: string, type?: string, upcoming?: boolean) {
  const params = new URLSearchParams()
  if (studentId) params.set('studentId', studentId)
  if (type) params.set('type', type)
  if (upcoming) params.set('upcoming', 'true')
  const url = `/api/schedule${params.toString() ? `?${params.toString()}` : ''}`
  return useQuery<Schedule[]>({
    queryKey: ['schedules', studentId, type, upcoming],
    queryFn: () => fetchApi<Schedule[]>(url),
  })
}

export function useCreateSchedule() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Omit<Schedule, 'id' | 'createdAt' | 'updatedAt'>) =>
      fetchApi<Schedule>('/api/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedules'] })
    },
  })
}

export function useUpdateSchedule() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Schedule> & { id: string }) =>
      fetchApi<Schedule>('/api/schedule', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedules'] })
    },
  })
}

export function useDeleteSchedule() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) =>
      fetchApi<{ success: boolean }>(`/api/schedule?id=${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedules'] })
    },
  })
}

// Task hooks
export function useTasks(studentId?: string, category?: string, completed?: boolean) {
  const params = new URLSearchParams()
  if (studentId) params.set('studentId', studentId)
  if (category) params.set('category', category)
  if (completed !== undefined) params.set('completed', String(completed))
  const url = `/api/tasks${params.toString() ? `?${params.toString()}` : ''}`
  return useQuery<Task[]>({
    queryKey: ['tasks', studentId, category, completed],
    queryFn: () => fetchApi<Task[]>(url),
  })
}

export function useCreateTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) =>
      fetchApi<Task>('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
  })
}

export function useUpdateTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Task> & { id: string }) =>
      fetchApi<Task>('/api/tasks', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
  })
}

export function useDeleteTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) =>
      fetchApi<{ success: boolean }>(`/api/tasks?id=${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
  })
}

// Analytics hooks
export function useAnalytics(studentId?: string) {
  const url = studentId ? `/api/analytics?studentId=${studentId}` : '/api/analytics'
  return useQuery<AnalyticsData>({
    queryKey: ['analytics', studentId],
    queryFn: () => fetchApi<AnalyticsData>(url),
  })
}

// Initialize data
export function useInitializeData() {
  return useMutation({
    mutationFn: () => fetchApi<{ message: string }>('/api/init'),
  })
}
