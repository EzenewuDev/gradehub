'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import {
  LayoutDashboard,
  Calculator,
  BookOpen,
  Calendar,
  BarChart3,
  User,
  Settings,
  Target,
  X,
  GraduationCap,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useScholarTrackStore } from '@/store/scholar-track-store'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'cgpa', label: 'CGPA Calculator', icon: Calculator },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'targets', label: 'Targets', icon: Target },
  { id: 'profile', label: 'Profile', icon: User },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { activeTab, setActiveTab } = useScholarTrackStore()

  const handleNavClick = (tab: string) => {
    setActiveTab(tab)
    onClose()
  }

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : '-100%',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={cn(
          'fixed left-0 top-0 z-50 h-full w-72 bg-background border-r shadow-lg',
          'md:relative md:translate-x-0 md:shadow-none'
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b px-4">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10">
                <Image src="/lcu-logo.png" alt="LCU" fill sizes="40px" className="object-contain" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-[#003366] dark:text-[#DAA520]">
                  LCU GradeHub
                </h1>
                <p className="text-xs text-muted-foreground">Lead City University</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 py-4">
            <nav className="space-y-1 px-3">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                      'hover:bg-muted',
                      isActive
                        ? 'bg-[#003366]/10 text-[#003366] dark:bg-[#DAA520]/10 dark:text-[#DAA520]'
                        : 'text-muted-foreground'
                    )}
                  >
                    <Icon className={cn('h-5 w-5', isActive && 'text-[#003366] dark:text-[#DAA520]')} />
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute left-0 h-8 w-1 rounded-r-full bg-[#003366] dark:bg-[#DAA520]"
                      />
                    )}
                  </button>
                )
              })}
            </nav>
          </ScrollArea>

          {/* Footer */}
          <div className="border-t p-4">
            <button
              onClick={() => handleNavClick('settings')}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                'text-muted-foreground hover:bg-muted'
              )}
            >
              <Settings className="h-5 w-5" />
              Settings
            </button>
            <p className="mt-4 text-xs text-muted-foreground text-center">
              © 2026 LCU GradeHub
            </p>
          </div>
        </div>
      </motion.aside>
    </>
  )
}
