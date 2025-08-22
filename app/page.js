import { BottomHabitTracker } from "../components/HabitTracker"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20">
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <BottomHabitTracker />
        </div>
      </div>
    </main>
  )
}
