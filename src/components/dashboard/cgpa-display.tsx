'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Award, Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { getCGPAClassification, getCGPAProgress } from '@/lib/cgpa-calculator'
import { cn } from '@/lib/utils'

interface CGPADisplayProps {
  cgpa: number
  totalCreditUnits: number
  studentLevel?: number
}

export function CGPADisplay({ cgpa, totalCreditUnits, studentLevel }: CGPADisplayProps) {
  const classification = getCGPAClassification(cgpa)
  const progress = getCGPAProgress(cgpa)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="relative overflow-hidden bg-gradient-to-br from-[#003366] to-[#004d99] text-white border-0 shadow-xl">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10" />
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-white/90">
            <Award className="h-5 w-5 text-[#DAA520]" />
            Current CGPA
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <motion.p
                className="text-5xl font-bold tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {cgpa.toFixed(2)}
              </motion.p>
              <p className="mt-1 text-sm text-white/70">out of 5.00</p>
            </div>
            <div className="text-right">
              <span
                className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium"
                style={{ backgroundColor: `${classification.color}30`, color: '#DAA520' }}
              >
                {classification.class}
              </span>
              {studentLevel && (
                <p className="mt-1 text-xs text-white/60">{studentLevel} Level</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/70">Progress to 5.0</span>
              <span className="font-medium">{progress.toFixed(1)}%</span>
            </div>
            <Progress
              value={progress}
              className="h-2 bg-white/20"
            />
          </div>

          <div className="flex items-center justify-between rounded-lg bg-white/10 p-3">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[#DAA520]" />
              <span className="text-sm">Total Credit Units</span>
            </div>
            <span className="font-semibold">{totalCreditUnits}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
