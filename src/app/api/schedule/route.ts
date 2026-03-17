import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireStudentId } from '@/lib/auth-helpers'
import { rateLimit } from '@/lib/rate-limit'

// GET - Fetch all schedules for a student
export async function GET(request: Request) {
  try {
    const limit = rateLimit('schedule:get')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const type = searchParams.get('type')
    const upcoming = searchParams.get('upcoming')

    const targetStudentId = studentId && studentId === sessionId ? studentId : sessionId

    const whereClause: Record<string, unknown> = { studentId: targetStudentId }

    if (type) {
      whereClause.type = type
    }

    if (upcoming === 'true') {
      whereClause.date = {
        gte: new Date(),
      }
    }

    const schedules = await db.schedule.findMany({
      where: whereClause,
      orderBy: { date: 'asc' },
    })

    return NextResponse.json(schedules)
  } catch (error) {
    console.error('Error fetching schedules:', error)
    return NextResponse.json({ error: 'Failed to fetch schedules' }, { status: 500 })
  }
}

// POST - Create a new schedule
export async function POST(request: Request) {
  try {
    const limit = rateLimit('schedule:post')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const body = await request.json()
    const { studentId, title, description, type, date, endTime, venue, color, isRecurring, recurrence, reminder } = body
    if (!studentId || studentId !== sessionId) {
      return NextResponse.json({ error: 'Invalid student' }, { status: 400 })
    }

    const schedule = await db.schedule.create({
      data: {
        studentId,
        title,
        description,
        type,
        date: new Date(date),
        endTime: endTime ? new Date(endTime) : null,
        venue,
        color: color || '#3B82F6',
        isRecurring: isRecurring || false,
        recurrence,
        reminder: reminder !== false,
      },
    })

    return NextResponse.json(schedule)
  } catch (error) {
    console.error('Error creating schedule:', error)
    return NextResponse.json({ error: 'Failed to create schedule' }, { status: 500 })
  }
}

// PUT - Update a schedule
export async function PUT(request: Request) {
  try {
    const limit = rateLimit('schedule:put')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const body = await request.json()
    const { id, ...data } = body

    const updateData: Record<string, unknown> = { ...data, updatedAt: new Date() }

    if (data.date) {
      updateData.date = new Date(data.date)
    }
    if (data.endTime) {
      updateData.endTime = new Date(data.endTime)
    }

    const schedule = await db.schedule.update({
      where: { id, studentId: sessionId! } as any,
      data: updateData,
    })

    return NextResponse.json(schedule)
  } catch (error) {
    console.error('Error updating schedule:', error)
    return NextResponse.json({ error: 'Failed to update schedule' }, { status: 500 })
  }
}

// DELETE - Delete a schedule
export async function DELETE(request: Request) {
  try {
    const limit = rateLimit('schedule:delete')
    if (!limit.ok) return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 })
    const { studentId: sessionId, res } = await requireStudentId(request)
    if (res) return res
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Schedule ID is required' }, { status: 400 })
    }

    await db.schedule.deleteMany({ where: { id, studentId: sessionId! } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting schedule:', error)
    return NextResponse.json({ error: 'Failed to delete schedule' }, { status: 500 })
  }
}
