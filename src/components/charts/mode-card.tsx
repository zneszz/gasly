"use client"

import type { ReactNode } from "react"

export default function ModeCard({
                                     title = "MODO",
                                     subtitle = "Agitação",
                                     active = false,
                                     onSelect = () => {},
                                     icon = null,
                                     accent = "default",
                                 }: {
    title?: string
    subtitle?: string
    active?: boolean
    onSelect?: () => void
    icon?: ReactNode
    accent?: "default" | "high" | "heat"
}) {
    const ring =
        accent === "high" ? "ring-2 ring-[#ff7b2f]/50" : accent === "heat" ? "ring-2 ring-[#f97316]/50" : active ? "ring-2 ring-white/10" : ""

    return (
        <div
            className={[
                "relative grid gap-2 rounded-lg border border-white/10 bg-[#0b1420] p-3 transition-colors",
                active ? ring : "hover:bg-[#0e1a28]",
            ].join(" ")}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-white/60">
                    <span>{subtitle}</span>
                    {icon}
                </div>
                <div
                    className={[
                        "h-2 w-2 rounded-full",
                        active ? "bg-[#15a24a]" : accent === "high" || accent === "heat" ? "bg-[#ff5540]" : "bg-white/30",
                    ].join(" ")}
                    aria-hidden
                />
            </div>
            <div className="text-sm font-semibold">{title}</div>
            <div className="mt-1 grid grid-cols-2 gap-3 text-xs text-white/60">
                <div className="space-y-0.5">
                    <div>Pressão</div>
                    <div className="text-lg font-bold text-white">0.0</div>
                </div>
                <div className="space-y-0.5">
                    <div>Velocidade</div>
                    <div className="text-lg font-bold text-white">0.0</div>
                </div>
            </div>
            <button
                type="button"
                onClick={onSelect}
                className={[
                    "mt-1 inline-flex h-8 items-center rounded-md px-3 text-sm font-medium",
                    active ? "bg-[#15a24a] hover:bg-[#129042] text-white" : "bg-[#1f2a37] hover:bg-[#233041] text-white",
                ].join(" ")}
            >
                {active ? "Selecionado" : "Selecionar"}
            </button>
        </div>
    )
}
