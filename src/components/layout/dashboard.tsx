"use client"

import Image from "next/image"
import { Play, Pause, RotateCcw, Circle, Gauge, Activity, Droplets, Flame } from 'lucide-react'
import ModeCard from "../charts/mode-card"
import PumpCard from "../charts/pump-card"
import GaugeWidget from "../charts/gauge-widget"
import { useEffect, useMemo, useState } from "react"
import {Header} from "@/components/layout/header";

type HistoryItem = {
    id: string
    startedAt: string
    durationMin: string
}

export default function Dashboard() {
    const [activeMode, setActiveMode] = useState<string>("none")
    const [pumps, setPumps] = useState<Record<string, boolean>>({
        b1: false,
        b2: false,
        b3: false,
    })
    const [timerMs, setTimerMs] = useState(0)
    const [running, setRunning] = useState(false)
    const [history, setHistory] = useState<HistoryItem[]>([
        { id: "h3", startedAt: "22/07/2025 às 19:10:30", durationMin: "03:00" },
        { id: "h2", startedAt: "22/07/2025 às 12:18:30", durationMin: "05:10" },
        { id: "h1", startedAt: "22/07/2025 às 12:18:30", durationMin: "05:10" },
    ])

    useEffect(() => {
        if (!running) return
        const start = performance.now() - timerMs
        let raf = 0
        const tick = (t: number) => {
            setTimerMs(t - start)
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [running])

    const hours = Math.floor(timerMs / 3_600_000)
    const minutes = Math.floor((timerMs % 3_600_000) / 60_000)
    const seconds = Math.floor((timerMs % 60_000) / 1000)
    const progressVal = Math.min(100, (timerMs % 60_000) / 600)

    const activeCount = useMemo(() => Object.values(pumps).filter(Boolean).length, [pumps])

    function togglePump(key: keyof typeof pumps) {
        setPumps((prev) => ({ ...prev, [key]: !prev[key] }))
    }

    function startTimer() {
        if (!running) {
            setRunning(true)
            setHistory((h) => [
                { id: crypto.randomUUID(), startedAt: new Date().toLocaleString("pt-BR"), durationMin: "—" },
                ...h,
            ])
        }
    }
    function pauseTimer() {
        setRunning(false)
    }
    function resetTimer() {
        setRunning(false)
        setTimerMs(0)
    }

    return (
        <div className="mx-auto max-w-[1300px] px-4 py-4 md:py-6 text-white">
            {/* Topbar */}
            <Header
                title={{
                    line1: "Sistema de Injeção de Gás Inerte",
                    line2: "Painel de Controle Industrial",
                }}
                img="public/images/logo.png"
                companyImg="public/images/logo.png"
            />
            <hr className="my-4 border-white/10" />

            {/* Main grid */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
                {/* Left column */}
                <div className="space-y-4">
                    {/* Operation modes */}
                    <section className="rounded-xl border border-white/10 bg-[#0c1622]">
                        <header className="flex flex-col gap-1 p-4">
                            <div className="flex items-center gap-2">
                                <div className="rounded-md bg-[#1f2a37] p-1.5">
                                    <Activity className="h-4 w-4 text-[#ff7b2f]" />
                                </div>
                                <h2 className="text-lg font-semibold">Selecione o modo de operação do sistema</h2>
                            </div>
                            <p className="text-xs text-white/60">Ative um dos modos de agitação da operação</p>
                        </header>
                        <div className="grid gap-3 p-4 pt-0 md:grid-cols-2 lg:grid-cols-4">
                            <ModeCard
                                title="SEM AGITAÇÃO"
                                subtitle="Agitação"
                                active={activeMode === "none"}
                                onSelect={() => setActiveMode("none")}
                                icon={<Droplets className="h-4 w-4 opacity-70" />}
                            />
                            <ModeCard
                                title="MANTENDO"
                                subtitle="Agitação"
                                active={activeMode === "keep"}
                                onSelect={() => setActiveMode("keep")}
                                icon={<Droplets className="h-4 w-4 opacity-70" />}
                            />
                            <ModeCard
                                title="ALTA (MÁXIMA)"
                                subtitle="Agitação"
                                active={activeMode === "high"}
                                onSelect={() => setActiveMode("high")}
                                icon={<Droplets className="h-4 w-4 opacity-70" />}
                                accent="high"
                            />
                            <ModeCard
                                title="AQUECIMENTO"
                                subtitle="Agitação"
                                active={activeMode === "heat"}
                                onSelect={() => setActiveMode("heat")}
                                icon={<Flame className="h-4 w-4 opacity-70" />}
                                accent="heat"
                            />
                        </div>
                    </section>

                    {/* Pump control */}
                    <section className="rounded-xl border border-white/10 bg-[#0c1622]">
                        <header className="flex flex-col gap-1 p-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="rounded-md bg-[#1f2a37] p-1.5">
                                        <Gauge className="h-4 w-4 text-[#ff7b2f]" />
                                    </div>
                                    <h2 className="text-lg font-semibold">Controle de bombas</h2>
                                </div>
                                <div className="text-xs text-white/60">
                                    <span className="font-semibold">{String(activeCount).padStart(2, "0")}</span> Bombas ativas
                                </div>
                            </div>
                            <p className="text-xs text-white/60">Ligue ou desligue as bombas de forma individual ou conjunta</p>
                        </header>
                        <div className="grid gap-3 p-4 pt-0 md:grid-cols-2 lg:grid-cols-3">
                            <PumpCard
                                name="Bomba 01"
                                selected={pumps.b1}
                                onToggle={() => togglePump("b1")}
                                status={!pumps.b1 ? "NÃO SELECIONADA" : "ATIVA"}
                            />
                            <PumpCard
                                name="Bomba 02"
                                selected={pumps.b2}
                                onToggle={() => togglePump("b2")}
                                status={!pumps.b2 ? "NÃO SELECIONADA" : "ATIVA"}
                            />
                            <PumpCard
                                name="Bomba 03"
                                selected={pumps.b3}
                                onToggle={() => togglePump("b3")}
                                status={!pumps.b3 ? "NÃO SELECIONADA" : "ATIVA"}
                            />
                        </div>
                    </section>

                    {/* Time control */}
                    <section className="rounded-xl border border-white/10 bg-[#0c1622]">
                        <header className="flex flex-col gap-1 p-4">
                            <div className="flex items-center gap-2">
                                <div className="rounded-md bg-[#1f2a37] p-1.5">
                                    <Activity className="h-4 w-4 text-[#ff7b2f]" />
                                </div>
                                <h2 className="text-lg font-semibold">Controle de tempo</h2>
                            </div>
                            <p className="text-xs text-white/60">Timer para controle do processo</p>
                        </header>

                        <div className="grid gap-4 p-4 pt-0 lg:grid-cols-[1.4fr_1fr]">
                            <div className="space-y-4">
                                <div className="rounded-lg border border-white/10 bg-[#0b1420] p-4 text-center">
                                    <div className="flex items-center justify-center gap-2 text-5xl font-bold tabular-nums sm:text-6xl">
                                        <span>{String(hours).padStart(2, "0")}</span>
                                        <span>:</span>
                                        <span>{String(minutes).padStart(2, "0")}</span>
                                        <span>:</span>
                                        <span>{String(seconds).padStart(2, "0")}</span>
                                    </div>
                                    <p className="mt-2 text-xs text-white/60">Parado · Tempo configurado para 00:00:00</p>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-xs text-white/60">
                                        <span>Início</span>
                                        <span>Fim</span>
                                    </div>
                                    <div className="h-2 w-full rounded bg-white/10">
                                        <div
                                            className="h-2 rounded bg-[#15a24a]"
                                            style={{ width: `${progressVal}%` }}
                                            aria-valuemin={0}
                                            aria-valuemax={100}
                                            aria-valuenow={Math.round(progressVal)}
                                            role="progressbar"
                                        />
                                    </div>
                                    <div className="text-xs text-white/60">{Math.round(progressVal)}%</div>
                                </div>

                                <div className="grid grid-cols-3 items-end gap-3 sm:grid-cols-5">
                                    <div className="col-span-3 flex items-center gap-2 sm:col-span-2">
                                        <button
                                            type="button"
                                            onClick={running ? pauseTimer : startTimer}
                                            className="inline-flex h-9 items-center gap-2 rounded-md bg-[#15a24a] px-3 text-sm font-medium text-white hover:bg-[#129042]"
                                        >
                                            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                                            {running ? "Pausar" : "Iniciar"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={resetTimer}
                                            className="inline-flex h-9 items-center gap-2 rounded-md bg-[#1f2a37] px-3 text-sm font-medium text-white hover:bg-[#233041]"
                                        >
                                            <RotateCcw className="h-4 w-4" />
                                            Reiniciar
                                        </button>
                                    </div>

                                    <div className="col-span-3 grid grid-cols-3 gap-2 sm:col-span-3">
                                        <NumberField label="Horas" />
                                        <NumberField label="Minutos" />
                                        <NumberField label="Segundos" />
                                    </div>
                                </div>
                            </div>

                            {/* History */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold">Histórico</h3>
                                    <span className="rounded-full bg-[#1f2a37] px-2 py-0.5 text-xs text-white">{history.length}</span>
                                </div>
                                <div className="space-y-3">
                                    {history.map((item) => (
                                        <div
                                            key={item.id}
                                            className="rounded-md border border-white/10 bg-[#0b1420] p-3 text-sm text-white/80"
                                        >
                                            <div className="font-medium">Operação iniciada por:</div>
                                            <div className="text-white/60">123654789 {item.startedAt}</div>
                                            <div className="mt-1">
                                                <span className="text-white/60">Duração de:</span>{" "}
                                                <span className="font-semibold">{item.durationMin} Minutos</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Right column */}
                <div className="space-y-4">
                    {/* Pump status */}
                    <section className="rounded-xl border border-white/10 bg-[#0c1622]">
                        <header className="p-4 pb-3">
                            <h2 className="text-lg font-semibold">Status das bombas</h2>
                            <p className="text-xs text-white/60">Monitoramento em tempo real</p>
                        </header>
                        <div className="grid grid-cols-1 gap-3 p-4 pt-0 sm:grid-cols-3">
                            <StatBox label="Pressão atual" value="0.0" unit="Psi" />
                            <StatBox label="Bombas ativas" value={`${activeCount}/3`} unit="" />
                            <StatBox label="Tempo total ativo" value="00:00" unit="min" />
                        </div>
                    </section>

                    {/* Agitation analysis */}
                    <section className="rounded-xl border border-white/10 bg-[#0c1622]">
                        <header className="p-4 pb-3">
                            <h2 className="text-lg font-semibold">Análise de Agitação</h2>
                            <p className="text-xs text-white/60">Medição das agitações geradas pelo fluxo do gás</p>
                        </header>
                        <div className="p-4 pt-0">
                            <GaugeWidget
                                value={activeMode === "high" ? 82 : activeMode === "keep" ? 45 : activeMode === "heat" ? 60 : 20}
                            />
                            <div className="mt-4 flex flex-wrap gap-2">
                                {["Agitação", "Temperatura", "Corrente", "RPM"].map((t) => (
                                    <span
                                        key={t}
                                        className="inline-flex items-center rounded-md bg-[#1f2a37] px-2 py-1 text-xs text-white"
                                    >
                    {t}
                  </span>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Inverter data */}
                    <section className="rounded-xl border border-white/10 bg-[#0c1622]">
                        <header className="p-4 pb-3">
                            <h2 className="text-lg font-semibold">Dados do Inversor</h2>
                            <p className="text-xs text-white/60">Parâmetros do Inversor de Frequência</p>
                        </header>
                        <div className="space-y-6 p-4 pt-0">
                            <div className="grid grid-cols-3 gap-3">
                                <Metric label="Motores" value="000" unit="rpm" />
                                <Metric label="Corrente" value="00.0" unit="A" />
                                <Metric label="Frequência" value="00" unit="Hz" />
                            </div>
                            <div className="rounded-md border border-white/10 bg-[#0b1420] p-3">
                                <div className="text-xs text-white/60">Temperatura</div>
                                <div className="mt-1 flex items-end justify-between">
                                    <div className="text-3xl font-bold">10°</div>
                                    <div className="text-xs text-white/60">Umidade</div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Bottom status bar */}
            <div className="mt-4 rounded-md border border-white/10 bg-[#0b1420] px-3 py-2 text-center text-sm font-semibold tracking-widest text-white/80">
                INOPERANTE
            </div>
        </div>
    )
}

function StatBox({ label, value, unit }: { label: string; value: string; unit: string }) {
    return (
        <div className="rounded-md border border-white/10 bg-[#0b1420] p-3">
            <div className="text-xs text-white/60">{label}</div>
            <div className="mt-1 flex items-end gap-1">
                <div className="text-3xl font-bold leading-none">{value}</div>
                {unit ? <div className="pb-1 text-xs text-white/60">{unit}</div> : null}
            </div>
        </div>
    )
}

function Metric({ label, value, unit }: { label: string; value: string; unit: string }) {
    return (
        <div className="rounded-md border border-white/10 bg-[#0b1420] p-3">
            <div className="text-xs text-white/60">{label}</div>
            <div className="mt-1 flex items-end gap-1">
                <div className="text-3xl font-bold leading-none tabular-nums">{value}</div>
                <div className="pb-1 text-xs text-white/60">{unit}</div>
            </div>
        </div>
    )
}

function NumberField({ label }: { label: string }) {
    return (
        <div className="space-y-1">
            <label className="text-xs text-white/70">{label}</label>
            <div className="flex items-center rounded-md border border-white/10 bg-[#0b1420]">
                <input
                    defaultValue="00"
                    className="w-full border-0 bg-transparent px-2 py-1 text-center text-lg font-semibold outline-none ring-0 focus:outline-none focus:ring-0"
                    aria-label={label}
                />
            </div>
        </div>
    )
}
