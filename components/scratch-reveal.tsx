"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

export function ScratchReveal({
  onRevealed,
  children,
}: {
  onRevealed?: () => void
  children?: React.ReactNode
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [revealed, setRevealed] = useState(false)
  const [progress, setProgress] = useState(0)
  const isDrawing = useRef(false)
  const lastPos = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const setup = () => {
      const rect = wrap.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.floor(rect.width * dpr)
      canvas.height = Math.floor(rect.height * dpr)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Paint the cover
      const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height)
      grad.addColorStop(0, "#1a140a")
      grad.addColorStop(0.5, "#0f0a05")
      grad.addColorStop(1, "#1a140a")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, rect.width, rect.height)

      // Subtle noise
      ctx.fillStyle = "rgba(212, 175, 55, 0.04)"
      for (let i = 0; i < 60; i++) {
        ctx.beginPath()
        ctx.arc(Math.random() * rect.width, Math.random() * rect.height, Math.random() * 1.5, 0, Math.PI * 2)
        ctx.fill()
      }

      // Border-ish vignette dots
      ctx.fillStyle = "rgba(245, 215, 122, 0.6)"
      const cx = rect.width / 2
      const cy = rect.height / 2

      // Title
      ctx.textAlign = "center"

      ctx.fillStyle = "#e6c66a"
      ctx.font = `600 11px system-ui, sans-serif`
      ctx.fillText("S C R A T C H   H E R E", cx, cy - 24)

      ctx.font = `italic 22px Georgia, serif`
      ctx.fillStyle = "#f4e4b8"
      ctx.fillText("A surprise from your students", cx, cy + 8)

      ctx.font = `400 11px system-ui, sans-serif`
      ctx.fillStyle = "rgba(245, 215, 122, 0.6)"
      ctx.fillText("drag across the card to reveal", cx, cy + 36)

      // Decorative corner marks
      ctx.strokeStyle = "rgba(212, 175, 55, 0.35)"
      ctx.lineWidth = 1
      const m = 18
      const corners: [number, number][] = [
        [m, m],
        [rect.width - m, m],
        [m, rect.height - m],
        [rect.width - m, rect.height - m],
      ]
      corners.forEach(([x, y]) => {
        ctx.beginPath()
        const dx = x < rect.width / 2 ? 14 : -14
        const dy = y < rect.height / 2 ? 14 : -14
        ctx.moveTo(x, y + dy)
        ctx.lineTo(x, y)
        ctx.lineTo(x + dx, y)
        ctx.stroke()
      })
    }

    setup()
    const ro = new ResizeObserver(setup)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [])

  const getPos = (e: React.PointerEvent) => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  const drawAt = (x: number, y: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.globalCompositeOperation = "destination-out"
    ctx.lineWidth = 60
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    if (lastPos.current) {
      ctx.beginPath()
      ctx.moveTo(lastPos.current.x, lastPos.current.y)
      ctx.lineTo(x, y)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(x, y, 30, 0, Math.PI * 2)
    ctx.fill()
    lastPos.current = { x, y }
  }

  const computeProgress = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (canvas.width === 0 || canvas.height === 0) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    try {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
      let cleared = 0
      let total = 0
      for (let i = 3; i < data.length; i += 4 * 200) {
        total++
        if (data[i] < 50) cleared++
      }
      const p = total > 0 ? cleared / total : 0
      setProgress(p)
      if (p > 0.5 && !revealed) {
        setRevealed(true)
        onRevealed?.()
        // Fade out the canvas overlay
        const c = canvasRef.current
        if (c) {
          c.style.transition = "opacity 1s ease"
          c.style.opacity = "0"
        }
      }
    } catch {
      // ignore intermittent canvas errors
    }
  }

  const onDown = (e: React.PointerEvent) => {
    if (revealed) return
    isDrawing.current = true
    const { x, y } = getPos(e)
    lastPos.current = { x, y }
    drawAt(x, y)
  }
  const onMove = (e: React.PointerEvent) => {
    if (!isDrawing.current || revealed) return
    const { x, y } = getPos(e)
    drawAt(x, y)
    if (Math.random() < 0.08) computeProgress()
  }
  const onUp = () => {
    isDrawing.current = false
    lastPos.current = null
    computeProgress()
  }

  return (
    <div
      ref={wrapRef}
      className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-3xl overflow-hidden border border-amber-300/20 bg-gradient-to-b from-zinc-950 to-black"
    >
      {/* Reveal layer */}
      <div className="absolute inset-0 flex items-center justify-center p-8">{children}</div>

      {/* Scratch overlay */}
      <canvas
        ref={canvasRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onPointerCancel={onUp}
        className="absolute inset-0 w-full h-full touch-none cursor-grab active:cursor-grabbing"
        style={{ touchAction: "none" }}
      />

      {/* Progress hint */}
      {!revealed && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-amber-200/40 pointer-events-none">
          {Math.round(progress * 100)}%
        </div>
      )}
    </div>
  )
}
