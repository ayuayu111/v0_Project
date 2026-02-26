'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getStatistics, getWorkouts } from '@/lib/storage'
import { toLocalDateString } from '@/lib/utils'
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

export function StatsPanel() {
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalDuration: 0,
    menuCounts: {
      chest: 0,
      back: 0,
      legs: 0,
      cardio: 0,
    },
    characterStates: {
      chest: 0,
      back: 0,
      legs: 0,
      cardio: 0,
    },
  })

  const [period, setPeriod] = useState<'week' | 'month'>('week')
  const [chartType, setChartType] = useState<'pie' | 'bar'>('pie')
  const [weeklyData, setWeeklyData] = useState<any[]>([])
  const [menuDurations, setMenuDurations] = useState<any[]>([])

  useEffect(() => {
    const data = getStatistics()
    setStats(data)
    updateChartData()
  }, [period])

  const updateChartData = () => {
    const workouts = getWorkouts()
    const now = new Date()
    
    // 週間データの計算
    let startDate: Date
    if (period === 'week') {
      startDate = new Date(now)
      startDate.setDate(now.getDate() - 6) // 今日を含めた6日前までの一週間
    } else {
      startDate = new Date(now)
      startDate.setDate(now.getDate() - 30) // 今日を含めた30日前までの一か月
    }

    // 日付ごとのワークアウト時間を集計
    const dailyWorkouts: Record<string, number> = {}
    const menuTotals: Record<string, number> = {
      chest: 0,
      back: 0,
      legs: 0,
      cardio: 0,
    }

    workouts.forEach((workout) => {
      const workoutDate = new Date(workout.date)
      if (workoutDate >= startDate) {
        const dateKey = workout.date
        dailyWorkouts[dateKey] = (dailyWorkouts[dateKey] || 0) + workout.durationSeconds
        menuTotals[workout.menuType] = (menuTotals[workout.menuType] || 0) + workout.durationSeconds
      }
    })

    // 日付配列を生成
    const dateArray: string[] = []
    const currentDate = new Date(startDate)
    const endDate = new Date(now)
    
    while (currentDate <= endDate) {
      const dateStr = toLocalDateString(currentDate)
      dateArray.push(dateStr)
      currentDate.setDate(currentDate.getDate() + 1)
    }

    // 棒グラフデータを作成
    const barData = dateArray.map((date) => {
      const dayOfWeek = ['日', '月', '火', '水', '木', '金', '土'][new Date(date).getDay()]
      return {
        date: `${date.slice(5)}(${dayOfWeek})`,
        duration: dailyWorkouts[date] || 0,
      }
    })

    setWeeklyData(barData)

    // 円グラフデータを作成
    const pieData = Object.entries(menuTotals)
      .filter(([_, value]) => value > 0)
      .map(([key, value]) => ({
        name: menuLabelMap[key as keyof typeof menuLabelMap]?.label || key,
        value,
      }))

    setMenuDurations(pieData)
  }

  const menuLabelMap = {
    chest: { label: '胸', color: '#FF69B4' },
    back: { label: '背中', color: '#60A5FA' },
    legs: { label: '脚', color: '#C084FC' },
    cardio: { label: '有酸素', color: '#FBBF24' },
  }

  const colors = ['#FF69B4', '#60A5FA', '#C084FC', '#FBBF24']

  const totalMinutes = Math.floor(stats.totalDuration / 60)
  const remainingSeconds = stats.totalDuration % 60

  // 期間別統計を計算
  const calculatePeriodStats = () => {
    const workouts = getWorkouts()
    const now = new Date()
    
    let startDate: Date
    if (period === 'week') {
      startDate = new Date(now)
      startDate.setDate(now.getDate() - 6) // 今日を含めた6日前までの一週間
    } else {
      startDate = new Date(now)
      startDate.setDate(now.getDate() - 30) // 今日を含めた30日前までの一か月
    }

    const periodWorkouts = workouts.filter((w) => new Date(w.date) >= startDate)
    const periodDuration = periodWorkouts.reduce((sum, w) => sum + w.durationSeconds, 0)
    
    return {
      count: periodWorkouts.length,
      duration: periodDuration,
    }
  }

  const periodStats = calculatePeriodStats()

  return (
    <div className="space-y-6 w-full">
      {/* 総合統計 */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground">統計情報</h3>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={period === 'week' ? 'default' : 'outline'}
              onClick={() => setPeriod('week')}
            >
              今週
            </Button>
            <Button
              size="sm"
              variant={period === 'month' ? 'default' : 'outline'}
              onClick={() => setPeriod('month')}
            >
              今月
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">総筋トレ回数</span>
              <span className="text-2xl font-bold text-primary">
                {stats.totalWorkouts}回
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">総筋トレ時間</span>
              <span className="text-2xl font-bold text-primary">
                {totalMinutes}分{remainingSeconds}秒
              </span>
            </div>
          </div>

          {/* 期間別統計 */}
          <Card className="p-4 bg-accent/10 border border-accent/20">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">回数</span>
                <span className="font-semibold">{periodStats.count}回</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">時間</span>
                <span className="font-semibold">
                  {Math.floor(periodStats.duration / 60)}分
                  {periodStats.duration % 60}秒
                </span>
              </div>
            </div>
          </Card>
        </div>
      </Card>

      {/* メニュー別統計 */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-foreground mb-4">メニュー別実績</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(menuLabelMap).map(([key, { label, color }]) => (
            <div
              key={key}
              className="bg-gradient-to-br from-card to-muted rounded-lg p-4 border border-border"
              style={{ borderLeftColor: color, borderLeftWidth: '4px' }}
            >
              <p className="text-sm text-muted-foreground mb-1">{label}</p>
              <p className="text-2xl font-bold text-foreground">
                {stats.menuCounts[key as keyof typeof stats.menuCounts]}回
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* グラフセクション */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 円グラフ */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">
            {period === 'week' ? '今週' : '今月'}のメニュー別時間割合
          </h3>
          {menuDurations.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={menuDurations}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}秒`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {menuDurations.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}秒`} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              データなし
            </div>
          )}
        </Card>

        {/* 棒グラフ */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">
            {period === 'week' ? '今週' : '今月'}の筋トレ時間
          </h3>
          {weeklyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                data={weeklyData}
                margin={{ top: 20, right: 30, left: 50, bottom: 100 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                <XAxis 
                  dataKey="date" 
                  angle={-45}
                  textAnchor="end"
                  height={120}
                  interval={period === 'week' ? 0 : Math.ceil(weeklyData.length / 6)}
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  label={{ value: '時間(秒)', angle: -90, position: 'insideLeft', dx: -30 }}
                  width={60}
                />
                <Tooltip formatter={(value) => `${value}秒`} />
                <Bar dataKey="duration" fill="#FF69B4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[400px] flex items-center justify-center text-muted-foreground">
              データなし
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
