import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function requireStudentId(request: Request) {
  const session = await getServerSession(authOptions)
  if (!session || !(session as any).userId) {
    return { studentId: null, res: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) }
  }
  const studentId = (session as any).userId as string
  return { studentId, res: null }
}

