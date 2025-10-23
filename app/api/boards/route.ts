import { prisma } from "@/lib/db"
import { withAuth } from "@/lib/auth-middleware"
import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const createBoardSchema = z.object({
  title: z.string().min(1),
})

export async function GET(request: NextRequest) {
  return withAuth(request, async (userId) => {
    try {
      const boards = await prisma.board.findMany({
        where: { userId },
        include: {
          _count: {
            select: { panels: true },
          },
        },
        orderBy: { createdAt: "desc" },
      })

      return NextResponse.json(boards)
    } catch (error) {
      console.error("Get boards error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}

export async function POST(request: NextRequest) {
  return withAuth(request, async (userId) => {
    try {
      const body = await request.json()
      const { title } = createBoardSchema.parse(body)

      const board = await prisma.board.create({
        data: {
          title,
          userId,
        },
      })

      return NextResponse.json(board, { status: 201 })
    } catch (error) {
      if (error instanceof z.ZodError) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 })
      }
      console.error("Create board error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}
