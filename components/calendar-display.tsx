'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'
import { getMonthlyStats, getWorkoutsByDate } from '@/lib/storage'
import { toLocalDateString } from '@/lib/utils'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function CalendarDisplay() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [stats, setStats] = useState<Map<string, number>>(new Map())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedWorkouts, setSelectedWorkouts] = useState<any[]>([])

  useState(() => {
    const newStats = getMonthlyStats(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1
    )
    setStats(newStats)
  }, [currentDate])

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // その月の最初の日と最後の日を取得
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startingDayOfWeek = firstDay.getDay()

  // カレンダー用の日付配列を作成
  const days: (number | null)[] = []
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const dayLabels = ['日', '月', '火', '水', '木', '金', '土']
  const today = new Date()
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const getDateString = (day: number): string => {
    // ローカルタイムゾーンで日付文字列を生成（保存時と同じ形式）
    return toLocalDateString(new Date(year, month, day))
  }

  const handleDateClick = (day: number) => {
    const dateStr = getDateString(day)
    setSelectedDate(dateStr)
    const workouts = getWorkoutsByDate(dateStr)
    setSelectedWorkouts(workouts)
  }

  const menuLabels: Record<string, { label: string; icon: string }> = {
    chest: { label: '胸', icon: '💪' },
    back: { label: '背中', icon: '🐉' },
    legs: { label: '脚', icon: '🐰' },
    cardio: { label: '有酸素', icon: '❤️' },
  }

  return (
    <>
      <Card className="p-6 w-full">
        <div className="flex items-center justify-between mb-6">
          <Button
            onClick={handlePrevMonth}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <h3 className="text-xl font-bold text-foreground">
            {year}年 {month + 1}月
          </h3>

          <Button
            onClick={handleNextMonth}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {dayLabels.map((label) => (
            <div
              key={label}
              className="text-center text-sm font-semibold text-muted-foreground py-2"
            >
              {label}
            </div>
          ))}

          {days.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} />
            }

            const dateStr = getDateString(day)
            const workoutCount = stats.get(dateStr) || 0
            const hasWorkout = workoutCount > 0
            const isToday =
              isCurrentMonth &&
              day === today.getDate()

            // ワークアウト回数に応じて色を濃くする（細かいグラデーション）
            let bgColor = 'bg-muted'
            let textColorClass = 'text-muted-foreground'
            if (hasWorkout) {
              if (workoutCount >= 5) {
                bgColor = 'bg-gradient-to-br from-rose-600 to-rose-700'
                textColorClass = 'text-white'
              } else if (workoutCount === 4) {
                bgColor = 'bg-gradient-to-br from-rose-500 to-rose-600'
                textColorClass = 'text-white'
              } else if (workoutCount === 3) {
                bgColor = 'bg-gradient-to-br from-rose-400 to-rose-500'
                textColorClass = 'text-white'
              } else if (workoutCount === 2) {
                bgColor = 'bg-gradient-to-br from-pink-400 to-rose-400'
                textColorClass = 'text-white'
              } else {
                bgColor = 'bg-gradient-to-br from-pink-200 to-pink-300'
                textColorClass = 'text-rose-700'
              }
            }

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm font-semibold transition-all cursor-pointer hover:scale-105 ${bgColor} ${
                  hasWorkout
                    ? `${textColorClass} shadow-md`
                    : isToday
                      ? 'text-accent-foreground ring-2 ring-accent'
                      : 'text-muted-foreground'
                }`}
              >
                <div>{day}</div>
                {hasWorkout && (
                  <div className="text-xs mt-0.5 opacity-90">
                    {workoutCount}回
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </Card>

      {/* 日付クリック時のモーダル */}
      {selectedDate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md bg-background p-6 relative">
            <button
              onClick={() => setSelectedDate(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <X size={24} />
            </button>

            <h3 className="text-xl font-bold text-foreground mb-4">
              {selectedDate}の筋トレ
            </h3>

            {selectedWorkouts.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                この日の筋トレ記録はありません
              </p>
            ) : (
              <div className="space-y-3">
                {selectedWorkouts.map((workout, index) => {
                  const menuInfo = menuLabels[workout.menuType] || { label: '不明', icon: '❓' }
                  return (
                    <div
                      key={index}
                      className="bg-accent/10 rounded-lg p-4 border border-accent/20"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{menuInfo.icon}</span>
                        <h4 className="font-semibold text-foreground">
                          {menuInfo.label}
                        </h4>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {workout.durationSeconds}秒
                      </p>
                    </div>
                  )
                })}
                <div className="bg-primary/10 rounded-lg p-4 border border-primary/20 mt-4">
                  <p className="text-sm text-muted-foreground mb-1">合計時間</p>
                  <p className="text-lg font-bold text-primary">
                    {selectedWorkouts.reduce((sum, w) => sum + w.durationSeconds, 0)}秒
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>
      )}
    </>
  )
}
