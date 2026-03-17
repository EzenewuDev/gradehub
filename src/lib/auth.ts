import NextAuth, { type NextAuthOptions } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { db } from "@/lib/db"
import bcrypt from "bcryptjs"

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/sign-in" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        identifier: { label: "Email or Matric No", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.identifier || !credentials?.password) return null

        const identifier = credentials.identifier.trim()
        const student = await db.student.findFirst({
          where: {
            OR: [{ email: identifier }, { studentId: identifier }],
          },
        })
        if (!student || !student.passwordHash) return null
        const valid = await bcrypt.compare(credentials.password, student.passwordHash)
        if (!valid) return null
        return {
          id: student.id,
          name: `${student.firstName} ${student.lastName}`,
          email: student.email,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) token.sub = user.id as string
      return token
    },
    async session({ session, token }) {
      if (token?.sub) {
        ;(session as any).userId = token.sub
      }
      return session
    },
  },
}

export const authHandler = NextAuth(authOptions)

