'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { GRADING_SYSTEM } from '@/lib/grade-utils'
import { cn } from '@/lib/utils'

export function GradeTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-medium">
            Nigerian University Grading System
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Grade</TableHead>
                <TableHead>Score Range</TableHead>
                <TableHead>Grade Point</TableHead>
                <TableHead>Remark</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {GRADING_SYSTEM.map((grade, index) => (
                <motion.tr
                  key={grade.grade}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                  className="border-b"
                >
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        'text-lg font-bold px-3 py-1',
                        grade.grade === 'A' && 'border-green-500 text-green-600 bg-green-50 dark:bg-green-900/20',
                        grade.grade === 'B' && 'border-blue-500 text-blue-600 bg-blue-50 dark:bg-blue-900/20',
                        grade.grade === 'C' && 'border-yellow-500 text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20',
                        grade.grade === 'D' && 'border-orange-500 text-orange-600 bg-orange-50 dark:bg-orange-900/20',
                        grade.grade === 'E' && 'border-amber-500 text-amber-600 bg-amber-50 dark:bg-amber-900/20',
                        grade.grade === 'F' && 'border-red-500 text-red-600 bg-red-50 dark:bg-red-900/20'
                      )}
                    >
                      {grade.grade}
                    </Badge>
                  </TableCell>
                  <TableCell>{grade.minScore}% - {grade.maxScore}%</TableCell>
                  <TableCell className="font-medium">{grade.gradePoint.toFixed(1)}</TableCell>
                  <TableCell>
                    <span className={cn(
                      'text-sm',
                      grade.grade === 'A' && 'text-green-600',
                      grade.grade === 'B' && 'text-blue-600',
                      grade.grade === 'C' && 'text-yellow-600',
                      grade.grade === 'D' && 'text-orange-600',
                      grade.grade === 'E' && 'text-amber-600',
                      grade.grade === 'F' && 'text-red-600'
                    )}>
                      {grade.remark}
                    </span>
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </motion.div>
  )
}
