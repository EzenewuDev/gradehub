import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Initialize sample data for demo
export async function GET() {
  try {
    // Check if data already exists
    const existingStudent = await db.student.findFirst()
    if (existingStudent) {
      return NextResponse.json({ message: 'Data already initialized', student: existingStudent })
    }

    // Create sample student
    const student = await db.student.create({
      data: {
        studentId: 'LCU/2021/001',
        firstName: 'John',
        lastName: 'Doe',
        middleName: 'Chukwuemeka',
        email: 'john.doe@lcu.edu.ng',
        phone: '+234 801 234 5678',
        department: 'Computer Science',
        faculty: 'Natural Sciences',
        level: 300,
        admissionYear: 2021,
      },
    })

    // Create semesters
    const semester1 = await db.semester.create({
      data: {
        studentId: student.id,
        name: 'First Semester 2021/2022',
        session: '2021/2022',
        semester: 1,
        level: 100,
        isCurrent: false,
      },
    })

    const semester2 = await db.semester.create({
      data: {
        studentId: student.id,
        name: 'Second Semester 2021/2022',
        session: '2021/2022',
        semester: 2,
        level: 100,
        isCurrent: false,
      },
    })

    const semester3 = await db.semester.create({
      data: {
        studentId: student.id,
        name: 'First Semester 2022/2023',
        session: '2022/2023',
        semester: 1,
        level: 200,
        isCurrent: false,
      },
    })

    const semester4 = await db.semester.create({
      data: {
        studentId: student.id,
        name: 'Second Semester 2022/2023',
        session: '2022/2023',
        semester: 2,
        level: 200,
        isCurrent: false,
      },
    })

    const semester5 = await db.semester.create({
      data: {
        studentId: student.id,
        name: 'First Semester 2023/2024',
        session: '2023/2024',
        semester: 1,
        level: 300,
        isCurrent: true,
      },
    })

    // Create sample courses for each semester
    // Semester 1 courses
    await db.course.createMany({
      data: [
        { studentId: student.id, semesterId: semester1.id, courseCode: 'CSC 101', courseTitle: 'Introduction to Computer Science', creditUnit: 3, score: 78, status: 'completed', lecturer: 'Dr. Adebayo', venue: 'LT 1' },
        { studentId: student.id, semesterId: semester1.id, courseCode: 'MTH 101', courseTitle: 'Elementary Mathematics I', creditUnit: 3, score: 72, status: 'completed', lecturer: 'Prof. Okafor', venue: 'LT 2' },
        { studentId: student.id, semesterId: semester1.id, courseCode: 'PHY 101', courseTitle: 'General Physics I', creditUnit: 3, score: 65, status: 'completed', lecturer: 'Dr. Ibrahim', venue: 'LT 3' },
        { studentId: student.id, semesterId: semester1.id, courseCode: 'GST 101', courseTitle: 'Use of English', creditUnit: 2, score: 80, status: 'completed', lecturer: 'Dr. Williams', venue: 'LT 1' },
        { studentId: student.id, semesterId: semester1.id, courseCode: 'GST 103', courseTitle: 'Nigerian People and Culture', creditUnit: 2, score: 75, status: 'completed', lecturer: 'Dr. Afolabi', venue: 'LT 2' },
      ],
    })

    // Semester 2 courses
    await db.course.createMany({
      data: [
        { studentId: student.id, semesterId: semester2.id, courseCode: 'CSC 102', courseTitle: 'Computer Programming I', creditUnit: 3, score: 82, status: 'completed', lecturer: 'Dr. Adebayo', venue: 'Lab 1' },
        { studentId: student.id, semesterId: semester2.id, courseCode: 'MTH 102', courseTitle: 'Elementary Mathematics II', creditUnit: 3, score: 68, status: 'completed', lecturer: 'Prof. Okafor', venue: 'LT 2' },
        { studentId: student.id, semesterId: semester2.id, courseCode: 'PHY 102', courseTitle: 'General Physics II', creditUnit: 3, score: 61, status: 'completed', lecturer: 'Dr. Ibrahim', venue: 'LT 3' },
        { studentId: student.id, semesterId: semester2.id, courseCode: 'GST 102', courseTitle: 'Philosophy and Logic', creditUnit: 2, score: 70, status: 'completed', lecturer: 'Dr. Williams', venue: 'LT 1' },
        { studentId: student.id, semesterId: semester2.id, courseCode: 'CSC 112', courseTitle: 'Introduction to Problem Solving', creditUnit: 2, score: 85, status: 'completed', lecturer: 'Dr. Okonkwo', venue: 'Lab 2' },
      ],
    })

    // Semester 3 courses
    await db.course.createMany({
      data: [
        { studentId: student.id, semesterId: semester3.id, courseCode: 'CSC 201', courseTitle: 'Computer Programming II', creditUnit: 3, score: 76, status: 'completed', lecturer: 'Dr. Okonkwo', venue: 'Lab 1' },
        { studentId: student.id, semesterId: semester3.id, courseCode: 'CSC 211', courseTitle: 'Data Structures and Algorithms', creditUnit: 3, score: 71, status: 'completed', lecturer: 'Prof. Eze', venue: 'LT 1' },
        { studentId: student.id, semesterId: semester3.id, courseCode: 'MTH 201', courseTitle: 'Mathematical Methods I', creditUnit: 3, score: 64, status: 'completed', lecturer: 'Prof. Okafor', venue: 'LT 2' },
        { studentId: student.id, semesterId: semester3.id, courseCode: 'CSC 221', courseTitle: 'File Processing', creditUnit: 2, score: 78, status: 'completed', lecturer: 'Dr. Adebayo', venue: 'Lab 2' },
        { studentId: student.id, semesterId: semester3.id, courseCode: 'GST 201', courseTitle: 'Introduction to Entrepreneurship', creditUnit: 2, score: 72, status: 'completed', lecturer: 'Dr. Balogun', venue: 'LT 3' },
      ],
    })

    // Semester 4 courses
    await db.course.createMany({
      data: [
        { studentId: student.id, semesterId: semester4.id, courseCode: 'CSC 202', courseTitle: 'Systems Analysis and Design', creditUnit: 3, score: 74, status: 'completed', lecturer: 'Dr. Okonkwo', venue: 'LT 1' },
        { studentId: student.id, semesterId: semester4.id, courseCode: 'CSC 212', courseTitle: 'Operating Systems', creditUnit: 3, score: 69, status: 'completed', lecturer: 'Prof. Eze', venue: 'Lab 1' },
        { studentId: student.id, semesterId: semester4.id, courseCode: 'CSC 222', courseTitle: 'Database Management Systems', creditUnit: 3, score: 81, status: 'completed', lecturer: 'Dr. Adebayo', venue: 'Lab 2' },
        { studentId: student.id, semesterId: semester4.id, courseCode: 'MTH 202', courseTitle: 'Discrete Mathematics', creditUnit: 3, score: 66, status: 'completed', lecturer: 'Prof. Okafor', venue: 'LT 2' },
        { studentId: student.id, semesterId: semester4.id, courseCode: 'GST 202', courseTitle: 'Peace and Conflict Resolution', creditUnit: 2, score: 77, status: 'completed', lecturer: 'Dr. Afolabi', venue: 'LT 3' },
      ],
    })

    // Semester 5 courses (current)
    await db.course.createMany({
      data: [
        { studentId: student.id, semesterId: semester5.id, courseCode: 'CSC 301', courseTitle: 'Software Engineering', creditUnit: 3, score: null, status: 'ongoing', lecturer: 'Dr. Okonkwo', venue: 'LT 1' },
        { studentId: student.id, semesterId: semester5.id, courseCode: 'CSC 311', courseTitle: 'Computer Networks', creditUnit: 3, score: null, status: 'ongoing', lecturer: 'Prof. Eze', venue: 'Lab 1' },
        { studentId: student.id, semesterId: semester5.id, courseCode: 'CSC 321', courseTitle: 'Web Development', creditUnit: 3, score: null, status: 'ongoing', lecturer: 'Dr. Adebayo', venue: 'Lab 2' },
        { studentId: student.id, semesterId: semester5.id, courseCode: 'CSC 331', courseTitle: 'Computer Architecture', creditUnit: 3, score: null, status: 'ongoing', lecturer: 'Dr. Ibrahim', venue: 'LT 2' },
        { studentId: student.id, semesterId: semester5.id, courseCode: 'MTH 301', courseTitle: 'Numerical Analysis', creditUnit: 2, score: null, status: 'ongoing', lecturer: 'Prof. Okafor', venue: 'LT 3' },
        { studentId: student.id, semesterId: semester5.id, courseCode: 'GST 301', courseTitle: 'Research Methodology', creditUnit: 2, score: null, status: 'ongoing', lecturer: 'Dr. Balogun', venue: 'LT 1' },
      ],
    })

    // Create sample schedules
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    await db.schedule.createMany({
      data: [
        { studentId: student.id, title: 'CSC 301 - Software Engineering', description: 'Weekly lecture', type: 'lecture', date: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000), venue: 'LT 1', color: '#3B82F6', isRecurring: true, recurrence: 'weekly' },
        { studentId: student.id, title: 'CSC 311 - Computer Networks', description: 'Weekly lecture', type: 'lecture', date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000), venue: 'Lab 1', color: '#22C55E', isRecurring: true, recurrence: 'weekly' },
        { studentId: student.id, title: 'CSC 321 - Web Development', description: 'Practical session', type: 'lecture', date: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000), venue: 'Lab 2', color: '#F59E0B', isRecurring: true, recurrence: 'weekly' },
        { studentId: student.id, title: 'Mid-Semester Test - CSC 301', description: 'Covers chapters 1-5', type: 'exam', date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000), venue: 'Examination Hall', color: '#EF4444' },
        { studentId: student.id, title: 'Web Development Project Submission', description: 'Submit the e-commerce website project', type: 'assignment', date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000), color: '#8B5CF6' },
        { studentId: student.id, title: 'Study Group Meeting', description: 'Prepare for mid-semester tests', type: 'study', date: new Date(today.getTime() + 4 * 24 * 60 * 60 * 1000), venue: 'Library', color: '#06B6D4' },
      ],
    })

    // Create sample tasks
    await db.task.createMany({
      data: [
        { studentId: student.id, title: 'Complete Web Development Assignment', description: 'Build a responsive portfolio website', category: 'assignment', priority: 'high', dueDate: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000), completed: false },
        { studentId: student.id, title: 'Study for CSC 301 Test', description: 'Review chapters 1-5 for mid-semester test', category: 'study', priority: 'high', dueDate: new Date(today.getTime() + 6 * 24 * 60 * 60 * 1000), completed: false },
        { studentId: student.id, title: 'Read Computer Networks Chapter 4', description: 'Network layer and routing protocols', category: 'reading', priority: 'medium', dueDate: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000), completed: false },
        { studentId: student.id, title: 'Submit Database Project Proposal', description: 'Finalize project topic and submit proposal', category: 'project', priority: 'high', dueDate: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000), completed: false },
        { studentId: student.id, title: 'Review Numerical Analysis Notes', description: 'Go through all lecture notes', category: 'study', priority: 'low', dueDate: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000), completed: false },
      ],
    })

    // Create target GPA
    await db.targetGPA.create({
      data: {
        studentId: student.id,
        targetCGPA: 4.5,
        currentCGPA: 0,
        remainingUnits: 0,
      },
    })

    return NextResponse.json({ message: 'Sample data initialized successfully', student })
  } catch (error) {
    console.error('Error initializing data:', error)
    return NextResponse.json({ error: 'Failed to initialize data' }, { status: 500 })
  }
}
