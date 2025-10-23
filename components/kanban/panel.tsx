"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, MoreVertical } from "lucide-react"
import { TaskCard } from "./task-card"
import { Droppable, Draggable } from "react-beautiful-dnd"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useState } from "react"
import { CreateTaskDialog } from "./create-task-dialog"
import { toast } from "sonner"

interface Task {
  id: string
  title: string
  description?: string
  position: number
}

interface PanelProps {
  id: string
  title: string
  position: number
  tasks: Task[]
  boardId: string
  onTasksChange?: () => void
}

export function Panel({ id, title, position, tasks, boardId, onTasksChange }: PanelProps) {
  const [showCreateTask, setShowCreateTask] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const handleDeletePanel = async () => {
    try {
      const response = await fetch(`/api/panels/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete panel")
      toast.success("Panel deleted")
      onTasksChange?.()
      setShowDeleteDialog(false)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete panel")
      setShowDeleteDialog(false)
    }
  }

  return (
    <>
      <div className="shrink-0 w-80">
        <Card className="h-full flex flex-col bg-muted/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-lg">{title}</CardTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setShowDeleteDialog(true)} className="text-destructive">
                  Delete Panel
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <Droppable droppableId={id}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`flex-1 space-y-3 min-h-96 rounded-lg p-2 transition-colors ${
                    snapshot.isDraggingOver ? "bg-primary/10" : ""
                  }`}
                >
                  {tasks.map((task, index) => (
                    <Draggable key={task.id} draggableId={task.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={snapshot.isDragging ? "opacity-50" : ""}
                        >
                          <TaskCard task={task} panelId={id} onTaskChange={onTasksChange} />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>

            <Button onClick={() => setShowCreateTask(true)} variant="outline" className="w-full mt-4 gap-2" size="sm">
              <Plus className="w-4 h-4" />
              Add Task
            </Button>
          </CardContent>
        </Card>
      </div>

      <CreateTaskDialog
        open={showCreateTask}
        onOpenChange={setShowCreateTask}
        panelId={id}
        boardId={boardId}
        onTaskCreated={onTasksChange}
      />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Panel</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{title}"? This action cannot be undone and will permanently delete the panel and all its tasks.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeletePanel} className="bg-destructive hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
