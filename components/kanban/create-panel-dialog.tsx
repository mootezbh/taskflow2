"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

interface CreatePanelDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  boardId: string
  onPanelCreated?: () => void
}

export function CreatePanelDialog({ open, onOpenChange, boardId, onPanelCreated }: CreatePanelDialogProps) {
  const [title, setTitle] = useState("")
  const [loading, setLoading] = useState(false)

  const handleCreate = async () => {
    if (!title.trim()) {
      toast.error("Please enter a panel title")
      return
    }

    setLoading(true)
    try {
      const response = await fetch("/api/panels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, boardId }),
      })

      if (!response.ok) throw new Error("Failed to create panel")

      toast.success("Panel created successfully!")
      setTitle("")
      onOpenChange(false)
      onPanelCreated?.()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to create panel")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Panel</DialogTitle>
          <DialogDescription>Add a new panel to organize your tasks</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="panel-title">Panel Title</Label>
            <Input
              id="panel-title"
              placeholder="e.g., To Do"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreate()
              }}
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={loading}>
              {loading ? "Creating..." : "Create Panel"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
