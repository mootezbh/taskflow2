import { prisma } from "@/lib/db"
import { withAuth } from "@/lib/auth-middleware"
import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const createTaskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  panelId: z.string(),
  boardId: z.string(),
})

export async function POST(request: NextRequest) {
  return withAuth(request, async (userId) => {
    try {
      const body = await request.json()
      const { title, description, panelId, boardId } = createTaskSchema.parse(body)

      // Verify board ownership
      const board = await prisma.board.findUnique({
        where: { id: boardId },
      })

      if (!board || board.userId !== userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
      }

      // Verify panel belongs to board
      const panel = await prisma.panel.findUnique({
        where: { id: panelId },
      })

      if (!panel || panel.boardId !== boardId) {
        return NextResponse.json({ error: "Invalid panel" }, { status: 400 })
      }

      // Get the highest position
      const lastTask = await prisma.task.findFirst({
        where: { panelId },
        orderBy: { position: "desc" },
      })

      const position = (lastTask?.position ?? -1) + 1

      const task = await prisma.task.create({
        data: {
          title,
          description,
          panelId,
          userId,
          position,
        },
      })

      return NextResponse.json(task, { status: 201 })
    } catch (error) {
      if (error instanceof z.ZodError) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 })
      }
      console.error("Create task error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}
