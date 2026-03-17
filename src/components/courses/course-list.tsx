'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, Filter, BookOpen } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CourseCard } from './course-card'
import { CourseForm } from './course-form'
import { useCreateCourse, useUpdateCourse, useDeleteCourse } from '@/hooks/use-api'
import type { Course, Semester } from '@/types'

interface CourseListProps {
  courses: Course[]
  semesters: Semester[]
  studentId: string
  isLoading?: boolean
}

export function CourseList({ courses, semesters, studentId, isLoading }: CourseListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSemester, setSelectedSemester] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [formOpen, setFormOpen] = useState(false)
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)

  const createCourse = useCreateCourse()
  const updateCourse = useUpdateCourse()
  const deleteCourse = useDeleteCourse()

  // Filter courses
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.courseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.courseTitle.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSemester = selectedSemester === 'all' || course.semesterId === selectedSemester
    const matchesStatus = selectedStatus === 'all' || course.status === selectedStatus
    return matchesSearch && matchesSemester && matchesStatus
  })

  // Group courses by semester
  const groupedCourses = filteredCourses.reduce((acc, course) => {
    const semester = semesters.find((s) => s.id === course.semesterId)
    const semesterName = semester?.name || 'Unknown Semester'
    if (!acc[semesterName]) {
      acc[semesterName] = []
    }
    acc[semesterName].push(course)
    return acc
  }, {} as Record<string, Course[]>)

  const handleCreateCourse = async (data: Record<string, unknown>) => {
    await createCourse.mutateAsync(data as Parameters<typeof createCourse.mutateAsync>[0])
  }

  const handleUpdateCourse = async (data: Record<string, unknown>) => {
    if (!editingCourse) return
    await updateCourse.mutateAsync({
      id: editingCourse.id,
      ...data,
    } as Parameters<typeof updateCourse.mutateAsync>[0])
    setEditingCourse(null)
  }

  const handleDeleteCourse = async (id: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      await deleteCourse.mutateAsync(id)
    }
  }

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course)
    setFormOpen(true)
  }

  const handleMarkComplete = async (course: Course) => {
    await updateCourse.mutateAsync({
      id: course.id,
      status: 'completed',
    } as Parameters<typeof updateCourse.mutateAsync>[0])
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4">
              <div className="h-20 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select value={selectedSemester} onValueChange={setSelectedSemester}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="All Semesters" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Semesters</SelectItem>
              {semesters.map((semester) => (
                <SelectItem key={semester.id} value={semester.id}>
                  {semester.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-full sm:w-[150px]">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="ongoing">Ongoing</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="dropped">Dropped</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={() => { setEditingCourse(null); setFormOpen(true); }}>
          <Plus className="h-4 w-4 mr-2" />
          Add Course
        </Button>
      </div>

      {/* Stats */}
      <div className="flex gap-4">
        <Badge variant="secondary" className="text-sm py-1 px-3">
          {filteredCourses.length} courses
        </Badge>
        <Badge variant="secondary" className="text-sm py-1 px-3 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
          {filteredCourses.filter(c => c.status === 'ongoing').length} ongoing
        </Badge>
        <Badge variant="secondary" className="text-sm py-1 px-3 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
          {filteredCourses.filter(c => c.status === 'completed').length} completed
        </Badge>
      </div>

      {/* Course list */}
      {filteredCourses.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground text-center mb-4">
              {searchQuery || selectedSemester !== 'all' || selectedStatus !== 'all'
                ? 'No courses match your filters.'
                : 'No courses added yet. Start by adding your first course.'}
            </p>
            <Button onClick={() => setFormOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Course
            </Button>
          </CardContent>
        </Card>
      ) : (
        <ScrollArea className="max-h-[600px] pr-4">
          <AnimatePresence>
            {Object.entries(groupedCourses).map(([semesterName, semesterCourses]) => (
              <motion.div
                key={semesterName}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mb-6"
              >
                <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  {semesterName}
                  <Badge variant="outline" className="ml-auto">
                    {semesterCourses.length} courses
                  </Badge>
                </h3>
                <div className="grid gap-3">
                  {semesterCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      onEdit={handleEditCourse}
                      onDelete={handleDeleteCourse}
                      onMarkComplete={handleMarkComplete}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </ScrollArea>
      )}

      {/* Course Form Dialog */}
      <CourseForm
        open={formOpen}
        onOpenChange={(open) => { setFormOpen(open); if (!open) setEditingCourse(null); }}
        course={editingCourse}
        semesters={semesters}
        onSubmit={editingCourse ? handleUpdateCourse : handleCreateCourse}
        studentId={studentId}
      />
    </div>
  )
}
