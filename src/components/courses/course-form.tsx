'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Course, Semester } from '@/types'

const courseSchema = z.object({
  courseCode: z.string().min(1, 'Course code is required'),
  courseTitle: z.string().min(1, 'Course title is required'),
  creditUnit: z.coerce.number().min(1).max(10),
  score: z.coerce.number().min(0).max(100).nullable().optional(),
  grade: z.string().nullable().optional(),
  lecturer: z.string().optional(),
  venue: z.string().optional(),
  status: z.enum(['ongoing', 'completed', 'dropped']),
  semesterId: z.string().min(1, 'Semester is required'),
})

type CourseFormData = z.infer<typeof courseSchema>

interface CourseFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  course?: Course | null
  semesters: Semester[]
  onSubmit: (data: CourseFormData) => Promise<void>
  studentId: string
}

export function CourseForm({
  open,
  onOpenChange,
  course,
  semesters,
  onSubmit,
  studentId,
}: CourseFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CourseFormData>({
    resolver: zodResolver(courseSchema) as any,
    defaultValues: {
      courseCode: '',
      courseTitle: '',
      creditUnit: 3,
      score: null,
      grade: null,
      lecturer: '',
      venue: '',
      status: 'ongoing',
      semesterId: semesters.find(s => s.isCurrent)?.id || '',
    },
  })

  const selectedSemesterId = watch('semesterId')
  const selectedScore = watch('score')

  // Auto-calculate grade from score
  useEffect(() => {
    if (selectedScore !== null && selectedScore !== undefined) {
      const score = Number(selectedScore)
      let grade = 'F'
      if (score >= 70) grade = 'A'
      else if (score >= 60) grade = 'B'
      else if (score >= 50) grade = 'C'
      else if (score >= 45) grade = 'D'
      else if (score >= 40) grade = 'E'
      setValue('grade', grade)
    }
  }, [selectedScore, setValue])

  // Reset form when course changes
  useEffect(() => {
    if (course) {
      reset({
        courseCode: course.courseCode,
        courseTitle: course.courseTitle,
        creditUnit: course.creditUnit,
        score: course.score,
        grade: course.grade,
        lecturer: course.lecturer || '',
        venue: course.venue || '',
        status: course.status as 'ongoing' | 'completed' | 'dropped',
        semesterId: course.semesterId,
      })
    } else {
      reset({
        courseCode: '',
        courseTitle: '',
        creditUnit: 3,
        score: null,
        grade: null,
        lecturer: '',
        venue: '',
        status: 'ongoing',
        semesterId: semesters.find(s => s.isCurrent)?.id || '',
      })
    }
  }, [course, reset, semesters])

  const handleFormSubmit = async (data: CourseFormData) => {
    setIsSubmitting(true)
    try {
      await onSubmit({
        ...data,
        studentId,
      } as CourseFormData & { studentId: string })
      onOpenChange(false)
      reset()
    } catch (error) {
      console.error('Failed to save course:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {course ? 'Edit Course' : 'Add New Course'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit as any)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="courseCode">Course Code</Label>
              <Input
                id="courseCode"
                placeholder="e.g., CSC 301"
                {...register('courseCode')}
                className="uppercase"
              />
              {errors.courseCode && (
                <p className="text-xs text-red-500">{errors.courseCode.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="creditUnit">Credit Units</Label>
              <Input
                id="creditUnit"
                type="number"
                min={1}
                max={10}
                {...register('creditUnit')}
              />
              {errors.creditUnit && (
                <p className="text-xs text-red-500">{errors.creditUnit.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="courseTitle">Course Title</Label>
            <Input
              id="courseTitle"
              placeholder="e.g., Software Engineering"
              {...register('courseTitle')}
            />
            {errors.courseTitle && (
              <p className="text-xs text-red-500">{errors.courseTitle.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="semesterId">Semester</Label>
            <Select
              value={selectedSemesterId}
              onValueChange={(value) => setValue('semesterId', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select semester" />
              </SelectTrigger>
              <SelectContent>
                {semesters.map((semester) => (
                  <SelectItem key={semester.id} value={semester.id}>
                    {semester.name}
                    {semester.isCurrent && ' (Current)'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="score">Score (Optional)</Label>
              <Input
                id="score"
                type="number"
                min={0}
                max={100}
                placeholder="0-100"
                {...register('score')}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="grade">Grade</Label>
              <Input
                id="grade"
                placeholder="Auto from score"
                {...register('grade')}
                disabled
                className="bg-muted"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="lecturer">Lecturer (Optional)</Label>
              <Input
                id="lecturer"
                placeholder="e.g., Dr. Adebayo"
                {...register('lecturer')}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="venue">Venue (Optional)</Label>
              <Input
                id="venue"
                placeholder="e.g., LT 1"
                {...register('venue')}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              defaultValue={course?.status || 'ongoing'}
              onValueChange={(value) => setValue('status', value as 'ongoing' | 'completed' | 'dropped')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="dropped">Dropped</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {course ? 'Update Course' : 'Add Course'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
