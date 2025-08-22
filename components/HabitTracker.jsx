"use client"

import { useState, useEffect, useMemo } from "react"
import HabitsPanel from "@/components/habits/HabitsPanel"
import { Check } from "lucide-react"
import Clock from "@/components/Clock"

const STORAGE_KEY = "mvp.habits.v1"

const DEFAULT_HABITS = [
  { id: 1, name: "Drink 8 glasses of water", completed: false },
  { id: 2, name: "Exercise for 30 minutes", completed: true },
  { id: 3, name: "Read for 20 minutes", completed: false },
]

export function BottomHabitTracker() {
  
  const [open, setOpen] = useState(false)
  const [habits, setHabits] = useState(DEFAULT_HABITS)
  const [ready, setReady] = useState(false) // avoid hydration flicker

  // --- Load once from localStorage
  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setHabits(parsed)
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_HABITS))
      }
    } catch {
      // ignore parse errors; fallback to defaults
    } finally {
      setReady(true)
    }
  }, [])

  // --- Persist whenever habits change (after first load)
  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
    } catch {
      // storage might be blocked; ignore
    }
  }, [habits, ready])

  // --- Clock
 

  // --- CRUD
  const addHabit = (name) => {
    const trimmed = name?.trim()
    if (!trimmed) return
    setHabits((prev) => [...prev, { id: Date.now(), name: trimmed, completed: false }])
  }

  const toggleHabit = (id) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)))
  }

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id))
  }

  const renameHabit = (id, text) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, name: text } : h)))
  }

  const completedCount = useMemo(() => habits.filter((h) => h.completed).length, [habits])

  if (!ready) return null

  return (
    <>
      {/* Center clock + open button */}
      <div className="flex flex-col items-center justify-center space-y-6">
      

        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full hover:from-blue-600 hover:to-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
        >
          <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
            {completedCount > 0 && <Check className="h-4 w-4" />}
          </div>
          <span className="text-base font-medium">
            {completedCount}/{habits.length} Habits
          </span>
        </button>
        <Clock className="text-6xl font-light text-gray-900 font-mono tracking-wide" />
      </div>

      {/* Your separate panel component */}
      <HabitsPanel
        open={open}
        onClose={() => setOpen(false)}
        habits={habits}
        onAdd={(name) => addHabit(name)}
        onToggle={(id) => toggleHabit(id)}
        onDelete={(id) => deleteHabit(id)}
        onRename={(id, text) => renameHabit(id, text)}
      />
    </>
  )
}
