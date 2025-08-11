"use client"

export default function PumpCard({
                                     name = "Bomba",
                                     status = "NÃO SELECIONADA",
                                     selected = false,
                                     onToggle = () => {},
                                 }: {
    name?: string
    status?: string
    selected?: boolean
    onToggle?: () => void
}) {
    return (
        <div
            className={[
                "grid gap-2 rounded-lg border border-white/10 bg-[#0b1420] p-3",
                selected ? "ring-2 ring-[#15a24a]/40" : "",
            ].join(" ")}
        >
            <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">{name}</div>
                <div className={["h-2 w-2 rounded-full", selected ? "bg-[#15a24a]" : "bg-[#ef4444]"].join(" ")} aria-hidden />
            </div>
            <div className={["text-xs", selected ? "text-[#15a24a]" : "text-[#ef6a5a]"].join(" ")}>{status}</div>
            <button
                type="button"
                onClick={onToggle}
                className={[
                    "inline-flex h-8 items-center rounded-md px-3 text-sm font-medium",
                    selected ? "bg-[#15a24a] hover:bg-[#129042] text-white" : "bg-[#1f2a37] hover:bg-[#233041] text-white",
                ].join(" ")}
            >
                {selected ? "Selecionada" : "Selecionar"}
            </button>
        </div>
    )
}
