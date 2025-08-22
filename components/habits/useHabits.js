"use client"

import { useEffect, useMemo, useState } from "react"

const STORAGE_KEY = "flocus_habits"
const STORAGE_DAY_KEY = "flocus_habits_day"

export function useHabits() {
  const [habits, setHabits] = useState([])

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10)
    const lastDay = localStorage.getItem(STORAGE_DAY_KEY)
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null")
    const defaults = [
      { id: 1, name: "Drink 8 glasses of water", completed: false },
      { id: 2, name: "Exercise for 30 minutes", completed: false },
      { id: 3, name: "Read for 20 minutes", completed: false },
    ]

    if (!saved) {
      setHabits(defaults)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults))
      localStorage.setItem(STORAGE_DAY_KEY, today)
      return
    }

    if (lastDay !== today) {
      const reset = saved.map(h => ({ ...h, completed: false }))
      setHabits(reset)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reset))
      localStorage.setItem(STORAGE_DAY_KEY, today)
    } else {
      setHabits(saved)
    }
  }, [])

  useEffect(() => {
    if (habits?.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
  }, [habits])

  const completedCount = useMemo(() => habits.filter(h => h.completed).length, [habits])

  const addHabit = (name) => setHabits(prev => [...prev, { id: Date.now(), name: name.trim(), completed: false }])
  const toggleHabit = (id) => setHabits(prev => prev.map(h => (h.id === id ? { ...h, completed: !h.completed } : h)))
  const deleteHabit = (id) => setHabits(prev => prev.filter(h => h.id !== id))
  const renameHabit = (id, name) => setHabits(prev => prev.map(h => (h.id === id ? { ...h, name: name.trim() } : h)))

  return { habits, completedCount, addHabit, toggleHabit, deleteHabit, renameHabit }
}
