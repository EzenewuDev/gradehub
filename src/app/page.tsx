'use client'

import { useState, useEffect, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  GraduationCap,
  BookOpen,
  Calendar,
  Target,
  TrendingUp,
  User,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  Award,
  BarChart3,
  Settings,
  ChevronRight,
  Sparkles,
  Bell,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  Calculator,
  FileText,
  Users,
  Building,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  calculateGPA,
  calculateCGPA,
  getCGPAClassification,
  getGradeColor,
  getGPABarColor,
  GRADING_SYSTEM,
  GRADE_OPTIONS,
  scoreToGrade,
  scoreToGradePoint,
  gradeToGradePoint,
  calculateRequiredGPA,
} from '@/lib/grade-utils'
import { useAppStore, type Course, type Semester, type ScheduleEvent, type Task, type Student } from '@/lib/store'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from 'recharts'

// Sample data for demonstration
const sampleStudent: Student = {
  id: 'std_001',
  studentId: 'LCU/2021/12345',
  firstName: 'Adewale',
  lastName: 'Johnson',
  middleName: 'Olumide',
  email: 'adewale.johnson@lcu.edu.ng',
  phone: '+234 801 234 5678',
  department: 'Computer Science',
  faculty: 'Faculty of Natural Sciences',
  level: 400,
  admissionYear: 2021,
  profileImage: null,
}

const sampleSemesters: Semester[] = [
  {
    id: 'sem_001',
    name: 'First Semester 2023/2024',
    session: '2023/2024',
    semester: 1,
    level: 400,
    isCurrent: true,
    courses: [
      { id: 'c1', courseCode: 'CSC 401', courseTitle: 'Software Engineering', creditUnit: 3, grade: 'A', score: 85, gradePoint: 5.0, status: 'completed', lecturer: 'Dr. Adebayo', venue: 'Lecture Hall A', semesterId: 'sem_001' },
      { id: 'c2', courseCode: 'CSC 403', courseTitle: 'Database Systems', creditUnit: 3, grade: 'B', score: 68, gradePoint: 4.0, status: 'completed', lecturer: 'Prof. Okafor', venue: 'Lab 2', semesterId: 'sem_001' },
      { id: 'c3', courseCode: 'CSC 405', courseTitle: 'Computer Networks', creditUnit: 3, grade: 'A', score: 72, gradePoint: 5.0, status: 'completed', lecturer: 'Dr. Ibrahim', venue: 'Lecture Hall B', semesterId: 'sem_001' },
      { id: 'c4', courseCode: 'CSC 407', courseTitle: 'Artificial Intelligence', creditUnit: 3, grade: 'B', score: 65, gradePoint: 4.0, status: 'completed', lecturer: 'Dr. Eze', venue: 'Lab 1', semesterId: 'sem_001' },
      { id: 'c5', courseCode: 'MTH 401', courseTitle: 'Numerical Analysis', creditUnit: 2, grade: 'C', score: 55, gradePoint: 3.0, status: 'completed', lecturer: 'Prof. Yusuf', venue: 'Lecture Hall C', semesterId: 'sem_001' },
      { id: 'c6', courseCode: 'CSC 409', courseTitle: 'Project I', creditUnit: 4, grade: 'A', score: 78, gradePoint: 5.0, status: 'completed', lecturer: 'Dr. Adebayo', venue: 'Project Lab', semesterId: 'sem_001' },
    ],
  },
  {
    id: 'sem_002',
    name: 'Second Semester 2022/2023',
    session: '2022/2023',
    semester: 2,
    level: 300,
    isCurrent: false,
    courses: [
      { id: 'c7', courseCode: 'CSC 302', courseTitle: 'Operating Systems', creditUnit: 3, grade: 'A', score: 75, gradePoint: 5.0, status: 'completed', lecturer: 'Dr. Musa', venue: 'Lecture Hall A', semesterId: 'sem_002' },
      { id: 'c8', courseCode: 'CSC 304', courseTitle: 'Web Development', creditUnit: 3, grade: 'A', score: 82, gradePoint: 5.0, status: 'completed', lecturer: 'Dr. Adebayo', venue: 'Lab 2', semesterId: 'sem_002' },
      { id: 'c9', courseCode: 'CSC 306', courseTitle: 'Data Structures', creditUnit: 3, grade: 'B', score: 62, gradePoint: 4.0, status: 'completed', lecturer: 'Prof. Okafor', venue: 'Lecture Hall B', semesterId: 'sem_002' },
      { id: 'c10', courseCode: 'CSC 308', courseTitle: 'Computer Graphics', creditUnit: 2, grade: 'B', score: 67, gradePoint: 4.0, status: 'completed', lecturer: 'Dr. Ibrahim', venue: 'Lab 1', semesterId: 'sem_002' },
      { id: 'c11', courseCode: 'MTH 302', courseTitle: 'Statistics', creditUnit: 2, grade: 'C', score: 58, gradePoint: 3.0, status: 'completed', lecturer: 'Prof. Yusuf', venue: 'Lecture Hall C', semesterId: 'sem_002' },
    ],
  },
  {
    id: 'sem_003',
    name: 'First Semester 2022/2023',
    session: '2022/2023',
    semester: 1,
    level: 300,
    isCurrent: false,
    courses: [
      { id: 'c12', courseCode: 'CSC 301', courseTitle: 'Systems Analysis', creditUnit: 3, grade: 'A', score: 78, gradePoint: 5.0, status: 'completed', lecturer: 'Dr. Musa', venue: 'Lecture Hall A', semesterId: 'sem_003' },
      { id: 'c13', courseCode: 'CSC 303', courseTitle: 'Programming II', creditUnit: 3, grade: 'B', score: 64, gradePoint: 4.0, status: 'completed', lecturer: 'Dr. Adebayo', venue: 'Lab 2', semesterId: 'sem_003' },
      { id: 'c14', courseCode: 'CSC 305', courseTitle: 'Algorithms', creditUnit: 3, grade: 'A', score: 71, gradePoint: 5.0, status: 'completed', lecturer: 'Prof. Okafor', venue: 'Lecture Hall B', semesterId: 'sem_003' },
      { id: 'c15', courseCode: 'MTH 301', courseTitle: 'Discrete Math', creditUnit: 2, grade: 'B', score: 63, gradePoint: 4.0, status: 'completed', lecturer: 'Prof. Yusuf', venue: 'Lecture Hall C', semesterId: 'sem_003' },
    ],
  },
]

const sampleSchedules: ScheduleEvent[] = [
  { id: 's1', title: 'Software Engineering Lecture', description: 'Weekly lecture on SDLC', type: 'lecture', date: new Date(Date.now() + 86400000).toISOString(), endTime: new Date(Date.now() + 86400000 + 7200000).toISOString(), venue: 'Lecture Hall A', color: '#3B82F6', isRecurring: true, reminder: true },
  { id: 's2', title: 'CSC 401 Mid-Semester Exam', description: 'Covers chapters 1-5', type: 'exam', date: new Date(Date.now() + 5 * 86400000).toISOString(), endTime: null, venue: 'Examination Hall', color: '#EF4444', isRecurring: false, reminder: true },
  { id: 's3', title: 'Project Submission Deadline', description: 'Submit final project report', type: 'assignment', date: new Date(Date.now() + 10 * 86400000).toISOString(), endTime: null, venue: null, color: '#F59E0B', isRecurring: false, reminder: true },
  { id: 's4', title: 'Study Group Meeting', description: 'Revision for upcoming exams', type: 'study', date: new Date(Date.now() + 2 * 86400000).toISOString(), endTime: new Date(Date.now() + 2 * 86400000 + 5400000).toISOString(), venue: 'Library', color: '#10B981', isRecurring: false, reminder: true },
]

const sampleTasks: Task[] = [
  { id: 't1', title: 'Complete Assignment 3', description: 'Database normalization exercises', category: 'assignment', priority: 'high', dueDate: new Date(Date.now() + 3 * 86400000).toISOString(), completed: false },
  { id: 't2', title: 'Read Chapter 7', description: 'AI textbook chapter on Neural Networks', category: 'reading', priority: 'medium', dueDate: new Date(Date.now() + 5 * 86400000).toISOString(), completed: false },
  { id: 't3', title: 'Project Documentation', description: 'Write technical documentation for project', category: 'project', priority: 'high', dueDate: new Date(Date.now() + 7 * 86400000).toISOString(), completed: false },
  { id: 't4', title: 'Review Past Questions', description: 'Go through 2022 exam questions', category: 'study', priority: 'low', dueDate: null, completed: true },
]

// Color palette for charts
const CHART_COLORS = ['#003366', '#DAA520', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899']

export default function LCUGradeHubApp() {
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('dashboard')
  const isInitialized = useRef(false)

  const {
    student,
    semesters,
    schedules,
    tasks,
    targetGPA,
    setStudent,
    setSemesters,
    setSchedules,
    setTasks,
    setTargetGPA,
    addCourse,
    updateCourse,
    deleteCourse,
    addSemester,
    addSchedule,
    deleteSchedule,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
  } = useAppStore()

  // Initialize with sample data
  useEffect(() => {
    if (!isInitialized.current) {
      isInitialized.current = true
      if (!student) setStudent(sampleStudent)
      if (semesters.length === 0) setSemesters(sampleSemesters)
      if (schedules.length === 0) setSchedules(sampleSchedules)
      if (tasks.length === 0) setTasks(sampleTasks)
      if (!targetGPA) setTargetGPA({ targetCGPA: 4.5, currentCGPA: 0, remainingUnits: 45 })
    }
  }, [])

  // Dark mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  // Calculate CGPA
  const cgpaData = useMemo(() => {
    const semestersWithCourses = semesters.filter((s) => s.courses.length > 0)
    const result = calculateCGPA(
      semestersWithCourses.map((s) => ({
        courses: s.courses.map((c) => ({ creditUnit: c.creditUnit, gradePoint: c.gradePoint })),
      }))
    )
    return result
  }, [semesters])

  // Get current semester
  const currentSemester = useMemo(() => semesters.find((s) => s.isCurrent) || semesters[0], [semesters])

  // GPA trend data for chart
  const gpaTrendData = useMemo(() => {
    return semesters.map((semester) => {
      const gpa = calculateGPA(
        semester.courses.map((c) => ({ creditUnit: c.creditUnit, gradePoint: c.gradePoint }))
      )
      return {
        name: semester.name.split(' ').slice(0, 2).join(' '),
        GPA: gpa.gpa,
        Units: gpa.totalUnits,
      }
    }).reverse()
  }, [semesters])

  // Grade distribution data
  const gradeDistribution = useMemo(() => {
    const distribution: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 }
    semesters.forEach((s) => {
      s.courses.forEach((c) => {
        if (c.grade) distribution[c.grade]++
      })
    })
    return Object.entries(distribution)
      .filter(([, count]) => count > 0)
      .map(([grade, count]) => ({ name: grade, value: count }))
  }, [semesters])

  // Upcoming events
  const upcomingEvents = useMemo(() => {
    return schedules
      .filter((s) => new Date(s.date) >= new Date())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 5)
  }, [schedules])

  // Pending tasks
  const pendingTasks = useMemo(() => {
    return tasks.filter((t) => !t.completed).sort((a, b) => {
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    })
  }, [tasks])

  const classification = getCGPAClassification(cgpaData.cgpa)

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950`}>
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/50 bg-white/80 backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-900/80">
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#003366] to-[#DAA520] p-2 shadow-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold gradient-text">LCU GradeHub</h1>
                <p className="text-xs text-muted-foreground">Lead City University</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="w-64 pl-9 bg-slate-100 dark:bg-slate-800 border-0"
              />
            </div>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center">
                3
              </span>
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#003366] to-[#DAA520] flex items-center justify-center text-white font-semibold text-sm">
              {student?.firstName?.[0]}{student?.lastName?.[0]}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className={`sticky top-16 h-[calc(100vh-4rem)] border-r border-slate-200/50 bg-white/80 backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-900/80 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-0 md:w-16'} overflow-hidden`}>
          <nav className="p-4 space-y-2">
            {[
              { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
              { id: 'cgpa', icon: Calculator, label: 'CGPA Tracker' },
              { id: 'courses', icon: BookOpen, label: 'Courses' },
              { id: 'schedule', icon: Calendar, label: 'Schedule' },
              { id: 'analytics', icon: TrendingUp, label: 'Analytics' },
              { id: 'tasks', icon: CheckCircle2, label: 'Tasks' },
              { id: 'target', icon: Target, label: 'Target GPA' },
              { id: 'profile', icon: User, label: 'Profile' },
            ].map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? 'secondary' : 'ghost'}
                className={`w-full justify-start gap-3 ${activeTab === item.id ? 'bg-gradient-to-r from-[#003366]/10 to-[#DAA520]/10 text-[#003366] dark:text-[#DAA520]' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon className="h-5 w-5" />
                <span className={`${sidebarOpen ? '' : 'hidden md:hidden'}`}>{item.label}</span>
              </Button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <AnimatePresence mode="wait">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Welcome Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold">
                      Welcome back, {student?.firstName}! 👋
                    </h2>
                    <p className="text-muted-foreground">
                      Here&apos;s your academic progress overview
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-sm py-1 px-3">
                      <Clock className="h-3 w-3 mr-1" />
                      {currentSemester?.name}
                    </Badge>
                    <Badge className="bg-gradient-to-r from-[#003366] to-[#DAA520] text-white">
                      {student?.level} Level
                    </Badge>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="card-hover bg-gradient-to-br from-[#003366] to-[#003366]/90 text-white">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-white/80">Current CGPA</p>
                          <p className="text-3xl font-bold mt-1">{cgpaData.cgpa.toFixed(2)}</p>
                          <p className="text-xs text-white/60 mt-1">{classification.class}</p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
                          <GraduationCap className="h-6 w-6" />
                        </div>
                      </div>
                      <Progress value={(cgpaData.cgpa / 5) * 100} className="mt-4 h-2 bg-white/20" />
                    </CardContent>
                  </Card>

                  <Card className="card-hover">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Credit Units</p>
                          <p className="text-3xl font-bold mt-1">{cgpaData.totalUnits}</p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                          <BookOpen className="h-6 w-6 text-blue-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="card-hover">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Courses Completed</p>
                          <p className="text-3xl font-bold mt-1">
                            {semesters.reduce((acc, s) => acc + s.courses.length, 0)}
                          </p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                          <CheckCircle2 className="h-6 w-6 text-green-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="card-hover">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Semesters</p>
                          <p className="text-3xl font-bold mt-1">{semesters.length}</p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                          <Calendar className="h-6 w-6 text-amber-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* CGPA Trend Chart */}
                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        CGPA Trend
                      </CardTitle>
                      <CardDescription>Your academic performance over semesters</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={gpaTrendData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                            <YAxis domain={[0, 5]} tick={{ fontSize: 12 }} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                border: 'none',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                              }}
                            />
                            <Line
                              type="monotone"
                              dataKey="GPA"
                              stroke="#003366"
                              strokeWidth={3}
                              dot={{ fill: '#DAA520', strokeWidth: 2, r: 6 }}
                              activeDot={{ r: 8 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Upcoming Events */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        Upcoming Events
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[280px]">
                        <div className="space-y-3">
                          {upcomingEvents.map((event) => (
                            <div
                              key={event.id}
                              className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50"
                            >
                              <div
                                className="h-2 w-2 rounded-full mt-2"
                                style={{ backgroundColor: event.color }}
                              />
                              <div className="flex-1">
                                <p className="font-medium text-sm">{event.title}</p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(event.date).toLocaleDateString('en-NG', {
                                    weekday: 'short',
                                    month: 'short',
                                    day: 'numeric',
                                  })}
                                </p>
                                {event.venue && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    <MapPin className="h-3 w-3 inline mr-1" />
                                    {event.venue}
                                  </p>
                                )}
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {event.type}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                </div>

                {/* Pending Tasks */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5" />
                        Pending Tasks
                      </CardTitle>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm">
                            <Plus className="h-4 w-4 mr-1" />
                            Add Task
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Add New Task</DialogTitle>
                            <DialogDescription>Create a new task to track your progress</DialogDescription>
                          </DialogHeader>
                          <TaskForm onSubmit={(task) => addTask(task)} />
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {pendingTasks.slice(0, 6).map((task) => (
                        <div
                          key={task.id}
                          className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#003366]/50 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-5 w-5 mt-0.5"
                                onClick={() => toggleTaskComplete(task.id)}
                              >
                                <div className={`h-4 w-4 rounded border ${task.completed ? 'bg-green-500 border-green-500' : 'border-slate-300'}`} />
                              </Button>
                              <div>
                                <p className="font-medium text-sm">{task.title}</p>
                                <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                              </div>
                            </div>
                            <Badge
                              variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'default' : 'secondary'}
                              className="text-xs"
                            >
                              {task.priority}
                            </Badge>
                          </div>
                          {task.dueDate && (
                            <p className="text-xs text-muted-foreground mt-2 ml-7">
                              Due: {new Date(task.dueDate).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* CGPA Tracker Tab */}
            {activeTab === 'cgpa' && (
              <motion.div
                key="cgpa"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold">CGPA Tracker</h2>
                    <p className="text-muted-foreground">Track and calculate your academic performance</p>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-[#003366] to-[#DAA520]">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Semester
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Semester</DialogTitle>
                        <DialogDescription>Create a new academic semester</DialogDescription>
                      </DialogHeader>
                      <SemesterForm onSubmit={(semester) => addSemester(semester)} />
                    </DialogContent>
                  </Dialog>
                </div>

                {/* CGPA Overview Card */}
                <Card className="bg-gradient-to-r from-[#003366] to-[#1E5F8A] text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#DAA520]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <CardContent className="p-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="md:col-span-2">
                        <p className="text-white/80 text-sm">Cumulative Grade Point Average</p>
                        <p className="text-5xl font-bold mt-2">{cgpaData.cgpa.toFixed(2)}</p>
                        <p className="text-[#DAA520] font-medium mt-2">{classification.class}</p>
                        <Progress value={(cgpaData.cgpa / 5) * 100} className="mt-4 h-3 bg-white/20" />
                      </div>
                      <div className="text-center">
                        <p className="text-white/80 text-sm">Total Units</p>
                        <p className="text-3xl font-bold mt-2">{cgpaData.totalUnits}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white/80 text-sm">Total Points</p>
                        <p className="text-3xl font-bold mt-2">{cgpaData.totalPoints.toFixed(1)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Grading System Reference */}
                <Card>
                  <CardHeader>
                    <CardTitle>LCU Grading System (5.0 Scale)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                      {GRADING_SYSTEM.map((grade) => (
                        <div key={grade.grade} className="text-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                          <div className={`text-2xl font-bold ${getGradeColor(grade.grade).replace('bg-', 'text-').replace('-500', '-600')}`}>
                            {grade.grade}
                          </div>
                          <p className="text-xs text-muted-foreground">{grade.minScore}-{grade.maxScore}%</p>
                          <p className="text-sm font-medium">{grade.gradePoint.toFixed(1)}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Semesters List */}
                <div className="space-y-4">
                  {semesters.map((semester) => {
                    const semesterGPA = calculateGPA(
                      semester.courses.map((c) => ({ creditUnit: c.creditUnit, gradePoint: c.gradePoint }))
                    )
                    return (
                      <Card key={semester.id} className="overflow-hidden">
                        <CardHeader className="bg-slate-50 dark:bg-slate-800/50">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#003366] to-[#DAA520] flex items-center justify-center text-white font-bold">
                                {semester.semester}
                              </div>
                              <div>
                                <CardTitle className="text-lg">{semester.name}</CardTitle>
                                <CardDescription>
                                  {semester.level} Level • {semester.courses.length} Courses
                                </CardDescription>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold">{semesterGPA.gpa.toFixed(2)}</p>
                              <p className="text-xs text-muted-foreground">Semester GPA</p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="p-0">
                          <div className="overflow-x-auto">
                            <table className="w-full">
                              <thead className="bg-slate-50 dark:bg-slate-800/30">
                                <tr>
                                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Code</th>
                                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Course Title</th>
                                  <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">Units</th>
                                  <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">Score</th>
                                  <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">Grade</th>
                                  <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">GP</th>
                                  <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground">Actions</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y">
                                {semester.courses.map((course) => (
                                  <tr key={course.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                                    <td className="px-4 py-3 font-medium text-sm">{course.courseCode}</td>
                                    <td className="px-4 py-3 text-sm">{course.courseTitle}</td>
                                    <td className="px-4 py-3 text-center text-sm">{course.creditUnit}</td>
                                    <td className="px-4 py-3 text-center text-sm">{course.score ?? '-'}</td>
                                    <td className="px-4 py-3 text-center">
                                      {course.grade ? (
                                        <span className={`px-2 py-1 rounded text-xs font-bold text-white ${getGradeColor(course.grade)}`}>
                                          {course.grade}
                                        </span>
                                      ) : (
                                        '-'
                                      )}
                                    </td>
                                    <td className="px-4 py-3 text-center text-sm">{course.gradePoint?.toFixed(1) ?? '-'}</td>
                                    <td className="px-4 py-3 text-center">
                                      <div className="flex items-center justify-center gap-1">
                                        <Dialog>
                                          <DialogTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                              <Edit3 className="h-4 w-4" />
                                            </Button>
                                          </DialogTrigger>
                                          <DialogContent>
                                            <DialogHeader>
                                              <DialogTitle>Edit Course</DialogTitle>
                                            </DialogHeader>
                                            <CourseForm
                                              course={course}
                                              semesterId={semester.id}
                                              onSubmit={(data) => updateCourse(semester.id, course.id, data)}
                                            />
                                          </DialogContent>
                                        </Dialog>
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          className="h-8 w-8 text-red-500 hover:text-red-600"
                                          onClick={() => deleteCourse(semester.id, course.id)}
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </Button>
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                              <tfoot className="bg-slate-100 dark:bg-slate-800/50">
                                <tr>
                                  <td colSpan={2} className="px-4 py-3 font-medium text-sm">Semester Total</td>
                                  <td className="px-4 py-3 text-center font-bold">{semesterGPA.totalUnits}</td>
                                  <td colSpan={2}></td>
                                  <td className="px-4 py-3 text-center font-bold">{semesterGPA.totalPoints.toFixed(1)}</td>
                                  <td></td>
                                </tr>
                              </tfoot>
                            </table>
                          </div>
                          <div className="p-4 border-t">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <Plus className="h-4 w-4 mr-2" />
                                  Add Course
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Add Course to {semester.name}</DialogTitle>
                                </DialogHeader>
                                <CourseForm
                                  semesterId={semester.id}
                                  onSubmit={(course) => addCourse(semester.id, course as any)}
                                />
                              </DialogContent>
                            </Dialog>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* Courses Tab */}
            {activeTab === 'courses' && (
              <motion.div
                key="courses"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold">Course Management</h2>
                    <p className="text-muted-foreground">Manage your courses across all semesters</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {semesters.flatMap((s) => s.courses.map((c) => ({ ...c, semesterName: s.name, semesterId: s.id }))).map((course) => (
                    <Card key={course.id} className="card-hover">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-bold text-[#003366] dark:text-[#DAA520]">{course.courseCode}</p>
                            <p className="text-sm mt-1">{course.courseTitle}</p>
                          </div>
                          {course.grade && (
                            <span className={`px-2 py-1 rounded text-xs font-bold text-white ${getGradeColor(course.grade)}`}>
                              {course.grade}
                            </span>
                          )}
                        </div>
                        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{course.creditUnit} Units</span>
                          {course.lecturer && <span>• {course.lecturer}</span>}
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">{course.semesterName}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Schedule Tab */}
            {activeTab === 'schedule' && (
              <motion.div
                key="schedule"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold">Academic Schedule</h2>
                    <p className="text-muted-foreground">Manage your classes, exams, and events</p>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-[#003366] to-[#DAA520]">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Event
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Event</DialogTitle>
                        <DialogDescription>Schedule a new academic event</DialogDescription>
                      </DialogHeader>
                      <ScheduleForm onSubmit={(schedule) => addSchedule(schedule)} />
                    </DialogContent>
                  </Dialog>
                </div>

                <Tabs defaultValue="upcoming">
                  <TabsList>
                    <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                    <TabsTrigger value="all">All Events</TabsTrigger>
                    <TabsTrigger value="exams">Exams</TabsTrigger>
                    <TabsTrigger value="lectures">Lectures</TabsTrigger>
                  </TabsList>
                  <TabsContent value="upcoming" className="mt-4">
                    <div className="space-y-3">
                      {upcomingEvents.map((event) => (
                        <Card key={event.id} className="overflow-hidden">
                          <div className="flex">
                            <div className="w-1" style={{ backgroundColor: event.color }} />
                            <CardContent className="p-4 flex-1">
                              <div className="flex items-start justify-between">
                                <div>
                                  <p className="font-semibold">{event.title}</p>
                                  <p className="text-sm text-muted-foreground">{event.description}</p>
                                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                      <Calendar className="h-3 w-3" />
                                      {new Date(event.date).toLocaleDateString('en-NG', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                      })}
                                    </span>
                                    {event.venue && (
                                      <span className="flex items-center gap-1">
                                        <MapPin className="h-3 w-3" />
                                        {event.venue}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline">{event.type}</Badge>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-red-500"
                                    onClick={() => deleteSchedule(event.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="all" className="mt-4">
                    <div className="space-y-3">
                      {schedules.map((event) => (
                        <Card key={event.id} className="overflow-hidden">
                          <div className="flex">
                            <div className="w-1" style={{ backgroundColor: event.color }} />
                            <CardContent className="p-4 flex-1">
                              <div className="flex items-start justify-between">
                                <div>
                                  <p className="font-semibold">{event.title}</p>
                                  <p className="text-sm text-muted-foreground">{event.description}</p>
                                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                      <Calendar className="h-3 w-3" />
                                      {new Date(event.date).toLocaleDateString()}
                                    </span>
                                    {event.venue && (
                                      <span className="flex items-center gap-1">
                                        <MapPin className="h-3 w-3" />
                                        {event.venue}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <Badge variant="outline">{event.type}</Badge>
                              </div>
                            </CardContent>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="exams" className="mt-4">
                    <div className="space-y-3">
                      {schedules.filter((s) => s.type === 'exam').map((event) => (
                        <Card key={event.id} className="overflow-hidden">
                          <div className="flex">
                            <div className="w-1 bg-red-500" />
                            <CardContent className="p-4 flex-1">
                              <p className="font-semibold">{event.title}</p>
                              <p className="text-sm text-muted-foreground">{new Date(event.date).toLocaleDateString()}</p>
                            </CardContent>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="lectures" className="mt-4">
                    <div className="space-y-3">
                      {schedules.filter((s) => s.type === 'lecture').map((event) => (
                        <Card key={event.id} className="overflow-hidden">
                          <div className="flex">
                            <div className="w-1 bg-blue-500" />
                            <CardContent className="p-4 flex-1">
                              <p className="font-semibold">{event.title}</p>
                              <p className="text-sm text-muted-foreground">{new Date(event.date).toLocaleDateString()}</p>
                            </CardContent>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </motion.div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">Performance Analytics</h2>
                  <p className="text-muted-foreground">Visualize your academic progress</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Grade Distribution */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Grade Distribution</CardTitle>
                      <CardDescription>Your grades across all courses</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={gradeDistribution}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={100}
                              paddingAngle={5}
                              dataKey="value"
                              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                              {gradeDistribution.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Semester Comparison */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Credit Units by Semester</CardTitle>
                      <CardDescription>Track your workload over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={gpaTrendData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="Units" fill="#DAA520" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Performance Insights */}
                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-[#DAA520]" />
                        Performance Insights
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                          <p className="text-sm text-green-600 dark:text-green-400 font-medium">Best Performance</p>
                          <p className="text-2xl font-bold mt-1">
                            {gpaTrendData.length > 0 ? Math.max(...gpaTrendData.map(d => d.GPA)).toFixed(2) : '0.00'}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">Highest Semester GPA</p>
                        </div>
                        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                          <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Average GPA</p>
                          <p className="text-2xl font-bold mt-1">
                            {gpaTrendData.length > 0 ? (gpaTrendData.reduce((acc, d) => acc + d.GPA, 0) / gpaTrendData.length).toFixed(2) : '0.00'}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">Across all semesters</p>
                        </div>
                        <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                          <p className="text-sm text-amber-600 dark:text-amber-400 font-medium">Most Common Grade</p>
                          <p className="text-2xl font-bold mt-1">
                            {gradeDistribution.length > 0 ? gradeDistribution.sort((a, b) => b.value - a.value)[0]?.name : '-'}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">Most frequent grade</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}

            {/* Tasks Tab */}
            {activeTab === 'tasks' && (
              <motion.div
                key="tasks"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold">Task Manager</h2>
                    <p className="text-muted-foreground">Stay organized with your academic tasks</p>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-[#003366] to-[#DAA520]">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Task
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Task</DialogTitle>
                        <DialogDescription>Create a new task to track</DialogDescription>
                      </DialogHeader>
                      <TaskForm onSubmit={(task) => addTask(task)} />
                    </DialogContent>
                  </Dialog>
                </div>

                <Tabs defaultValue="pending">
                  <TabsList>
                    <TabsTrigger value="pending">Pending ({tasks.filter(t => !t.completed).length})</TabsTrigger>
                    <TabsTrigger value="completed">Completed ({tasks.filter(t => t.completed).length})</TabsTrigger>
                    <TabsTrigger value="all">All</TabsTrigger>
                  </TabsList>
                  <TabsContent value="pending" className="mt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {tasks.filter(t => !t.completed).map((task) => (
                        <Card key={task.id} className="card-hover">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 mt-0.5"
                                onClick={() => toggleTaskComplete(task.id)}
                              >
                                <div className="h-5 w-5 rounded border-2 border-slate-300 dark:border-slate-600" />
                              </Button>
                              <div className="flex-1">
                                <p className="font-medium">{task.title}</p>
                                <p className="text-sm text-muted-foreground">{task.description}</p>
                                <div className="flex items-center gap-3 mt-2">
                                  <Badge variant="outline">{task.category}</Badge>
                                  <Badge
                                    variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'default' : 'secondary'}
                                  >
                                    {task.priority}
                                  </Badge>
                                  {task.dueDate && (
                                    <span className="text-xs text-muted-foreground">
                                      Due: {new Date(task.dueDate).toLocaleDateString()}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-red-500"
                                onClick={() => deleteTask(task.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="completed" className="mt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {tasks.filter(t => t.completed).map((task) => (
                        <Card key={task.id} className="opacity-60">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 mt-0.5"
                                onClick={() => toggleTaskComplete(task.id)}
                              >
                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                              </Button>
                              <div className="flex-1">
                                <p className="font-medium line-through">{task.title}</p>
                                <p className="text-sm text-muted-foreground line-through">{task.description}</p>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-red-500"
                                onClick={() => deleteTask(task.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="all" className="mt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {tasks.map((task) => (
                        <Card key={task.id} className={task.completed ? 'opacity-60' : ''}>
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 mt-0.5"
                                onClick={() => toggleTaskComplete(task.id)}
                              >
                                {task.completed ? (
                                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                                ) : (
                                  <div className="h-5 w-5 rounded border-2 border-slate-300 dark:border-slate-600" />
                                )}
                              </Button>
                              <div className="flex-1">
                                <p className={`font-medium ${task.completed ? 'line-through' : ''}`}>{task.title}</p>
                                <p className={`text-sm text-muted-foreground ${task.completed ? 'line-through' : ''}`}>{task.description}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </motion.div>
            )}

            {/* Target GPA Tab */}
            {activeTab === 'target' && (
              <motion.div
                key="target"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">Target GPA Calculator</h2>
                  <p className="text-muted-foreground">Plan your path to academic excellence</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Set Your Target</CardTitle>
                      <CardDescription>Define your CGPA goal and see what it takes to achieve it</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Target CGPA</Label>
                        <Input
                          type="number"
                          step="0.01"
                          min="0"
                          max="5"
                          value={targetGPA?.targetCGPA ?? 4.5}
                          onChange={(e) => setTargetGPA({ ...(targetGPA ?? { currentCGPA: 0, remainingUnits: 45 }), targetCGPA: parseFloat(e.target.value) })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Remaining Credit Units</Label>
                        <Input
                          type="number"
                          min="0"
                          value={targetGPA?.remainingUnits ?? 45}
                          onChange={(e) => setTargetGPA({ ...(targetGPA ?? { targetCGPA: 4.5, currentCGPA: 0 }), remainingUnits: parseInt(e.target.value) })}
                        />
                      </div>
                      <Button
                        className="w-full bg-gradient-to-r from-[#003366] to-[#DAA520]"
                        onClick={() => setTargetGPA({ ...(targetGPA ?? { remainingUnits: 45 }), targetCGPA: targetGPA?.targetCGPA ?? 4.5, currentCGPA: cgpaData.cgpa })}
                      >
                        Calculate Required GPA
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Your Progress</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-muted-foreground">Current CGPA</span>
                          <span className="font-bold">{cgpaData.cgpa.toFixed(2)}</span>
                        </div>
                        <Progress value={(cgpaData.cgpa / 5) * 100} className="h-3" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-muted-foreground">Target CGPA</span>
                          <span className="font-bold">{targetGPA?.targetCGPA?.toFixed(2) ?? '4.50'}</span>
                        </div>
                        <Progress value={((targetGPA?.targetCGPA ?? 4.5) / 5) * 100} className="h-3 bg-slate-200 dark:bg-slate-700 [&>div]:bg-[#DAA520]" />
                      </div>
                      <Separator />
                      {targetGPA && (
                        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
                          {(() => {
                            const result = calculateRequiredGPA(
                              cgpaData.cgpa,
                              cgpaData.totalUnits,
                              targetGPA.targetCGPA,
                              targetGPA.remainingUnits
                            )
                            return (
                              <>
                                <p className="text-sm font-medium">Required GPA for Future Courses</p>
                                <p className="text-3xl font-bold mt-1">{result.requiredGPA.toFixed(2)}</p>
                                <p className={`text-sm mt-2 ${result.isAchievable ? 'text-green-600' : 'text-red-600'}`}>
                                  {result.message}
                                </p>
                              </>
                            )
                          })()}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">Student Profile</h2>
                  <p className="text-muted-foreground">Your academic information</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-1">
                    <CardContent className="p-6 text-center">
                      <div className="h-24 w-24 rounded-full bg-gradient-to-br from-[#003366] to-[#DAA520] flex items-center justify-center text-white text-3xl font-bold mx-auto">
                        {student?.firstName?.[0]}{student?.lastName?.[0]}
                      </div>
                      <h3 className="text-xl font-bold mt-4">{student?.firstName} {student?.lastName}</h3>
                      <p className="text-muted-foreground">{student?.studentId}</p>
                      <Badge className="mt-2">{student?.department}</Badge>
                    </CardContent>
                  </Card>

                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle>Personal Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <Label className="text-muted-foreground">Full Name</Label>
                          <p className="font-medium">{student?.firstName} {student?.middleName} {student?.lastName}</p>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-muted-foreground">Matric Number</Label>
                          <p className="font-medium">{student?.studentId}</p>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-muted-foreground">Email</Label>
                          <p className="font-medium flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {student?.email}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-muted-foreground">Phone</Label>
                          <p className="font-medium flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            {student?.phone}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-muted-foreground">Department</Label>
                          <p className="font-medium flex items-center gap-2">
                            <Building className="h-4 w-4" />
                            {student?.department}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-muted-foreground">Faculty</Label>
                          <p className="font-medium">{student?.faculty}</p>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-muted-foreground">Current Level</Label>
                          <p className="font-medium">{student?.level} Level</p>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-muted-foreground">Admission Year</Label>
                          <p className="font-medium">{student?.admissionYear}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-[#DAA520]" />
                      Academic Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
                        <p className="text-2xl font-bold text-[#003366]">{cgpaData.cgpa.toFixed(2)}</p>
                        <p className="text-xs text-muted-foreground">Current CGPA</p>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
                        <p className="text-2xl font-bold text-[#DAA520]">{classification.class.split(' ')[0]}</p>
                        <p className="text-xs text-muted-foreground">Class</p>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
                        <p className="text-2xl font-bold">{cgpaData.totalUnits}</p>
                        <p className="text-xs text-muted-foreground">Credit Units</p>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
                        <p className="text-2xl font-bold">{semesters.length}</p>
                        <p className="text-xs text-muted-foreground">Semesters</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

// Form Components
function SemesterForm({ onSubmit }: { onSubmit: (data: Semester) => void }) {
  const [name, setName] = useState('')
  const [session, setSession] = useState('')
  const [semester, setSemester] = useState('1')
  const [level, setLevel] = useState('100')

  const handleSubmit = () => {
    onSubmit({
      id: `sem_${Date.now()}`,
      name: `${semester === '1' ? 'First' : 'Second'} Semester ${session}`,
      session,
      semester: parseInt(semester),
      level: parseInt(level),
      isCurrent: false,
      courses: [],
    })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Session</Label>
        <Input placeholder="e.g., 2024/2025" value={session} onChange={(e) => setSession(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label>Semester</Label>
        <Select value={semester} onValueChange={setSemester}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">First Semester</SelectItem>
            <SelectItem value="2">Second Semester</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Level</Label>
        <Select value={level} onValueChange={setLevel}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="100">100 Level</SelectItem>
            <SelectItem value="200">200 Level</SelectItem>
            <SelectItem value="300">300 Level</SelectItem>
            <SelectItem value="400">400 Level</SelectItem>
            <SelectItem value="500">500 Level</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button onClick={handleSubmit} className="w-full">Add Semester</Button>
    </div>
  )
}

function CourseForm({
  course,
  semesterId,
  onSubmit,
}: {
  course?: Course
  semesterId: string
  onSubmit: (data: Partial<Course>) => void
}) {
  const [courseCode, setCourseCode] = useState(course?.courseCode ?? '')
  const [courseTitle, setCourseTitle] = useState(course?.courseTitle ?? '')
  const [creditUnit, setCreditUnit] = useState(course?.creditUnit?.toString() ?? '3')
  const [score, setScore] = useState(course?.score?.toString() ?? '')
  const [grade, setGrade] = useState(course?.grade ?? '')
  const [lecturer, setLecturer] = useState(course?.lecturer ?? '')
  const [venue, setVenue] = useState(course?.venue ?? '')

  const handleScoreChange = (value: string) => {
    setScore(value)
    const numScore = parseInt(value)
    if (!isNaN(numScore) && numScore >= 0 && numScore <= 100) {
      setGrade(scoreToGrade(numScore))
    }
  }

  const handleSubmit = () => {
    const gradePoint = score ? scoreToGradePoint(parseInt(score)) : grade ? gradeToGradePoint(grade) : null
    onSubmit({
      id: course?.id ?? `course_${Date.now()}`,
      courseCode,
      courseTitle,
      creditUnit: parseInt(creditUnit),
      score: score ? parseInt(score) : null,
      grade: grade || null,
      gradePoint,
      lecturer: lecturer || null,
      venue: venue || null,
      status: 'completed',
      semesterId,
    })
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Course Code</Label>
          <Input placeholder="e.g., CSC 401" value={courseCode} onChange={(e) => setCourseCode(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>Credit Units</Label>
          <Select value={creditUnit} onValueChange={setCreditUnit}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label>Course Title</Label>
        <Input placeholder="e.g., Software Engineering" value={courseTitle} onChange={(e) => setCourseTitle(e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Score (0-100)</Label>
          <Input type="number" min="0" max="100" value={score} onChange={(e) => handleScoreChange(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>Grade</Label>
          <Select value={grade} onValueChange={setGrade}>
            <SelectTrigger>
              <SelectValue placeholder="Select grade" />
            </SelectTrigger>
            <SelectContent>
              {GRADE_OPTIONS.map((g) => (
                <SelectItem key={g} value={g}>{g}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Lecturer</Label>
          <Input placeholder="Dr. Name" value={lecturer} onChange={(e) => setLecturer(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>Venue</Label>
          <Input placeholder="Lecture Hall A" value={venue} onChange={(e) => setVenue(e.target.value)} />
        </div>
      </div>
      <Button onClick={handleSubmit} className="w-full">{course ? 'Update Course' : 'Add Course'}</Button>
    </div>
  )
}

function ScheduleForm({ onSubmit }: { onSubmit: (data: ScheduleEvent) => void }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<'lecture' | 'exam' | 'assignment' | 'event' | 'study'>('lecture')
  const [date, setDate] = useState('')
  const [venue, setVenue] = useState('')

  const typeColors: Record<string, string> = {
    lecture: '#3B82F6',
    exam: '#EF4444',
    assignment: '#F59E0B',
    event: '#8B5CF6',
    study: '#10B981',
  }

  const handleSubmit = () => {
    onSubmit({
      id: `sched_${Date.now()}`,
      title,
      description: description || null,
      type,
      date: new Date(date).toISOString(),
      endTime: null,
      venue: venue || null,
      color: typeColors[type],
      isRecurring: false,
      reminder: true,
    })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Event Title</Label>
        <Input placeholder="e.g., CSC 401 Lecture" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea placeholder="Event details..." value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Type</Label>
          <Select value={type} onValueChange={(v) => setType(v as typeof type)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lecture">Lecture</SelectItem>
              <SelectItem value="exam">Exam</SelectItem>
              <SelectItem value="assignment">Assignment</SelectItem>
              <SelectItem value="event">Event</SelectItem>
              <SelectItem value="study">Study</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Date & Time</Label>
          <Input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Venue</Label>
        <Input placeholder="e.g., Lecture Hall A" value={venue} onChange={(e) => setVenue(e.target.value)} />
      </div>
      <Button onClick={handleSubmit} className="w-full">Add Event</Button>
    </div>
  )
}

function TaskForm({ onSubmit }: { onSubmit: (data: Task) => void }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<'study' | 'assignment' | 'project' | 'reading' | 'other'>('study')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')
  const [dueDate, setDueDate] = useState('')

  const handleSubmit = () => {
    onSubmit({
      id: `task_${Date.now()}`,
      title,
      description: description || null,
      category,
      priority,
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      completed: false,
    })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Task Title</Label>
        <Input placeholder="e.g., Complete Assignment 3" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea placeholder="Task details..." value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={category} onValueChange={(v) => setCategory(v as typeof category)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="study">Study</SelectItem>
              <SelectItem value="assignment">Assignment</SelectItem>
              <SelectItem value="project">Project</SelectItem>
              <SelectItem value="reading">Reading</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Priority</Label>
          <Select value={priority} onValueChange={(v) => setPriority(v as typeof priority)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label>Due Date</Label>
        <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      </div>
      <Button onClick={handleSubmit} className="w-full">Add Task</Button>
    </div>
  )
}
