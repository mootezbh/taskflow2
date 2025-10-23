"use client"

import { useState, useEffect } from "react"
import { DragDropContext, type DropResult } from "react-beautiful-dnd"
import { Panel } from "./panel"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { CreatePanelDialog } from "./create-panel-dialog"
import { useQuery } from "@tanstack/react-query"

interface Task {
  id: string
  title: string
  description?: string
  position: number
  panelId: string
}

interface PanelData {
  id: string
  title: string
  position: number
  tasks: Task[]
}

interface KanbanBoardProps {
  boardId: string
}

export function KanbanBoard({ boardId }: KanbanBoardProps) {
  const [showCreatePanel, setShowCreatePanel] = useState(false)
  const [panels, setPanels] = useState<PanelData[]>([])

  const {
    data: boardData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["board", boardId],
    queryFn: async () => {
      const response = await fetch(`/api/boards/${boardId}`)
      if (!response.ok) throw new Error("Failed to fetch board")
      return response.json()
    },
  })

  useEffect(() => {
    if (boardData?.panels) {
      setPanels(boardData.panels)
    }
  }, [boardData])

  const handleDragEnd = async (result: DropResult) => {
    const { source, destination, draggableId } = result

    if (!destination) return

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return
    }

    const newPanels = [...panels]
    
    const sourcePanel = newPanels.find((p) => p.id === source.droppableId)
    const destPanel = newPanels.find((p) => p.id === destination.droppableId)

    if (!sourcePanel || !destPanel) return

    const taskIndex = sourcePanel.tasks.findIndex((task) => task.id === draggableId)
    if (taskIndex === -1) return

    const [movedTask] = sourcePanel.tasks.splice(taskIndex, 1)
    
    // Update task's panelId and add to destination panel at the correct position
    const updatedTask = { ...movedTask, panelId: destination.droppableId, position: destination.index }
    destPanel.tasks.splice(destination.index, 0, updatedTask)
    
    setPanels(newPanels)

    try {
      const response = await fetch(`/api/tasks/${draggableId}/move`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          panelId: destination.droppableId,
          position: destination.index,
        }),
      })

      if (!response.ok) throw new Error("Failed to move task")
    } catch (error) {
      toast.error("Failed to move task")
      refetch()
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-6 overflow-x-auto pb-6">
          {panels.map((panel) => (
            <Panel
              key={panel.id}
              id={panel.id}
              title={panel.title}
              position={panel.position}
              tasks={panel.tasks}
              boardId={boardId}
              onTasksChange={() => refetch()}
            />
          ))}

          <div className="shrink-0">
            <Button onClick={() => setShowCreatePanel(true)} variant="outline" className="h-full gap-2">
              <Plus className="w-4 h-4" />
              Add Panel
            </Button>
          </div>
        </div>
      </DragDropContext>

      <CreatePanelDialog
        open={showCreatePanel}
        onOpenChange={setShowCreatePanel}
        boardId={boardId}
        onPanelCreated={() => refetch()}
      />
    </>
  )
}
