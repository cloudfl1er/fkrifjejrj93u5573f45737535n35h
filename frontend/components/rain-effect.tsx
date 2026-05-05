"use client"

import { useEffect, useRef } from "react"
import { useSettings } from "@/lib/settings"
import { usePathname } from "next/navigation"

interface Particle {
  x: number
  y: number
  speed: number
  opacity: number
}

interface Coin extends Particle {
  size: number
  rotation: number
  rotationSpeed: number
  wobble: number
  wobbleSpeed: number
  type: "gold" | "silver"
}

interface BinaryChar extends Particle {
  char: string
  size: number
  trail: string[]
}

export function RainEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { effectsEnabled, isDarkTheme } = useSettings()
  const pathname = usePathname()
  
  const isWalletPage = pathname === "/wallet"

  useEffect(() => {
    if (!effectsEnabled) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let coins: Coin[] = []
    let binaryChars: BinaryChar[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    // Coin functions for wallet page
    const createCoin = (startY?: number): Coin => ({
      x: Math.random() * canvas.width,
      y: startY ?? Math.random() * canvas.height * -1 - 50,
      size: Math.random() * 12 + 8,
      speed: Math.random() * 1 + 0.5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.05,
      opacity: Math.random() * 0.4 + 0.2,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
      type: Math.random() > 0.3 ? "gold" : "silver"
    })

    const drawCoin = (coin: Coin) => {
      ctx.save()
      ctx.translate(coin.x + Math.sin(coin.wobble) * 20, coin.y)
      ctx.rotate(coin.rotation)
      ctx.globalAlpha = coin.opacity

      const goldColor = isDarkTheme 
        ? { main: "#D4AF37", highlight: "#FFD700", shadow: "#8B7500" }
        : { main: "#C5A028", highlight: "#F0D060", shadow: "#7A6318" }
      
      const silverColor = isDarkTheme
        ? { main: "#C0C0C0", highlight: "#E8E8E8", shadow: "#808080" }
        : { main: "#A8A8A8", highlight: "#D0D0D0", shadow: "#606060" }

      const colors = coin.type === "gold" ? goldColor : silverColor
      const perspective = Math.abs(Math.cos(coin.rotation)) * 0.7 + 0.3

      // Coin shadow
      ctx.beginPath()
      ctx.ellipse(2, 2, coin.size * perspective, coin.size * 0.3, 0, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(0, 0, 0, ${coin.opacity * 0.3})`
      ctx.fill()

      // Coin edge
      ctx.beginPath()
      ctx.ellipse(0, 0, coin.size * perspective, coin.size * 0.35, 0, 0, Math.PI * 2)
      ctx.fillStyle = colors.shadow
      ctx.fill()

      // Coin face
      ctx.beginPath()
      ctx.ellipse(0, -1, coin.size * perspective * 0.9, coin.size * 0.3, 0, 0, Math.PI * 2)
      ctx.fillStyle = colors.main
      ctx.fill()

      // Coin highlight
      ctx.beginPath()
      ctx.ellipse(-coin.size * 0.2 * perspective, -2, coin.size * 0.3 * perspective, coin.size * 0.12, -0.3, 0, Math.PI * 2)
      ctx.fillStyle = colors.highlight
      ctx.globalAlpha = coin.opacity * 0.6
      ctx.fill()

      // Dollar symbol
      ctx.globalAlpha = coin.opacity * 0.8
      ctx.fillStyle = colors.shadow
      ctx.font = `bold ${coin.size * 0.5}px sans-serif`
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText("$", 0, -1)

      ctx.restore()
    }

    // Binary code functions for main page
    const createBinaryChar = (startY?: number): BinaryChar => ({
      x: Math.floor(Math.random() * (canvas.width / 14)) * 14,
      y: startY ?? Math.random() * canvas.height * -1 - 20,
      speed: Math.random() * 2 + 1,
      opacity: Math.random() * 0.6 + 0.2,
      char: Math.random() > 0.5 ? "1" : "0",
      size: 14,
      trail: Array(Math.floor(Math.random() * 8 + 4)).fill(0).map(() => Math.random() > 0.5 ? "1" : "0")
    })

    const drawBinaryChar = (binary: BinaryChar) => {
      ctx.save()
      ctx.font = `${binary.size}px monospace`
      ctx.textAlign = "center"
      
      // Draw trail (fading characters above)
      binary.trail.forEach((char, i) => {
        const trailY = binary.y - (i + 1) * binary.size
        const trailOpacity = binary.opacity * (1 - (i + 1) / (binary.trail.length + 1)) * 0.5
        
        if (trailOpacity > 0.02) {
          ctx.globalAlpha = trailOpacity
          ctx.fillStyle = isDarkTheme 
            ? `rgba(212, 175, 55, ${trailOpacity})` // Gold color
            : `rgba(180, 140, 40, ${trailOpacity})`
          ctx.fillText(char, binary.x, trailY)
        }
      })
      
      // Draw main character (brightest)
      ctx.globalAlpha = binary.opacity
      ctx.fillStyle = isDarkTheme 
        ? "#FFD700" // Bright gold
        : "#C5A028"
      ctx.fillText(binary.char, binary.x, binary.y)
      
      // Glow effect for main char
      ctx.shadowColor = isDarkTheme ? "#FFD700" : "#C5A028"
      ctx.shadowBlur = 8
      ctx.globalAlpha = binary.opacity * 0.3
      ctx.fillText(binary.char, binary.x, binary.y)
      
      ctx.restore()
    }

    const initParticles = () => {
      if (isWalletPage) {
        coins = []
        const coinCount = Math.floor((canvas.width * canvas.height) / 50000)
        for (let i = 0; i < coinCount; i++) {
          coins.push(createCoin())
        }
      } else {
        binaryChars = []
        const charCount = Math.floor(canvas.width / 14) * 0.4
        for (let i = 0; i < charCount; i++) {
          binaryChars.push(createBinaryChar(Math.random() * canvas.height))
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (isWalletPage) {
        // Animate coins
        coins.forEach((coin, index) => {
          coin.y += coin.speed
          coin.rotation += coin.rotationSpeed
          coin.wobble += coin.wobbleSpeed

          if (coin.y > canvas.height + 50) {
            coins[index] = createCoin(-50)
          }

          drawCoin(coin)
        })
      } else {
        // Animate binary code
        binaryChars.forEach((binary, index) => {
          binary.y += binary.speed
          
          // Randomly change the character
          if (Math.random() > 0.97) {
            binary.char = Math.random() > 0.5 ? "1" : "0"
          }
          
          // Shift trail and add new char
          if (Math.random() > 0.8) {
            binary.trail.pop()
            binary.trail.unshift(binary.char)
          }

          if (binary.y > canvas.height + 20) {
            binaryChars[index] = createBinaryChar(-20)
          }

          drawBinaryChar(binary)
        })
      }

      animationId = requestAnimationFrame(animate)
    }

    resize()
    initParticles()
    animate()

    const handleResize = () => {
      resize()
      initParticles()
    }

    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", handleResize)
    }
  }, [effectsEnabled, isDarkTheme, isWalletPage])

  if (!effectsEnabled) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ opacity: isDarkTheme ? 0.6 : 0.4 }}
    />
  )
}
