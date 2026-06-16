"use client"

import { useEffect, useRef, HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

interface OrbProps extends HTMLAttributes<HTMLDivElement> {
  volumeMode?: "auto" | "manual"
  getInputVolume?: () => number
  getOutputVolume?: () => number
}

export function Orb({
  className,
  volumeMode = "auto",
  getInputVolume,
  getOutputVolume,
  ...props
}: OrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let t = 0

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      const cx = w / 2
      const cy = h / 2

      const input = volumeMode === "manual" && getInputVolume ? getInputVolume() : 0
      const output = volumeMode === "manual" && getOutputVolume ? getOutputVolume() : 0
      const energy = Math.max(input, output)

      ctx.clearRect(0, 0, w, h)

      const baseRadius = Math.min(w, h) * 0.38
      const pulse = 1 + energy * 0.18

      // Outer glow
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseRadius * pulse * 1.4)
      glow.addColorStop(0, `rgba(162, 89, 255, ${0.18 + energy * 0.25})`)
      glow.addColorStop(0.5, `rgba(24, 160, 251, ${0.08 + energy * 0.1})`)
      glow.addColorStop(1, "rgba(0,0,0,0)")
      ctx.beginPath()
      ctx.arc(cx, cy, baseRadius * pulse * 1.4, 0, Math.PI * 2)
      ctx.fillStyle = glow
      ctx.fill()

      // Blob body
      ctx.beginPath()
      const points = 7
      const angleStep = (Math.PI * 2) / points
      for (let i = 0; i <= points; i++) {
        const angle = i * angleStep + t * 0.4
        const wobble = 1 + Math.sin(t * 1.8 + i * 2.1) * (0.06 + energy * 0.12)
        const r = baseRadius * pulse * wobble
        const x = cx + Math.cos(angle) * r
        const y = cy + Math.sin(angle) * r
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()

      const grad = ctx.createRadialGradient(cx - baseRadius * 0.2, cy - baseRadius * 0.2, 0, cx, cy, baseRadius * pulse)
      grad.addColorStop(0, `rgba(196, 130, 252, ${0.9 + energy * 0.1})`)
      grad.addColorStop(0.45, `rgba(162, 89, 255, ${0.85})`)
      grad.addColorStop(0.75, `rgba(24, 160, 251, ${0.75})`)
      grad.addColorStop(1, `rgba(234, 90, 255, ${0.65})`)
      ctx.fillStyle = grad
      ctx.fill()

      // Specular highlight
      const shine = ctx.createRadialGradient(
        cx - baseRadius * 0.28, cy - baseRadius * 0.28, 0,
        cx - baseRadius * 0.28, cy - baseRadius * 0.28, baseRadius * 0.55
      )
      shine.addColorStop(0, "rgba(255,255,255,0.28)")
      shine.addColorStop(1, "rgba(255,255,255,0)")
      ctx.fillStyle = shine
      ctx.fill()

      t += 0.018
      frameRef.current = requestAnimationFrame(draw)
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      canvas.width = parent.clientWidth
      canvas.height = parent.clientHeight
    }

    const ro = new ResizeObserver(resize)
    if (canvas.parentElement) ro.observe(canvas.parentElement)
    resize()
    draw()

    return () => {
      ro.disconnect()
      cancelAnimationFrame(frameRef.current)
    }
  }, [volumeMode, getInputVolume, getOutputVolume])

  return (
    <div className={cn("relative", className)} {...props}>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  )
}
