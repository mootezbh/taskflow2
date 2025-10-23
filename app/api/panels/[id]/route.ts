import { prisma } from "@/lib/db"
import { withAuth } from "@/lib/auth-middleware"
import { type NextRequest, NextResponse } from "next/server"

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withAuth(request, async (userId) => {
    try {
      const { id } = await params
      const panel = await prisma.panel.findUnique({
        where: { id },
        include: { board: true },
      })

      if (!panel) {
        return NextResponse.json({ error: "Panel not found" }, { status: 404 })
      }

      if (panel.board.userId !== userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
      }

      await prisma.panel.delete({
        where: { id },
      })

      return NextResponse.json({ success: true })
    } catch (error) {
      console.error("Delete panel error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}
