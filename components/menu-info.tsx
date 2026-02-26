'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'
import { WorkoutMenuType } from '@/lib/types'
import { MENU_DEFINITIONS } from '@/lib/character-logic'
import {
  PushupIllustration,
  SupermanIllustration,
  SquatIllustration,
  CardioIllustration,
} from './workout-illustrations'

interface MenuInfoProps {
  menuType: WorkoutMenuType
  onClose: () => void
}

function getIllustration(menuType: WorkoutMenuType) {
  switch (menuType) {
    case 'chest':
      return <PushupIllustration />
    case 'back':
      return <SupermanIllustration />
    case 'legs':
      return <SquatIllustration />
    case 'cardio':
      return <CardioIllustration />
    default:
      return null
  }
}

export function MenuInfo({ menuType, onClose }: MenuInfoProps) {
  const menu = MENU_DEFINITIONS[menuType]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md bg-background p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="閉じる"
        >
          <X size={24} />
        </button>

        <div className="space-y-4">
          <div className="text-center">
            <div className="text-5xl mb-3">{menu.icon}</div>
            <h2 className="text-2xl font-bold text-primary mb-1">
              {menu.label}トレーニング
            </h2>
            <p className="text-lg font-semibold text-accent mb-3">
              {menu.description}
            </p>
          </div>

          <div className="bg-gradient-to-b from-primary/10 to-accent/5 rounded-lg p-6 border border-primary/20">
            <h3 className="font-semibold text-foreground mb-4 text-center text-sm">
              やり方を見てみよう
            </h3>
            <div className="w-full h-64 flex items-center justify-center">
              {getIllustration(menuType)}
            </div>
          </div>

          <div className="bg-accent/10 rounded-lg p-4 border border-accent/20">
            <h3 className="font-semibold text-foreground mb-2">
              どんな運動？
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {menu.details}
            </p>
          </div>

          <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
            <h3 className="font-semibold text-foreground mb-2">
              このメニューで進化するキャラ
            </h3>
            <p className="text-sm text-primary font-semibold">
              {menu.characterName}
            </p>
          </div>

          <div className="pt-2">
            <Button
              onClick={onClose}
              className="w-full bg-primary hover:bg-primary/90 text-white"
            >
              わかりました！
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
