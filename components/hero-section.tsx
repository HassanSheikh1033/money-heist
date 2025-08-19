"use client"

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })

  // Optimized transform values using framer-motion's useTransform
  const maskY = useTransform(scrollYProgress, [0, 1], [0, -50])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -100])
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 50])

  // Throttled mouse move handler for better performance
  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!timeoutId) {
        timeoutId = setTimeout(() => {
          setMousePosition({
            x: (e.clientX / window.innerWidth) * 100,
            y: (e.clientY / window.innerHeight) * 100,
          })
          timeoutId = null
        }, 10) // 10ms throttle for smoother performance
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(200, 16, 46, 0.4) 0%, rgba(0, 0, 0, 0.9) 50%, rgba(0, 0, 0, 1) 100%)`,
      }}
    >
      {/* Optimized Background Pattern - Using CSS instead of SVG for better performance */}
      <motion.div 
        className="absolute inset-0 opacity-30"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-black to-secondary/30" />
        <div className="absolute inset-0 bg-[url('/pattern.png')] bg-repeat opacity-20" />
      </motion.div>

      {/* Reduced number of floating elements for better performance */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-secondary text-2xl opacity-40 hover:opacity-80 transition-opacity"
            initial={{ y: Math.random() * 100, x: Math.random() * 100 + "%", opacity: 0 }}
            animate={{ 
              y: [Math.random() * 100, Math.random() * 100 + 50, Math.random() * 100],
              opacity: [0.4, 0.7, 0.4]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 5 + Math.random() * 5,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${1 + Math.random() * 2}rem`,
            }}
          >
            {["💰", "💵", "💸", "🏦", "🎭"][Math.floor(Math.random() * 5)]}
          </motion.div>
        ))}
      </div>

      {/* Main Content Container with Optimized Animation */}
      <motion.div 
        className="relative z-10 text-center px-4 max-w-6xl mx-auto"
        style={{ y: textY }}
      >
        {/* Optimized Dali Mask Animation */}
        <motion.div 
          className="mb-12 flex justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ y: maskY }}
        >
          <div className="relative group cursor-pointer">
            <svg
              width="280"
              height="280"
              viewBox="0 0 200 200"
              className="transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6"
            >
              {/* Simplified SVG with fewer filters for better performance */}
              <defs>
                <radialGradient id="maskGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#f8f8f8" />
                </radialGradient>
              </defs>

              <ellipse
                cx="100"
                cy="100"
                rx="80"
                ry="90"
                fill="url(#maskGradient)"
                stroke="#c8102e"
                strokeWidth="4"
              />

              {/* Eyes */}
              <ellipse cx="75" cy="80" rx="12" ry="15" fill="#000" />
              <ellipse cx="125" cy="80" rx="12" ry="15" fill="#000" />

              {/* Eye highlights */}
              <ellipse cx="78" cy="77" rx="3" ry="4" fill="#fff" opacity="0.8" />
              <ellipse cx="128" cy="77" rx="3" ry="4" fill="#fff" opacity="0.8" />

              {/* Mustache */}
              <path
                d="M 60 120 Q 100 110 140 120 Q 130 130 100 125 Q 70 130 60 120"
                fill="#000"
              />

              <ellipse cx="100" cy="140" rx="15" ry="8" fill="#c8102e" />
            </svg>

            {/* Simplified glow effect using CSS box-shadow for better performance */}
            <div className="absolute inset-0 rounded-full blur-2xl bg-primary/30 -z-10" />
          </div>
        </motion.div>

        {/* Hero Text with Optimized Animations */}
        <AnimatePresence>
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1 
              className="font-serif text-6xl md:text-9xl text-primary mb-8  leading-tight"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              BELLA CIAO!
            </motion.h1>
            
            <motion.h2
              className="font-sans text-3xl md:text-5xl text-white mb-8 tracking-wider"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <span className="text-secondary">Welcome</span> to the <span className="text-secondary">Greatest</span> Heist Ever Told
            </motion.h2>

            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-16 max-w-4xl mx-auto leading-relaxed bg-black/30 p-6 rounded-lg backdrop-blur-sm border border-white/10"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              Step into the world of <span className="text-primary font-bold">La Casa de Papel</span>, where every plan is perfect, 
              every character unforgettable, and every moment is a <span className="text-secondary font-bold">masterpiece of resistance</span>. 
              Are you ready to join the revolution?
            </motion.p>
          </motion.div>
        </AnimatePresence>

        {/* CTA Buttons with Optimized Hover Effects */}
        <motion.div
          className="flex flex-col sm:flex-row gap-8 justify-center items-center"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Button className="bg-primary hover:bg-primary/80 font-sans text-2xl px-12 py-6 rounded-xl font-bold tracking-wide shadow-lg border-2 border-secondary/50 transition-all duration-300 hover:-translate-y-1">
            <span className="flex items-center gap-2">🏦 ENTER THE HEIST</span>
          </Button>
          
          <Button
            variant="outline"
            className="border-2 border-secondary text-secondary hover:bg-secondary/20 font-sans text-2xl px-12 py-6 rounded-xl font-bold tracking-wide transition-all duration-300 hover:-translate-y-1"
          >
            <span className="flex items-center gap-2">🎭 MEET THE CREW</span>
          </Button>
        </motion.div>

        {/* Simplified Scroll Indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <motion.div 
            className="w-8 h-12 border-2 border-secondary rounded-full flex justify-center"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <div className="w-2 h-4 bg-secondary rounded-full mt-3" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Simple Vignette Effect */}
      <div className="absolute inset-0 pointer-events-none bg-radial-vignette" />
    </section>
  )
}





