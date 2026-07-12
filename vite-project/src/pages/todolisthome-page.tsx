import * as React from "react"
import { Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

type Category = "Build" | "Write" | "Admin" | "Life"

interface Task {
  id: string
  title: string
  time?: string
  category: Category
  done: boolean
}

const initialTasks: Task[] = [
  { id: "1", title: "Fix the date-of-birth calendar picker", time: "9:30", category: "Build", done: true },
  { id: "2", title: "Reply to advisor about course catalog", time: "11:00", category: "Admin", done: true },
  { id: "3", title: "Write signup validation error copy", time: "1:00", category: "Write", done: false },
  { id: "4", title: "Hash passwords before saving to DB", category: "Build", done: false },
  { id: "5", title: "Walk before the light goes", time: "6:30", category: "Life", done: false },
  { id: "6", title: "Sketch the login page empty states", category: "Write", done: false },
]

// Maps each category to a chart color already defined in your theme
// (--chart-1 through --chart-5 in index.css), so tags stay on-brand.
const categoryClasses: Record<Category, string> = {
  Build: "text-[color:var(--chart-1)] border-[color:var(--chart-1)]/30 bg-[color:var(--chart-1)]/10",
  Write: "text-[color:var(--chart-3)] border-[color:var(--chart-3)]/30 bg-[color:var(--chart-3)]/10",
  Admin: "text-[color:var(--chart-2)] border-[color:var(--chart-2)]/30 bg-[color:var(--chart-2)]/10",
  Life: "text-[color:var(--chart-4)] border-[color:var(--chart-4)]/30 bg-[color:var(--chart-4)]/10",
}

function todayLabel() {
  return new Date()
    .toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
    .toUpperCase()
}

export function TodoHomepage() {
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks)
  const [draft, setDraft] = React.useState("")

  const total = tasks.length
  const done = tasks.filter((t) => t.done).length
  const seamLength = 24
  const filledSeam = total === 0 ? 0 : Math.round((done / total) * seamLength)

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const addTask = (e: React.FormEvent) => {
    e.preventDefault()
    const title = draft.trim()
    if (!title) return
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title, category: "Life", done: false },
    ])
    setDraft("")
  }

  const active = tasks.filter((t) => !t.done)
  const completed = tasks.filter((t) => t.done)

  return (
    <div className="w-full  text-foreground">
      <div className="mx-auto max-w-2xl px-6 py-16">
        {/* Header */}
        <header className="mb-10">
          <p
            className="mb-2 text-xs tracking-[0.2em] text-muted-foreground"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            {todayLabel()}
          </p>
          <h1
            className="text-6xl leading-none"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 600 }}
          >
            Today.
          </h1>

          {/* Signature element: stitched progress seam */}
          <div className="mt-7 flex items-center gap-4">
            <div className="flex flex-1 gap-[5px]">
              {Array.from({ length: seamLength }).map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-[3px] flex-1 rounded-full transition-colors duration-500",
                    i < filledSeam ? "bg-primary" : "bg-border"
                  )}
                  style={{ transitionDelay: `${i * 15}ms` }}
                />
              ))}
            </div>
            <span
              className="shrink-0 text-sm text-primary"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {done}/{total}
            </span>
          </div>
        </header>

        {/* Add task */}
        <form onSubmit={addTask} className="mb-8 flex gap-2">
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add something to today..."
            className="h-12 text-base"
          />
          <Button type="submit" className="h-12 w-12 shrink-0 rounded-md p-0">
            <Plus className="h-5 w-5" />
          </Button>
        </form>

        {/* Active tasks */}
        <div className="space-y-2">
          {active.length === 0 && (
            <p className="py-6 text-center text-sm text-muted-foreground">
              Nothing left. That's the whole point of today.
            </p>
          )}
          {active.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task.id)}
              onRemove={() => removeTask(task.id)}
            />
          ))}
        </div>

        {/* Completed tasks */}
        {completed.length > 0 && (
          <div className="mt-8">
            <p
              className="mb-2 text-xs tracking-[0.15em] text-muted-foreground"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              DONE
            </p>
            <div className="space-y-2">
              {completed.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onToggle={() => toggleTask(task.id)}
                  onRemove={() => removeTask(task.id)}
                />
              ))}
            </div>
          </div>
        )}

        <p
          className="mt-14 text-center text-sm italic text-muted-foreground"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Small pages, read one at a time.
        </p>
      </div>
    </div>
  )
}

function TaskRow({
  task,
  onToggle,
  onRemove,
}: {
  task: Task
  onToggle: () => void
  onRemove: () => void
}) {
  return (
    <Card
      className={cn(
        "group shadow-none transition-colors",
        task.done ? "bg-transparent" : "bg-card hover:bg-accent"
      )}
    >
      <CardContent className="flex items-center gap-3 px-4 py-3">
        <Checkbox
          checked={task.done}
          onCheckedChange={onToggle}
          className="h-5 w-5 rounded-full border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
        />

        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span
            className={cn(
              "truncate text-[15px]",
              task.done && "text-muted-foreground line-through"
            )}
          >
            {task.title}
          </span>
          {task.time && !task.done && (
            <span
              className="shrink-0 text-xs text-muted-foreground"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {task.time}
            </span>
          )}
        </div>

        <span
          className={cn(
            "shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium",
            categoryClasses[task.category]
          )}
        >
          {task.category}
        </span>

        <button
          onClick={onRemove}
          aria-label="Remove task"
          className="shrink-0 rounded p-1 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </CardContent>
    </Card>
  )
}

export default TodoHomepage