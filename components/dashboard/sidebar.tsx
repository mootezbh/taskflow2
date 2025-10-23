"use client"

import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { LogOut, Plus, LayoutGrid } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { CreateBoardDialog } from "./create-board-dialog"

export function Sidebar() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  return (
    <aside className="w-64 bg-card border-r border-border h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <Link href="/dashboard" className="text-2xl font-bold">
          TaskFlow
        </Link>
      </div>

      {/* User Info */}
      <div className="p-6 border-b border-border">
        <p className="text-sm text-muted-foreground">Welcome back,</p>
        <p className="font-semibold text-foreground">{user?.name}</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-4">
        <Button onClick={() => setShowCreateDialog(true)} className="w-full gap-2">
          <Plus className="w-4 h-4" />
          New Board
        </Button>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase">Navigation</p>
          <Link href="/dashboard">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <LayoutGrid className="w-4 h-4" />
              All Boards
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-border">
        <Button onClick={handleLogout} variant="outline" className="w-full gap-2 bg-transparent">
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>

      <CreateBoardDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} />
    </aside>
  )
}
