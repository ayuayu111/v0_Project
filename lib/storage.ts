'use client'

import {
  WorkoutRecord,
  UserData,
  CharacterState,
} from './types'
import { toLocalDateString } from './utils'

const STORAGE_KEYS = {
  WORKOUTS: 'fitness-tracker:workouts',
  USER_DATA: 'fitness-tracker:user-data',
}

// ワークアウト記録を取得
export function getWorkouts(): WorkoutRecord[] {
  if (typeof window === 'undefined') return []
  try {
    const data = localStorage.getItem(STORAGE_KEYS.WORKOUTS)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

// ワークアウト記録を保存
export function saveWorkout(workout: WorkoutRecord): void {
  if (typeof window === 'undefined') return
  try {
    const workouts = getWorkouts()
    workouts.push(workout)
    localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(workouts))
  } catch (error) {
    console.error('Failed to save workout:', error)
  }
}

// ユーザーデータを取得
export function getUserData(): UserData {
  if (typeof window === 'undefined') {
    return getDefaultUserData()
  }
  try {
    const data = localStorage.getItem(STORAGE_KEYS.USER_DATA)
    if (data) {
      return JSON.parse(data)
    }
  } catch {
    // 無視
  }
  return getDefaultUserData()
}

// デフォルトユーザーデータ
function getDefaultUserData(): UserData {
  return {
    totalWorkouts: 0,
    characterStates: {
      chest: 0,
      back: 0,
      legs: 0,
      cardio: 0,
    },
    lastWorkout: null,
    createdAt: Date.now(),
  }
}

// ユーザーデータを保存
export function saveUserData(userData: UserData): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData))
  } catch (error) {
    console.error('Failed to save user data:', error)
  }
}

// 本日の筋トレ記録を取得
export function getTodayWorkouts(): WorkoutRecord[] {
  const today = toLocalDateString()
  return getWorkouts().filter((w) => w.date === today)
}

// 指定日付の筋トレ記録を取得
export function getWorkoutsByDate(date: string): WorkoutRecord[] {
  return getWorkouts().filter((w) => w.date === date)
}

// 月別のワークアウト統計を取得
export function getMonthlyStats(year: number, month: number): Map<string, number> {
  const stats = new Map<string, number>()
  const workouts = getWorkouts()
  
  workouts.forEach((w) => {
    const [y, m] = w.date.split('-')
    if (parseInt(y) === year && parseInt(m) === month) {
      stats.set(w.date, (stats.get(w.date) || 0) + 1)
    }
  })
  
  return stats
}

// キャラクター進化レベルを更新
export function updateCharacterLevel(
  menuType: 'chest' | 'back' | 'legs' | 'cardio',
  durationSeconds: number
): number {
  const userData = getUserData()
  const pointsPerLevel = 1
  
  // 各メニューの累積ポイントを追跡するキーを作成
  const pointsKey = `characterPoints:${menuType}`
  const currentPoints = parseInt(
    localStorage.getItem(pointsKey) || '0'
  )
  
  // 新しい累積ポイントを計算
  const newTotalPoints = currentPoints + durationSeconds
  const newLevel = Math.min(5, Math.floor(newTotalPoints / pointsPerLevel))
  
  // ローカルストレージに保存
  localStorage.setItem(pointsKey, String(newTotalPoints))
  
  userData.characterStates[menuType] = newLevel
  userData.totalWorkouts += 1
  userData.lastWorkout = toLocalDateString()
  
  saveUserData(userData)
  
  return newLevel
}

// 統計情報を取得
export function getStatistics() {
  const userData = getUserData()
  const workouts = getWorkouts()
  
  const totalDuration = workouts.reduce((acc, w) => acc + w.durationSeconds, 0)
  const menuCounts = {
    chest: workouts.filter((w) => w.menuType === 'chest').length,
    back: workouts.filter((w) => w.menuType === 'back').length,
    legs: workouts.filter((w) => w.menuType === 'legs').length,
    cardio: workouts.filter((w) => w.menuType === 'cardio').length,
  }
  
  return {
    totalWorkouts: userData.totalWorkouts,
    totalDuration,
    menuCounts,
    characterStates: userData.characterStates,
  }
}
