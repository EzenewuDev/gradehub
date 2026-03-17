'use client'

import { motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Semester } from '@/types'

interface SemesterSelectorProps {
  semesters: Semester[]
  selectedSemesterId: string | null
  onSelectSemester: (semesterId: string) => void
}

export function SemesterSelector({
  semesters,
  selectedSemesterId,
  onSelectSemester,
}: SemesterSelectorProps) {
  const selectedSemester = semesters.find((s) => s.id === selectedSemesterId)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium">Select Semester</CardTitle>
        </CardHeader>
        <CardContent>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between">
                <span>{selectedSemester?.name || 'Select a semester'}</span>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full min-w-[200px]" align="start">
              {semesters.map((semester) => (
                <DropdownMenuItem
                  key={semester.id}
                  onClick={() => onSelectSemester(semester.id)}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span>{semester.name}</span>
                    {semester.isCurrent && (
                      <Badge variant="secondary" className="text-xs">
                        Current
                      </Badge>
                    )}
                  </div>
                  {selectedSemesterId === semester.id && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </CardContent>
      </Card>
    </motion.div>
  )
}
