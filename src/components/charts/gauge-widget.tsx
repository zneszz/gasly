"use client"

import { useMemo } from "react"

export default function GaugeWidget({ value = 35 }: { value?: number }) {
    // Clamp 0-100
    const v = Math.max(0, Math.min(100, value))
    const angle = useMemo(() => -120 + (v / 100) * 240, [v]) // -120deg to +120deg

    const ticks = new Array(13).fill(0).map((_, i) => {
        const a = -120 + (i / 12) * 240
        return a
    })

    return (
        <div className="mx-auto grid h-64 w-64 place-items-center rounded-full bg-[#0b1420] ring-1 ring-white/10">
            <svg viewBox="-140 -140 280 280" className="h-56 w-56">
                {/* Outer ring */}
                <circle cx="0" cy="0" r="120" fill="#0b1420" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                {/* Ticks */}
                {ticks.map((a, i) => {
                    const rad = (a * Math.PI) / 180
                    const x1 = Math.cos(rad) * 90
                    const y1 = Math.sin(rad) * 90
                    const x2 = Math.cos(rad) * 110
                    const y2 = Math.sin(rad) * 110
                    return (
                        <line
                            key={i}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="rgba(255,255,255,0.6)"
                            strokeWidth={i % 3 === 0 ? 3 : 1}
                        />
                    )
                })}
                {/* Needle */}
                <g transform={`rotate(${angle})`}>
                    <line x1="0" y1="0" x2="75" y2="0" stroke="#ff7b2f" strokeWidth="4" />
                    <circle cx="0" cy="0" r="6" fill="#ff7b2f" />
                </g>
                {/* Center label */}
                <text x="0" y="20" textAnchor="middle" fontSize="28" fill="white" fontWeight={700}>
                    {String(Math.round(v)).padStart(2, "0")}
                </text>
            </svg>
        </div>
    )
}
