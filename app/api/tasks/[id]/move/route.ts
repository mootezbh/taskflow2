import { prisma } from "@/lib/db"
import { withAuth } from "@/lib/auth-middleware"
import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const moveTaskSchema = z.object({
  panelId: z.string(),
  position: z.number(),
})

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withAuth(request, async (userId) => {
    try {
      const { id } = await params
      const body = await request.json()
      const { panelId, position } = moveTaskSchema.parse(body)

      const task = await prisma.task.findUnique({
        where: { id },
        include: { panel: { include: { board: true } } },
      })

      if (!task) {
        return NextResponse.json({ error: "Task not found" }, { status: 404 })
      }

      if (task.userId !== userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
      }

      // Verify new panel belongs to same board
      const newPanel = await prisma.panel.findUnique({
        where: { id: panelId },
      })

      if (!newPanel || newPanel.boardId !== task.panel.boardId) {
        return NextResponse.json({ error: "Invalid panel" }, { status: 400 })
      }

      // Update task
      const updatedTask = await prisma.task.update({
        where: { id },
        data: {
          panelId,
          position,
        },
      })

      return NextResponse.json(updatedTask)
    } catch (error) {
      if (error instanceof z.ZodError) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 })
      }
      console.error("Move task error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}
