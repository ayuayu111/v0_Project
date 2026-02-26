// 筋トレメニュータイプ
export type WorkoutMenuType = 'chest' | 'back' | 'legs' | 'cardio'

// 筋トレ記録
export interface WorkoutRecord {
  date: string // YYYY-MM-DD形式
  menuType: WorkoutMenuType
  durationSeconds: number
  createdAt: number // タイムスタンプ
}

// キャラクター進化レベル (0-5)
export interface CharacterState {
  chest: number
  back: number
  legs: number
  cardio: number
}

// ユーザーデータ
export interface UserData {
  totalWorkouts: number
  characterStates: CharacterState
  lastWorkout: string | null
  createdAt: number
}

// キャラクター情報
export interface CharacterInfo {
  type: WorkoutMenuType
  name: string
  level: number
  description: string
}

// メニュー定義
export interface MenuDefinition {
  type: WorkoutMenuType
  label: string
  icon: string
  color: string
  characterName: string
  description: string
  details: string
}
