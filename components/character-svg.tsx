'use client'

import { WorkoutMenuType } from '@/lib/types'

interface CharacterSVGProps {
  type: WorkoutMenuType
  level: number
  size?: number
}

export function CharacterSVG({
  type,
  level,
  size = 200,
}: CharacterSVGProps) {
  const clampedLevel = Math.min(Math.max(level, 0), 5)
  // スケール値を丸めて、ハイドレーション不一致を防ぐ
  const scale = parseFloat((0.8 + (clampedLevel * 0.04)).toFixed(2))
  // オパシティ値を丸めて、ハイドレーション不一致を防ぐ
  const opacity = parseFloat((0.6 + (clampedLevel * 0.08)).toFixed(2))

  const getCharacterColor = (type: WorkoutMenuType, level: number) => {
    const baseColors = {
      chest: { light: '#FFB6D9', dark: '#FF69B4' },
      back: { light: '#87CEEB', dark: '#4169E1' },
      legs: { light: '#DDA0DD', dark: '#9932CC' },
      cardio: { light: '#FFD700', dark: '#FFA500' },
    }

    return baseColors[type]
  }

  if (type === 'chest') {
    // パワーボム - 力強い筋肉質キャラクター
    const colors = getCharacterColor('chest', clampedLevel)
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="drop-shadow-lg"
      >
        <defs>
          <style>
            {`
              @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
              }
              .power-bomb {
                animation: pulse 2s ease-in-out infinite;
                transform-origin: center;
              }
            `}
          </style>
        </defs>

        <g className="power-bomb" style={{ transform: `scale(${scale})` }}>
          {/* 体 */}
          <rect
            x="70"
            y="80"
            width="60"
            height="70"
            rx="20"
            fill={colors.dark}
            opacity={opacity}
          />
          {/* 胸部 */}
          <ellipse cx="100" cy="100" rx="28" ry="25" fill={colors.light} />
          {/* 筋肉のラインを表現 */}
          <line
            x1="100"
            y1="90"
            x2="100"
            y2="110"
            stroke={colors.dark}
            strokeWidth="2"
            opacity="0.5"
          />

          {/* 頭 */}
          <circle cx="100" cy="50" r="25" fill={colors.dark} opacity={opacity} />
          {/* 顔 */}
          <circle cx="92" cy="45" r="3" fill="white" />
          <circle cx="108" cy="45" r="3" fill="white" />
          <path d="M 92 55 Q 100 58 108 55" stroke="white" strokeWidth="2" fill="none" />

          {/* 腕 */}
          <rect
            x="50"
            y="95"
            width="20"
            height="60"
            rx="10"
            fill={colors.dark}
            opacity={opacity}
          />
          <rect
            x="130"
            y="95"
            width="20"
            height="60"
            rx="10"
            fill={colors.dark}
            opacity={opacity}
          />

          {/* 脚 */}
          <rect
            x="75"
            y="150"
            width="15"
            height="35"
            rx="7"
            fill={colors.dark}
            opacity={opacity}
          />
          <rect
            x="110"
            y="150"
            width="15"
            height="35"
            rx="7"
            fill={colors.dark}
            opacity={opacity}
          />
        </g>
      </svg>
    )
  }

  if (type === 'back') {
    // スタミナ竜 - 包括的でパワフルなドラゴンキャラクター
    const colors = getCharacterColor('back', clampedLevel)
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="drop-shadow-lg"
      >
        <defs>
          <style>
            {`
              @keyframes breathe {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-10px); }
              }
              .dragon {
                animation: breathe 3s ease-in-out infinite;
                transform-origin: center;
              }
            `}
          </style>
        </defs>

        <g className="dragon" style={{ transform: `scale(${scale})` }}>
          {/* 体 */}
          <ellipse cx="100" cy="110" rx="35" ry="45" fill={colors.dark} opacity={opacity} />

          {/* 翼 */}
          <path
            d="M 70 100 Q 50 80 60 50 Q 70 70 75 90"
            fill={colors.light}
            opacity={opacity}
            stroke={colors.dark}
            strokeWidth="2"
          />
          <path
            d="M 130 100 Q 150 80 140 50 Q 130 70 125 90"
            fill={colors.light}
            opacity={opacity}
            stroke={colors.dark}
            strokeWidth="2"
          />

          {/* 頭 */}
          <circle cx="100" cy="50" r="22" fill={colors.dark} opacity={opacity} />

          {/* 角 */}
          <path
            d="M 85 30 Q 80 15 85 5"
            stroke={colors.dark}
            strokeWidth="3"
            fill="none"
            opacity={opacity}
          />
          <path
            d="M 115 30 Q 120 15 115 5"
            stroke={colors.dark}
            strokeWidth="3"
            fill="none"
            opacity={opacity}
          />

          {/* 顔 */}
          <circle cx="92" cy="48" r="3" fill="white" />
          <circle cx="108" cy="48" r="3" fill="white" />
          <path
            d="M 100 58 L 96 63 L 104 63"
            fill={colors.light}
          />

          {/* 脚 */}
          <rect
            x="80"
            y="155"
            width="12"
            height="30"
            rx="6"
            fill={colors.dark}
            opacity={opacity}
          />
          <rect
            x="108"
            y="155"
            width="12"
            height="30"
            rx="6"
            fill={colors.dark}
            opacity={opacity}
          />
        </g>
      </svg>
    )
  }

  if (type === 'legs') {
    // スピードウサギ - 俊敏でかわいいウサギキャラクター
    const colors = getCharacterColor('legs', clampedLevel)
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="drop-shadow-lg"
      >
        <defs>
          <style>
            {`
              @keyframes hop {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-15px); }
              }
              .rabbit {
                animation: hop 2s ease-in-out infinite;
                transform-origin: center bottom;
              }
            `}
          </style>
        </defs>

        <g className="rabbit" style={{ transform: `scale(${scale})` }}>
          {/* 体 */}
          <ellipse cx="100" cy="110" rx="30" ry="40" fill={colors.dark} opacity={opacity} />

          {/* 耳 */}
          <ellipse
            cx="85"
            cy="50"
            rx="12"
            ry="35"
            fill={colors.dark}
            opacity={opacity}
          />
          <ellipse
            cx="115"
            cy="50"
            rx="12"
            ry="35"
            fill={colors.dark}
            opacity={opacity}
          />
          {/* 耳の中 */}
          <ellipse cx="85" cy="55" rx="6" ry="25" fill={colors.light} />
          <ellipse cx="115" cy="55" rx="6" ry="25" fill={colors.light} />

          {/* 頭 */}
          <circle cx="100" cy="65" r="25" fill={colors.dark} opacity={opacity} />

          {/* 顔 */}
          <circle cx="92" cy="62" r="3" fill="white" />
          <circle cx="108" cy="62" r="3" fill="white" />
          <circle cx="100" cy="75" r="4" fill={colors.light} />

          {/* 脚 */}
          <rect
            x="75"
            y="150"
            width="18"
            height="35"
            rx="9"
            fill={colors.dark}
            opacity={opacity}
          />
          <rect
            x="107"
            y="150"
            width="18"
            height="35"
            rx="9"
            fill={colors.dark}
            opacity={opacity}
          />
        </g>
      </svg>
    )
  }

  if (type === 'cardio') {
    // ハートランナー - エネルギッシュでかわいいランナーキャラクター
    const colors = getCharacterColor('cardio', clampedLevel)
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="drop-shadow-lg"
      >
        <defs>
          <style>
            {`
              @keyframes run {
                0%, 100% { transform: translateX(-5px); }
                50% { transform: translateX(5px); }
              }
              .runner {
                animation: run 1.5s ease-in-out infinite;
                transform-origin: center;
              }
              @keyframes glow {
                0%, 100% { opacity: 0.6; }
                50% { opacity: 1; }
              }
              .glow {
                animation: glow 2s ease-in-out infinite;
              }
            `}
          </style>
        </defs>

        <g className="runner" style={{ transform: `scale(${scale})` }}>
          {/* グロー効果 */}
          <circle
            cx="100"
            cy="100"
            r="60"
            fill={colors.light}
            opacity="0.2"
            className="glow"
          />

          {/* 体 */}
          <ellipse cx="100" cy="105" rx="28" ry="38" fill={colors.dark} opacity={opacity} />

          {/* 頭 */}
          <circle cx="100" cy="50" r="20" fill={colors.dark} opacity={opacity} />

          {/* ハート模様 */}
          <path
            d="M 100 85 L 90 75 Q 85 70 85 65 Q 85 60 90 60 Q 95 60 100 65 Q 105 60 110 60 Q 115 60 115 65 Q 115 70 110 75 Z"
            fill={colors.light}
            opacity={opacity}
          />

          {/* 顔 */}
          <circle cx="93" cy="48" r="2.5" fill="white" />
          <circle cx="107" cy="48" r="2.5" fill="white" />
          <path d="M 98 55 Q 100 57 102 55" stroke="white" strokeWidth="1.5" fill="none" />

          {/* 脚 */}
          <rect
            x="82"
            y="145"
            width="12"
            height="32"
            rx="6"
            fill={colors.dark}
            opacity={opacity}
          />
          <rect
            x="106"
            y="145"
            width="12"
            height="32"
            rx="6"
            fill={colors.dark}
            opacity={opacity}
          />
        </g>
      </svg>
    )
  }

  return null
}
