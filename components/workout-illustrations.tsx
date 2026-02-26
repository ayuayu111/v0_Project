'use client'

import React from 'react'

// 腕立て伏せのイラスト
export function PushupIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-auto">
      <defs>
        <style>{`
          @keyframes pushup {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(15px); }
          }
          .pushup-body { animation: pushup 1.5s ease-in-out infinite; }
        `}</style>
      </defs>
      
      {/* 地面 */}
      <rect x="20" y="160" width="160" height="8" fill="#d4a574" rx="2"/>
      
      {/* 体（アニメーション） */}
      <g className="pushup-body">
        {/* 頭 */}
        <circle cx="100" cy="70" r="12" fill="#fdbcb4"/>
        
        {/* 目 */}
        <circle cx="97" cy="68" r="2" fill="#333"/>
        <circle cx="103" cy="68" r="2" fill="#333"/>
        
        {/* 口 */}
        <path d="M 97 72 Q 100 74 103 72" stroke="#333" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        
        {/* 胴体 */}
        <rect x="85" y="82" width="30" height="40" fill="#ffc0cb" rx="5"/>
        
        {/* 腕 */}
        <rect x="60" y="85" width="25" height="12" fill="#fdbcb4" rx="6"/>
        <rect x="115" y="85" width="25" height="12" fill="#fdbcb4" rx="6"/>
        
        {/* 手 */}
        <circle cx="60" cy="91" r="6" fill="#fdbcb4"/>
        <circle cx="140" cy="91" r="6" fill="#fdbcb4"/>
        
        {/* 脚 */}
        <rect x="80" y="122" width="40" height="12" fill="#a0d8ff" rx="6"/>
        
        {/* 足 */}
        <circle cx="85" cy="134" r="6" fill="#fdbcb4"/>
        <circle cx="115" cy="134" r="6" fill="#fdbcb4"/>
      </g>
      
      {/* 矢印 */}
      <g opacity="0.6">
        <line x1="170" y1="100" x2="170" y2="140" stroke="#999" strokeWidth="2" markerEnd="url(#arrowhead)"/>
        <polygon points="170,145 167,140 173,140" fill="#999"/>
      </g>
    </svg>
  )
}

// スーパーマン（背中トレ）のイラスト
export function SupermanIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-auto">
      <defs>
        <style>{`
          @keyframes superman {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
          }
          .superman-body { animation: superman 1.5s ease-in-out infinite; }
        `}</style>
      </defs>
      
      {/* 地面 */}
      <rect x="20" y="160" width="160" height="8" fill="#d4a574" rx="2"/>
      
      {/* 体（アニメーション） */}
      <g className="superman-body">
        {/* 頭 */}
        <circle cx="100" cy="85" r="12" fill="#fdbcb4"/>
        
        {/* 目 */}
        <circle cx="97" cy="83" r="2" fill="#333"/>
        <circle cx="103" cy="83" r="2" fill="#333"/>
        
        {/* 口 */}
        <path d="M 97 87 Q 100 89 103 87" stroke="#333" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        
        {/* 胴体（横向き） */}
        <rect x="70" y="100" width="60" height="20" fill="#ffc0cb" rx="4"/>
        
        {/* 腕（伸ばした状態） */}
        <g transform="rotate(-15 85 110)">
          <rect x="55" y="105" width="30" height="10" fill="#fdbcb4" rx="5"/>
          <circle cx="55" cy="110" r="5" fill="#fdbcb4"/>
        </g>
        <g transform="rotate(15 115 110)">
          <rect x="115" y="105" width="30" height="10" fill="#fdbcb4" rx="5"/>
          <circle cx="145" cy="110" r="5" fill="#fdbcb4"/>
        </g>
        
        {/* 脚（伸ばした状態） */}
        <g transform="rotate(-15 85 120)">
          <rect x="65" y="115" width="35" height="10" fill="#a0d8ff" rx="5"/>
          <circle cx="65" cy="120" r="5" fill="#fdbcb4"/>
        </g>
        <g transform="rotate(15 115 120)">
          <rect x="100" y="115" width="35" height="10" fill="#a0d8ff" rx="5"/>
          <circle cx="135" cy="120" r="5" fill="#fdbcb4"/>
        </g>
      </g>
    </svg>
  )
}

// スクワットのイラスト
export function SquatIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-auto">
      <defs>
        <style>{`
          @keyframes squat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(20px); }
          }
          .squat-body { animation: squat 1.5s ease-in-out infinite; }
        `}</style>
      </defs>
      
      {/* 地面 */}
      <rect x="20" y="160" width="160" height="8" fill="#d4a574" rx="2"/>
      
      {/* 体（アニメーション） */}
      <g className="squat-body">
        {/* 頭 */}
        <circle cx="100" cy="75" r="12" fill="#fdbcb4"/>
        
        {/* 目 */}
        <circle cx="97" cy="73" r="2" fill="#333"/>
        <circle cx="103" cy="73" r="2" fill="#333"/>
        
        {/* 口 */}
        <path d="M 97 77 Q 100 79 103 77" stroke="#333" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        
        {/* 胴体 */}
        <rect x="85" y="87" width="30" height="35" fill="#ffc0cb" rx="5"/>
        
        {/* 腕 */}
        <rect x="60" y="95" width="25" height="12" fill="#fdbcb4" rx="6"/>
        <rect x="115" y="95" width="25" height="12" fill="#fdbcb4" rx="6"/>
        
        {/* 手 */}
        <circle cx="60" cy="101" r="6" fill="#fdbcb4"/>
        <circle cx="140" cy="101" r="6" fill="#fdbcb4"/>
        
        {/* 脚（曲げた状態） */}
        <rect x="80" y="122" width="40" height="15" fill="#a0d8ff" rx="7" transform="rotate(-10 100 122)"/>
        
        {/* 足 */}
        <circle cx="85" cy="145" r="6" fill="#fdbcb4"/>
        <circle cx="115" cy="145" r="6" fill="#fdbcb4"/>
      </g>
    </svg>
  )
}

// 有酸素運動（ジャンプ）のイラスト
export function CardioIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-auto">
      <defs>
        <style>{`
          @keyframes jump {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-25px); }
          }
          .cardio-body { animation: jump 1s ease-in-out infinite; }
        `}</style>
      </defs>
      
      {/* 地面 */}
      <rect x="20" y="160" width="160" height="8" fill="#d4a574" rx="2"/>
      
      {/* 体（アニメーション） */}
      <g className="cardio-body">
        {/* 頭 */}
        <circle cx="100" cy="70" r="12" fill="#fdbcb4"/>
        
        {/* 笑顔 */}
        <circle cx="97" cy="68" r="2" fill="#333"/>
        <circle cx="103" cy="68" r="2" fill="#333"/>
        <path d="M 97 72 Q 100 74 103 72" stroke="#333" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        
        {/* ハート（元気を示す） */}
        <g>
          <path d="M 65 55 Q 60 50 55 55 Q 55 60 65 68 Q 75 60 75 55 Q 70 50 65 55" fill="#ff6b6b"/>
          <path d="M 135 55 Q 130 50 125 55 Q 125 60 135 68 Q 145 60 145 55 Q 140 50 135 55" fill="#ff6b6b"/>
        </g>
        
        {/* 胴体 */}
        <rect x="85" y="82" width="30" height="35" fill="#ffc0cb" rx="5"/>
        
        {/* 腕（上げた状態） */}
        <g transform="rotate(-30 70 92)">
          <rect x="50" y="87" width="20" height="10" fill="#fdbcb4" rx="5"/>
          <circle cx="50" cy="92" r="5" fill="#fdbcb4"/>
        </g>
        <g transform="rotate(30 130 92)">
          <rect x="130" y="87" width="20" height="10" fill="#fdbcb4" rx="5"/>
          <circle cx="150" cy="92" r="5" fill="#fdbcb4"/>
        </g>
        
        {/* 脚 */}
        <rect x="80" y="117" width="40" height="12" fill="#a0d8ff" rx="6"/>
        
        {/* 足 */}
        <circle cx="85" cy="129" r="6" fill="#fdbcb4"/>
        <circle cx="115" cy="129" r="6" fill="#fdbcb4"/>
      </g>
    </svg>
  )
}
