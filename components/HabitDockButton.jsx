"use client"

export default function HabitDockButton({ count, total, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full hover:from-blue-600 hover:to-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
    >
      <div className="w-2 h-2 bg-white rounded-full" />
      <span className="text-base font-medium">
        {count}/{total} Habits
      </span>
    </button>
  )
}
