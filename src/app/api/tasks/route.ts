import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireStudentId } from '@/lib/auth-helpers'
import { rateLimit } from '@/lib/rate-limit'

// GET - Fetch all tasks for a student
export async function GET(request: Request) {
  try {
    const limit = rateLimit('tasks:get')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const category = searchParams.get('category')
    const completed = searchParams.get('completed')

    const targetStudentId = studentId && studentId === sessionId ? studentId : sessionId

    const whereClause: Record<string, unknown> = { studentId: targetStudentId }

    if (category) {
      whereClause.category = category
    }

    if (completed !== null && completed !== undefined) {
      whereClause.completed = completed === 'true'
    }

    const tasks = await db.task.findMany({
      where: whereClause,
      orderBy: [
        { completed: 'asc' },
        { dueDate: 'asc' },
        { createdAt: 'desc' },
      ],
    })

    return NextResponse.json(tasks)
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 })
  }
}

// POST - Create a new task
export async function POST(request: Request) {
  try {
    const limit = rateLimit('tasks:post')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const body = await request.json()
    const { studentId, title, description, category, priority, dueDate, completed } = body
    if (!studentId || studentId !== sessionId) {
      return NextResponse.json({ error: 'Invalid student' }, { status: 400 })
    }

    const task = await db.task.create({
      data: {
        studentId,
        title,
        description,
        category: category || 'other',
        priority: priority || 'medium',
        dueDate: dueDate ? new Date(dueDate) : null,
        completed: completed || false,
      },
    })

    return NextResponse.json(task)
  } catch (error) {
    console.error('Error creating task:', error)
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 })
  }
}

// PUT - Update a task
export async function PUT(request: Request) {
  try {
    const limit = rateLimit('tasks:put')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const body = await request.json()
    const { id, ...data } = body

    const updateData: Record<string, unknown> = { ...data, updatedAt: new Date() }

    if (data.dueDate) {
      updateData.dueDate = new Date(data.dueDate)
    }

    const task = await db.task.update({
      where: { id, studentId: sessionId! } as any,
      data: updateData,
    })

    return NextResponse.json(task)
  } catch (error) {
    console.error('Error updating task:', error)
    return NextResponse.json({ error: 'Failed to update task' }, { status: 500 })
  }
}

// DELETE - Delete a task
export async function DELETE(request: Request) {
  try {
    const limit = rateLimit('tasks:delete')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Task ID is required' }, { status: 400 })
    }

    await db.task.deleteMany({ where: { id, studentId: sessionId! } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting task:', error)
    return NextResponse.json({ error: 'Failed to delete task' }, { status: 500 })
  }
}
