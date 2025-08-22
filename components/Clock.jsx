"use client"

import { useEffect, useState } from "react"

export default function Clock({ className = "" }) {
  const [time, setTime] = useState("")

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }))
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return <div className={`text-6xl font-light text-gray-900 font-mono tracking-wide ${className}`}>{time}</div>
}
