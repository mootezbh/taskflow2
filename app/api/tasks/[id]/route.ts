import { prisma } from "@/lib/db"
import { withAuth } from "@/lib/auth-middleware"
import { type NextRequest, NextResponse } from "next/server"

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withAuth(request, async (userId) => {
    try {
      const { id } = await params
      const task = await prisma.task.findUnique({
        where: { id },
      })

      if (!task) {
        return NextResponse.json({ error: "Task not found" }, { status: 404 })
      }

      if (task.userId !== userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
      }

      await prisma.task.delete({
        where: { id },
      })

      return NextResponse.json({ success: true })
    } catch (error) {
      console.error("Delete task error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}
