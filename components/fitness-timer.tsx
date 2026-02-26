'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { WorkoutMenuType } from '@/lib/types'

interface FitnessTimerProps {
  menuType: WorkoutMenuType
  onComplete: (durationSeconds: number) => void
  onCancel: () => void
}

export function FitnessTimer({
  menuType,
  onComplete,
  onCancel,
}: FitnessTimerProps) {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(true)

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning])

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const handleComplete = () => {
    onComplete(Math.max(1, seconds))
  }

  return (
    <div className="flex flex-col items-center justify-center gap-8 p-8">
      <div className="text-6xl font-bold text-primary font-mono tracking-wider">
        {formatTime(seconds)}
      </div>

      <div className="flex gap-4">
        <Button
          onClick={() => setIsRunning(!isRunning)}
          size="lg"
          className="min-w-[120px]"
          variant={isRunning ? 'default' : 'secondary'}
        >
          {isRunning ? '一時停止' : '再開'}
        </Button>

        <Button
          onClick={() => {
            setSeconds(0)
            setIsRunning(true)
          }}
          size="lg"
          variant="outline"
        >
          リセット
        </Button>

        <Button
          onClick={handleComplete}
          size="lg"
          className="min-w-[120px] bg-gradient-to-r from-green-400 to-emerald-400 hover:from-green-500 hover:to-emerald-500 text-white"
        >
          完了
        </Button>
      </div>

      <Button
        onClick={onCancel}
        variant="ghost"
        className="mt-4"
      >
        キャンセル
      </Button>
    </div>
  )
}
