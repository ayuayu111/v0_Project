'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FitnessTimer } from '@/components/fitness-timer'
import { MenuSelector } from '@/components/menu-selector'
import { CalendarDisplay } from '@/components/calendar-display'
import { CharacterDisplay } from '@/components/character-display'
import { StatsPanel } from '@/components/stats-panel'
import { saveWorkout, updateCharacterLevel } from '@/lib/storage'
import { toLocalDateString } from '@/lib/utils'
import { MENU_DEFINITIONS } from '@/lib/character-logic'
import { WorkoutMenuType } from '@/lib/types'

type PageState = 'home' | 'menu-select' | 'timer' | 'complete'

export default function Home() {
  const [pageState, setPageState] = useState<PageState>('home')
  const [selectedMenu, setSelectedMenu] = useState<WorkoutMenuType | null>(null)
  const [completedDuration, setCompletedDuration] = useState(0)
  const [leveledUpType, setLeveledUpType] = useState<WorkoutMenuType | null>(
    null
  )
  const [showRefresh, setShowRefresh] = useState(false)

  // ページ遷移時にrefreshを強制
  useEffect(() => {
    if (pageState === 'home') {
      setShowRefresh(!showRefresh)
    }
  }, [pageState])

  const handleStartWorkout = () => {
    setPageState('menu-select')
  }

  const handleSelectMenu = (menuType: WorkoutMenuType) => {
    setSelectedMenu(menuType)
    setPageState('timer')
  }

  const handleCompleteWorkout = (durationSeconds: number) => {
    if (!selectedMenu) return

    // 筋トレ記録を保存
    const today = toLocalDateString()
    const userData = JSON.parse(localStorage.getItem('fitness-tracker:user-data') || '{}')
    const previousLevel = userData?.characterStates?.[selectedMenu] || 0
    
    saveWorkout({
      date: today,
      menuType: selectedMenu,
      durationSeconds,
      createdAt: Date.now(),
    })

    // キャラクター進化を更新
    const newLevel = updateCharacterLevel(selectedMenu, durationSeconds)
    
    if (newLevel > previousLevel) {
      setLeveledUpType(selectedMenu)
    }

    setCompletedDuration(durationSeconds)
    setPageState('complete')

    // 2秒後にホームに戻る
    setTimeout(() => {
      setPageState('home')
    }, 2000)
  }

  const handleCancelWorkout = () => {
    setPageState('home')
    setSelectedMenu(null)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            筋トレトラッカー
          </h1>
          <p className="text-muted-foreground text-lg">
            毎日の筋トレを記録して、キャラクターを進化させよう！
          </p>
        </div>

        {/* メイン表示エリア */}
        {pageState === 'home' && (
          <div className="space-y-8">
            {/* スタートボタン */}
            <div className="flex justify-center">
              <Button
                onClick={handleStartWorkout}
                size="lg"
                className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white px-8 py-6 text-xl rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                🏋️ 筋トレを開始
              </Button>
            </div>

            {/* キャラクター表示 */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
                あなたのキャラクター
              </h2>
              <CharacterDisplay key={showRefresh ? 'refresh' : 'normal'} />
            </Card>

            {/* カレンダー */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                筋トレカレンダー
              </h2>
              <CalendarDisplay />
            </div>

            {/* 統計情報 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                統計情報
              </h2>
              <StatsPanel key={showRefresh ? 'refresh' : 'normal'} />
            </div>
          </div>
        )}

        {pageState === 'menu-select' && (
          <MenuSelector onSelect={handleSelectMenu} />
        )}

        {pageState === 'timer' && selectedMenu && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              {MENU_DEFINITIONS[selectedMenu].label}トレーニング中
            </h2>
            <FitnessTimer
              menuType={selectedMenu}
              onComplete={handleCompleteWorkout}
              onCancel={handleCancelWorkout}
            />
          </Card>
        )}

        {pageState === 'complete' && selectedMenu && (
          <Card className="p-8 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              🎉 完了しました！
            </h2>

            <div className="mb-8">
              <CharacterDisplay
                showLevelUp={true}
                levelUpType={leveledUpType || selectedMenu}
              />
            </div>

            <p className="text-xl text-muted-foreground mb-4">
              {MENU_DEFINITIONS[selectedMenu].label}トレーニング
            </p>

            <div className="mb-8">
              <p className="text-3xl font-bold text-primary">
                {Math.floor(completedDuration / 60)}分{completedDuration % 60}秒
              </p>
            </div>

            <p className="text-lg text-muted-foreground animate-pulse">
              ホームに戻ります...
            </p>
          </Card>
        )}
      </div>
    </main>
  )
}
