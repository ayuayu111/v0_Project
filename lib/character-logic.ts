import { CharacterInfo, WorkoutMenuType } from './types'

// キャラクター定義
export const CHARACTER_DEFINITIONS: Record<WorkoutMenuType, CharacterInfo> = {
  chest: {
    type: 'chest',
    name: 'パワーボム',
    level: 0,
    description: '胸トレで進化する力強いキャラクター',
  },
  back: {
    type: 'back',
    name: 'スタミナ竜',
    level: 0,
    description: '背中トレで進化する包括的な竜キャラクター',
  },
  legs: {
    type: 'legs',
    name: 'スピードウサギ',
    level: 0,
    description: '脚トレで進化する俊敏なウサギキャラクター',
  },
  cardio: {
    type: 'cardio',
    name: 'ハートランナー',
    level: 0,
    description: '有酸素運動で進化する可愛いランナーキャラクター',
  },
}

// レベル別の説明
export const LEVEL_DESCRIPTIONS: Record<number, string> = {
  0: '卵',
  1: 'つぼみ',
  2: '芽吹き',
  3: '成長中',
  4: '立派',
  5: 'マスター',
}

// キャラクター取得
export function getCharacter(
  type: WorkoutMenuType,
  level: number
): CharacterInfo {
  const character = CHARACTER_DEFINITIONS[type]
  return {
    ...character,
    level: Math.min(level, 5),
  }
}

// メニュー定義
export const MENU_DEFINITIONS = {
  chest: {
    type: 'chest' as const,
    label: '胸',
    icon: '💪',
    color: 'from-pink-300 to-rose-300',
    characterName: 'パワーボム',
    description: '腕立て伏せ',
    details: '床に手をついて、腕の力を使って体を上下させる運動です。初心者にも優しく、場所を選ばずにできます。',
  },
  back: {
    type: 'back' as const,
    label: '背中',
    icon: '🐉',
    color: 'from-blue-300 to-cyan-300',
    characterName: 'スタミナ竜',
    description: 'スーパーマン',
    details: 'うつ伏せになり、腕と脚を同時に持ち上げる動作です。背中を鍛え、姿勢改善にも役立ちます。',
  },
  legs: {
    type: 'legs' as const,
    label: '脚',
    icon: '🐰',
    color: 'from-purple-300 to-pink-300',
    characterName: 'スピードウサギ',
    description: 'スクワット、レッグプレスなど',
    details: '足を肩幅に開いて立ち、膝を曲げて腰を落とし、立ち上がる動作です。脚全体の筋肉を効果的に鍛えられます。',
  },
  cardio: {
    type: 'cardio' as const,
    label: '有酸素',
    icon: '❤️',
    color: 'from-orange-300 to-yellow-300',
    characterName: 'ハートランナー',
    description: 'ランニング、サイクリング、ジャンプロープなど',
    details: '呼吸を意識しながら続ける運動です。心臓と肺の機能を向上させ、体力をアップさせるのに最適です。',
  },
}

// 進化チェック関数
export function checkLevelUp(
  currentLevel: number,
  previousLevel: number
): boolean {
  return currentLevel > previousLevel
}
