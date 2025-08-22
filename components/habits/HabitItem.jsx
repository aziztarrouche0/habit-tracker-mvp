"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import { X, Check } from "lucide-react"

export default function HabitItem({ habit, onToggle, onDelete, onRename }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(habit.name)

  const save = () => {
    if (text.trim()) onRename(habit.id, text)
    setEditing(false)
  }

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
        habit.completed ? "bg-green-50 border border-green-200" : "bg-gray-50 border border-gray-200 hover:bg-gray-100"
      }`}
    >
      <button
        onClick={() => onToggle(habit.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
          habit.completed ? "bg-green-500 border-green-500 text-white" : "border-gray-300 hover:border-gray-400"
        }`}
      >
        {habit.completed && <Check className="h-3 w-3" />}
      </button>

      {editing ? (
        <input
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") save()
            if (e.key === "Escape") setEditing(false)
          }}
          className="flex-1 text-sm px-2 py-1 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      ) : (
        <button
          onClick={() => setEditing(true)}
          className={`flex-1 text-left text-sm ${habit.completed ? "text-green-700 line-through" : "text-gray-700"}`}
          title="Click to rename"
        >
          {habit.name}
        </button>
      )}

      {editing ? (
        <div className="flex gap-2">
          <Button size="sm" onClick={save} className="h-8 px-3">Save</Button>
          <Button variant="ghost" size="sm" onClick={() => setEditing(false)} className="h-8 px-3">Cancel</Button>
        </div>
      ) : (
        <button
          onClick={() => onDelete(habit.id)}
          className="flex-shrink-0 w-6 h-6 rounded-full hover:bg-red-100 flex items-center justify-center transition-colors duration-200 group"
          title="Delete"
        >
          <X className="h-3 w-3 text-gray-400 group-hover:text-red-500" />
        </button>
      )}
    </div>
  )
}
