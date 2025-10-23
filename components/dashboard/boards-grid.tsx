"use client"
import { BoardCard } from "./board-card"
import { useQuery } from "@tanstack/react-query"

interface Board {
  id: string
  title: string
  _count: {
    tasks: number
  }
}

export function BoardsGrid() {
  const {
    data: boards = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["boards"],
    queryFn: async () => {
      const response = await fetch("/api/boards")
      if (!response.ok) throw new Error("Failed to fetch boards")
      return response.json()
    },
  })

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-muted rounded-lg animate-pulse" />
        ))}
      </div>
    )
  }

  if (boards.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">No boards yet. Create one to get started!</p>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {boards.map((board: Board) => (
        <BoardCard
          key={board.id}
          id={board.id}
          title={board.title}
          taskCount={board._count.tasks}
          onDelete={() => refetch()}
        />
      ))}
    </div>
  )
}
