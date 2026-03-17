'use client'

import { motion } from 'framer-motion'
import { BookOpen, MapPin, User, MoreVertical, Edit, Trash2, Check } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { getGradeColors } from '@/lib/grade-utils'
import { cn } from '@/lib/utils'
import type { Course } from '@/types'

interface CourseCardProps {
  course: Course
  onEdit: (course: Course) => void
  onDelete: (id: string) => void
  onMarkComplete?: (course: Course) => void
}

export function CourseCard({ course, onEdit, onDelete, onMarkComplete }: CourseCardProps) {
  const gradeColors = getGradeColors(course.grade || 'F')

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      layout
    >
      <Card className={cn(
        'transition-all hover:shadow-md',
        course.status === 'completed' && 'border-green-200 dark:border-green-800'
      )}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="font-mono">
                  {course.courseCode}
                </Badge>
                {course.status === 'completed' && (
                  <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    <Check className="h-3 w-3 mr-1" />
                    Completed
                  </Badge>
                )}
                {course.status === 'ongoing' && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                    Ongoing
                  </Badge>
                )}
              </div>

              <h3 className="font-semibold text-sm truncate">{course.courseTitle}</h3>

              <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <BookOpen className="h-3 w-3" />
                  {course.creditUnit} Units
                </span>
                {course.lecturer && (
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {course.lecturer}
                  </span>
                )}
                {course.venue && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {course.venue}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {course.grade && (
                <div className={cn(
                  'flex items-center justify-center h-10 w-10 rounded-lg font-bold text-lg',
                  gradeColors.bg,
                  gradeColors.text
                )}>
                  {course.grade}
                </div>
              )}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit(course)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  {course.status !== 'completed' && onMarkComplete && (
                    <DropdownMenuItem onClick={() => onMarkComplete(course)}>
                      <Check className="h-4 w-4 mr-2" />
                      Mark Complete
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem
                    onClick={() => onDelete(course.id)}
                    className="text-red-600 focus:text-red-600"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {course.score !== null && course.score !== undefined && (
            <div className="mt-3 pt-3 border-t">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Score</span>
                <span className="font-medium">{course.score}/100</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className={cn(
                    'h-full rounded-full transition-all',
                    (course.score >= 70) ? 'bg-green-500' :
                    (course.score >= 50) ? 'bg-yellow-500' : 'bg-red-500'
                  )}
                  style={{ width: `${course.score}%` }}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
