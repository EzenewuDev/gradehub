'use client'

import { Plus, BookOpen, Calendar, Target, FileText } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface QuickAction {
  id: string
  label: string
  icon: typeof Plus
  color: string
  onClick: () => void
}

interface QuickActionsProps {
  onAddCourse: () => void
  onAddSchedule: () => void
  onAddTask: () => void
  onViewAnalytics: () => void
}

export function QuickActions({
  onAddCourse,
  onAddSchedule,
  onAddTask,
  onViewAnalytics,
}: QuickActionsProps) {
  const actions: QuickAction[] = [
    { id: 'course', label: 'Add Course', icon: BookOpen, color: 'bg-blue-500 hover:bg-blue-600', onClick: onAddCourse },
    { id: 'schedule', label: 'Add Schedule', icon: Calendar, color: 'bg-green-500 hover:bg-green-600', onClick: onAddSchedule },
    { id: 'task', label: 'Add Task', icon: Plus, color: 'bg-amber-500 hover:bg-amber-600', onClick: onAddTask },
    { id: 'analytics', label: 'View Analytics', icon: FileText, color: 'bg-purple-500 hover:bg-purple-600', onClick: onViewAnalytics },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            {actions.map((action, index) => {
              const Icon = action.icon
              return (
                <motion.div
                  key={action.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start gap-2 h-auto py-3 text-white border-0',
                      action.color
                    )}
                    onClick={action.onClick}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm">{action.label}</span>
                  </Button>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
