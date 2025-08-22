// components/habits/HabitsPanel.jsx
"use client"

import { useEffect, useRef } from "react"
import { X, GripVertical, Check, Plus, Trash2 } from "lucide-react"
import ProgressBar from "@/components/ProgressBar"



function PriorityRow({
  value,
  completed,
  placeholder = "Type your priority",
  onChange,
  onToggle,
  onDelete,     // only for existing habits
  deletable = false,
}) {
  return (
    <div className="w-full rounded-2xl border border-gray-300/70 bg-transparent px-4 py-3 flex items-center gap-3 shadow-[0_0_0_1px_rgba(0,0,0,0.02)]">
      {/* checkbox */}
      <button
        onClick={onToggle}
        className={`h-6 w-6 rounded-md border-2 flex items-center justify-center transition 
          ${completed ? "bg-green-500 border-green-500 text-white" : "border-gray-400 hover:border-gray-500"}`}
        aria-label="toggle priority"
      >
        {completed && <Check className="h-4 w-4" />}
      </button>

      {/* input */}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none text-xl placeholder:text-gray-400"
        onKeyDown={(e) => {
          // quick UX: Enter keeps focus but prevents accidental submits
          if (e.key === "Enter") e.currentTarget.blur()
        }}
      />

      {/* delete (only for existing items) */}
      {deletable && (
        <button
          onClick={onDelete}
          className="h-9 w-9 rounded-full hover:bg-red-50 text-red-600 inline-flex items-center justify-center"
          aria-label="delete priority"
          title="Delete"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      )}

      {/* grip (visual) */}
      <GripVertical className="h-6 w-6 text-gray-400" />
    </div>
  )
}

export default function HabitsPanel({
  open,
  onClose,
  habits,
  onAdd,
  onToggle,
  onDelete,
  onRename,
}) {
  // show ALL habits now 
  const listRef = useRef(null)
  const lastCountRef = useRef(habits.length)
  const completedCount = habits.filter((h) => h.completed).length


  // auto-scroll to bottom if new items were appended
  useEffect(() => {
    const added = habits.length > lastCountRef.current
    lastCountRef.current = habits.length
    if (open && added && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [habits, open])

  return (
    <>
      {/* overlay */}
      <div
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />

      {/* panel */}
      <div
        className={`fixed left-1/2 top-1/2 z-50 w-[min(900px,92vw)] -translate-x-1/2 -translate-y-1/2 
        rounded-[28px] border border-gray-200 bg-white/95 shadow-2xl transition-all duration-300
        ${open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
      >
        {/* header: X left, title center, Add + Reset right */}
        <div className="relative px-6 pt-6">
          <button
            onClick={onClose}
            className="absolute left-6 top-6 h-10 w-10 rounded-full hover:bg-gray-100 inline-flex items-center justify-center"
            aria-label="close"
          >
            <X className="h-6 w-6" />
          </button>

          <div className="text-center">
            <h2 className="text-5xl font-extrabold tracking-tight">Focus Priorities</h2>
            <p className="mt-2 text-base text-gray-500">Set your priorities for the day</p>
          </div>

          <div className="absolute right-6 top-6 flex items-center gap-2">
            {/* Add button → appends to bottom */}
            <button
              onClick={() => {
                const name = window.prompt("New priority")
                if (name && name.trim()) onAdd(name) // your HabitTracker appends to end
              }}
              className="rounded-full border border-blue-300 px-4 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-50 inline-flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>

            {/* Reset all (or change to your preferred logic) */}
            <button
              onClick={() => {
                // delete all existing habits using parent callback
                for (const h of habits) onDelete(h.id)
              }}
              className="rounded-full border border-red-300 px-4 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              Reset
            </button>
          </div>
        </div>

        {/* content (scrollable list) */}
        <div className="px-6 pb-8 pt-6">
            {/* progress summary */}
  <div className="mb-6">
    <ProgressBar
      value={habits.length ? (completedCount / habits.length) * 100 : 0}
    />
    <p className="mt-2 text-sm text-gray-500 text-center">
      {completedCount} of {habits.length} completed
    </p>
  </div>

          <div ref={listRef} className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
            {habits.length === 0 && (
              <div className="text-sm text-gray-400 text-center py-6">No priorities yet. Click “Add”.</div>
            )}
            {habits.map((h) => (
              <PriorityRow
                key={h.id}
                value={h.name}
                completed={h.completed}
                onChange={(text) => onRename(h.id, text)}
                onToggle={() => onToggle(h.id)}
                onDelete={() => onDelete(h.id)}
                deletable
                placeholder="Type your priority"
              />
            ))}
          </div>

          {/* footer promo (optional) */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold bg-purple-100/80 text-purple-700">
              <span>👑 PLUS</span>
            </div>
            <p className="mt-3 text-sm text-gray-500">
              Want Task ETA Mode, infinite task slots, color tags, and emojis?
              <br />
              <a href="#" className="underline underline-offset-2">Check it out →</a>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
