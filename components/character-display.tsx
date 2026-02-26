'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { CharacterSVG } from './character-svg'
import { getUserData } from '@/lib/storage'
import { CHARACTER_DEFINITIONS, LEVEL_DESCRIPTIONS } from '@/lib/character-logic'
import { WorkoutMenuType } from '@/lib/types'

interface CharacterDisplayProps {
  showLevelUp?: boolean
  levelUpType?: WorkoutMenuType
}

export function CharacterDisplay({
  showLevelUp,
  levelUpType,
}: CharacterDisplayProps) {
  const [userData, setUserData] = useState(getUserData())
  const [isAnimating, setIsAnimating] = useState(showLevelUp || false)

  useEffect(() => {
    // 最新データを取得（遅延させて確実に反映させる）
    const timer = setTimeout(() => {
      const data = getUserData()
      setUserData(data)
    }, 100)
    return () => clearTimeout(timer)
  }, [showLevelUp, levelUpType])

  useEffect(() => {
    if (showLevelUp) {
      setIsAnimating(true)
      const timer = setTimeout(() => setIsAnimating(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [showLevelUp])

  const characters: WorkoutMenuType[] = ['chest', 'back', 'legs', 'cardio']

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
      {characters.map((type) => {
        const level = userData.characterStates[type]
        const character = CHARACTER_DEFINITIONS[type]
        const isLevelingUp = showLevelUp && levelUpType === type && isAnimating

        return (
          <Card
            key={type}
            className={`p-4 flex flex-col items-center justify-center gap-3 transition-all ${
              isLevelingUp
                ? 'ring-2 ring-accent scale-110 shadow-lg'
                : 'hover:shadow-md'
            }`}
          >
            {/* キャラクター表示 */}
            <div
              className={`transition-all ${
                isLevelingUp ? 'scale-125 animate-bounce' : ''
              }`}
            >
              <CharacterSVG type={type} level={level} size={120} />
            </div>

            {/* キャラクター名 */}
            <h3 className="text-sm font-bold text-foreground text-center">
              {character.name}
            </h3>

            {/* レベル表示 */}
            <div className="text-center">
              <p className="text-xs text-muted-foreground">
                {LEVEL_DESCRIPTIONS[level]} (Lv.{level})
              </p>
            </div>

            {/* プログレスバー */}
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-gradient-to-r from-pink-400 to-rose-400 h-2 rounded-full transition-all"
                style={{
                  width: `${(level / 5) * 100}%`,
                }}
              />
            </div>

            {isLevelingUp && (
              <div className="text-xl animate-bounce">
                ✨ レベルアップ！✨
              </div>
            )}
          </Card>
        )
      })}
    </div>
  )
}
