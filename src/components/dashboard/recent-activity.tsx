'use client'

import { motion } from 'framer-motion'
import { Clock, BookOpen, CheckCircle2, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Course, Task, Schedule } from '@/types'
import { format } from 'date-fns'

interface RecentActivityProps {
  recentCourses?: Course[]
  upcomingTasks?: Task[]
  upcomingSchedules?: Schedule[]
}

export function RecentActivity({
  recentCourses,
  upcomingTasks,
  upcomingSchedules,
}: RecentActivityProps) {
  const activities = [
    ...(upcomingSchedules?.slice(0, 3).map((s) => ({
      id: s.id,
      type: 'schedule' as const,
      title: s.title,
      subtitle: s.venue || 'No venue',
      time: format(new Date(s.date), 'MMM d, h:mm a'),
      color: s.color,
    })) || []),
    ...(upcomingTasks?.filter(t => !t.completed).slice(0, 2).map((t) => ({
      id: t.id,
      type: 'task' as const,
      title: t.title,
      subtitle: t.category,
      time: t.dueDate ? format(new Date(t.dueDate), 'MMM d') : 'No due date',
      priority: t.priority,
    })) || []),
    ...(recentCourses?.filter(c => c.grade).slice(0, 2).map((c) => ({
      id: c.id,
      type: 'course' as const,
      title: c.courseCode,
      subtitle: c.courseTitle,
      time: `Grade: ${c.grade}`,
      gradePoint: c.gradePoint,
    })) || []),
  ].slice(0, 6)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-medium">
            <Clock className="h-4 w-4 text-muted-foreground" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            <div className="space-y-3">
              {activities.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No recent activity. Start by adding courses or tasks!
                </p>
              ) : (
                activities.map((activity, index) => (
                  <motion.div
                    key={`${activity.type}-${activity.id}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                    className="flex items-start gap-3 rounded-lg border p-3"
                  >
                    <div className="mt-0.5">
                      {activity.type === 'schedule' && (
                        <div
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: activity.color }}
                        />
                      )}
                      {activity.type === 'task' && (
                        <CheckCircle2 className="h-4 w-4 text-amber-500" />
                      )}
                      {activity.type === 'course' && (
                        <BookOpen className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{activity.title}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {activity.subtitle}
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {activity.time}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </motion.div>
  )
}
