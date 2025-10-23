import { prisma } from "@/lib/db"
import { withAuth } from "@/lib/auth-middleware"
import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const createPanelSchema = z.object({
  title: z.string().min(1),
  boardId: z.string(),
})

export async function POST(request: NextRequest) {
  return withAuth(request, async (userId) => {
    try {
      const body = await request.json()
      const { title, boardId } = createPanelSchema.parse(body)

      // Verify board ownership
      const board = await prisma.board.findUnique({
        where: { id: boardId },
      })

      if (!board || board.userId !== userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
      }

      // Get the highest position
      const lastPanel = await prisma.panel.findFirst({
        where: { boardId },
        orderBy: { position: "desc" },
      })

      const position = (lastPanel?.position ?? -1) + 1

      const panel = await prisma.panel.create({
        data: {
          title,
          boardId,
          position,
        },
      })

      return NextResponse.json(panel, { status: 201 })
    } catch (error) {
      if (error instanceof z.ZodError) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 })
      }
      console.error("Create panel error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}
