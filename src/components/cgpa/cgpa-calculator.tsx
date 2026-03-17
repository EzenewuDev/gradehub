'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { getCGPAClassification, formatCGPA } from '@/lib/cgpa-calculator'
import { getGradeColors } from '@/lib/grade-utils'
import { cn } from '@/lib/utils'
import type { SemesterResult, CGPAResult } from '@/types'

interface CGPACalculatorProps {
  cgpaResult: CGPAResult | null
  isLoading?: boolean
}

export function CGPACalculator({ cgpaResult, isLoading }: CGPACalculatorProps) {
  if (isLoading) {
    return (
      <div className="space-y-6">
        {[1, 2].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-6 bg-muted rounded w-1/3" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[1, 2, 3].map((j) => (
                  <div key={j} className="h-12 bg-muted rounded" />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!cgpaResult || cgpaResult.semesters.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Calculator className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground text-center">
            No CGPA data available yet.
            <br />
            Start by adding courses to your semesters.
          </p>
        </CardContent>
      </Card>
    )
  }

  const classification = getCGPAClassification(cgpaResult.cgpa)

  return (
    <div className="space-y-6">
      {/* Overall CGPA Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="bg-gradient-to-br from-[#003366] to-[#004d99] text-white border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-sm text-white/70 mb-1">Cumulative GPA</p>
                <p className="text-5xl font-bold">{formatCGPA(cgpaResult.cgpa)}</p>
                <Badge
                  className="mt-3 text-white"
                  style={{ backgroundColor: `${classification.color}40` }}
                >
                  {classification.class}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 md:gap-8">
                <div className="text-center">
                  <p className="text-2xl font-semibold">{cgpaResult.totalCreditUnits}</p>
                  <p className="text-xs text-white/70">Total Credit Units</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-semibold">{cgpaResult.semesters.length}</p>
                  <p className="text-xs text-white/70">Semesters</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-white/70">Progress to 5.0</span>
                <span>{((cgpaResult.cgpa / 5) * 100).toFixed(1)}%</span>
              </div>
              <Progress value={(cgpaResult.cgpa / 5) * 100} className="h-2 bg-white/20" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Semester-wise Breakdown */}
      <div className="grid gap-4">
        {cgpaResult.semesters.map((semester, index) => (
          <SemesterCard key={semester.semesterId} semester={semester} index={index} />
        ))}
      </div>
    </div>
  )
}

function SemesterCard({ semester, index }: { semester: SemesterResult; index: number }) {
  const previousGPA = index > 0 ? semester.gpa : null
  const gpaDiff = previousGPA ? semester.gpa - previousGPA : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 * index }}
    >
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">{semester.semesterName}</CardTitle>
              <CardDescription>
                {semester.courses.length} courses • {semester.totalCreditUnits} credit units
              </CardDescription>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{formatCGPA(semester.gpa)}</p>
              <p className="text-xs text-muted-foreground">Semester GPA</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead className="text-center">Units</TableHead>
                <TableHead className="text-center">Score</TableHead>
                <TableHead className="text-center">Grade</TableHead>
                <TableHead className="text-center">Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {semester.courses.map((course) => {
                const gradeColors = getGradeColors(course.grade || 'F')
                return (
                  <TableRow key={course.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{course.courseCode}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                          {course.courseTitle}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{course.creditUnit}</TableCell>
                    <TableCell className="text-center">{course.score ?? '-'}</TableCell>
                    <TableCell className="text-center">
                      {course.grade ? (
                        <Badge
                          variant="outline"
                          className={cn(
                            'font-bold px-2.5 py-0.5',
                            gradeColors.bg,
                            gradeColors.text,
                            gradeColors.border
                          )}
                        >
                          {course.grade}
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center font-medium">
                      {course.gradePoint?.toFixed(1) ?? '-'}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </motion.div>
  )
}
