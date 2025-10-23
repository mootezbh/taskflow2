import { prisma } from "@/lib/db"
import { withAuth } from "@/lib/auth-middleware"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withAuth(request, async (userId) => {
    try {
      const { id } = await params
      const board = await prisma.board.findUnique({
        where: { id },
        include: {
          panels: {
            include: {
              tasks: {
                orderBy: { position: "asc" },
              },
            },
            orderBy: { position: "asc" },
          },
        },
      })

      if (!board) {
        return NextResponse.json({ error: "Board not found" }, { status: 404 })
      }

      // Check authorization
      if (board.userId !== userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
      }

      return NextResponse.json(board)
    } catch (error) {
      console.error("Get board error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withAuth(request, async (userId) => {
    try {
      const { id } = await params
      const board = await prisma.board.findUnique({
        where: { id },
      })

      if (!board) {
        return NextResponse.json({ error: "Board not found" }, { status: 404 })
      }

      if (board.userId !== userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
      }

      await prisma.board.delete({
        where: { id },
      })

      return NextResponse.json({ success: true })
    } catch (error) {
      console.error("Delete board error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}
