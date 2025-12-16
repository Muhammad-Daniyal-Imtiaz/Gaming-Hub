"use client"

import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion"

export function FloatingBackground() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 1000], [0, 200])
  const y2 = useTransform(scrollY, [0, 1000], [0, -200])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[#0a0a0a]">
      {/* Deep Space Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/5 to-black" />

      {/* Animated Orbs */}
      <motion.div
        style={{ y: y1, x: useTransform(mouseX, [0, 1000], [0, 20]) }}
        className="absolute -top-[20%] -left-[10%] w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-40 mix-blend-screen"
      />
      <motion.div
        style={{ y: y2, x: useTransform(mouseX, [0, 1000], [0, -20]) }}
        className="absolute top-[40%] -right-[10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[100px] opacity-30 mix-blend-screen"
      />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      {/* Floating Particles */}
      {[...Array(30)].map((_, i) => (
        <Particle key={i} index={i} />
      ))}
    </div>
  )
}

function Particle({ index }: { index: number }) {
  const randomX = Math.random() * 100
  const randomY = Math.random() * 100
  const size = Math.random() * 4 + 1
  const duration = Math.random() * 20 + 10

  return (
    <motion.div
      className="absolute bg-white rounded-full opacity-20"
      style={{
        width: size,
        height: size,
        left: `${randomX}%`,
        top: `${randomY}%`,
      }}
      animate={{
        y: [0, -100, 0],
        opacity: [0.2, 0.5, 0.2],
        scale: [1, 1.5, 1],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  )
}
