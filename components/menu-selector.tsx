'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { WorkoutMenuType } from '@/lib/types'
import { MENU_DEFINITIONS } from '@/lib/character-logic'
import { Card } from '@/components/ui/card'
import { MenuInfo } from './menu-info'
import { Info } from 'lucide-react'

interface MenuSelectorProps {
  onSelect: (menuType: WorkoutMenuType) => void
}

export function MenuSelector({ onSelect }: MenuSelectorProps) {
  const menus = Object.values(MENU_DEFINITIONS)
  const [selectedInfoMenu, setSelectedInfoMenu] = useState<WorkoutMenuType | null>(null)

  return (
    <>
      <div className="flex flex-col items-center gap-8 p-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-primary mb-2">
            今日のメニューを選択
          </h2>
          <p className="text-muted-foreground">
            筋トレメニューを選ぶと、キャラクターが進化します
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
          {menus.map((menu) => (
            <Card
              key={menu.type}
              className="p-6 cursor-pointer transition-all hover:shadow-lg hover:scale-105"
            >
              <div className="space-y-3">
                <button
                  onClick={() => onSelect(menu.type)}
                  className="w-full text-left"
                >
                  <div className="text-4xl mb-3">{menu.icon}</div>
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {menu.label}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {menu.description}
                  </p>
                  <p className="text-xs font-semibold text-primary">
                    {menu.characterName}が進化
                  </p>
                </button>
                
                <button
                  onClick={() => setSelectedInfoMenu(menu.type)}
                  className="flex items-center gap-2 text-xs text-accent hover:text-accent/80 transition-colors pt-2 border-t border-border"
                >
                  <Info size={14} />
                  詳しく知る
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {selectedInfoMenu && (
        <MenuInfo
          menuType={selectedInfoMenu}
          onClose={() => setSelectedInfoMenu(null)}
        />
      )}
    </>
  )
}
