import { verifyToken } from "@/lib/auth"
import { type NextRequest, NextResponse } from "next/server"

export async function withAuth(request: NextRequest, handler: (userId: string) => Promise<Response>) {
  try {
    const token = request.cookies.get("auth-token")?.value

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    return handler(decoded.userId)
  } catch (error) {
    console.error("Auth middleware error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
