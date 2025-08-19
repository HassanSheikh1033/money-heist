"use client"

import { useState, useRef } from "react"
import { motion, Variants } from "framer-motion"

interface Character {
  name: string
  codename: string
  role: string
  catchphrase: string
  color: string
  emoji: string
}

const characters: Character[] = [
  {
    name: "Sergio Marquina",
    codename: "The Professor",
    role: "Mastermind",
    catchphrase: "I don't like to improvise. I work with facts, data, and statistics.",
    color: "bg-blue-600",
    emoji: "🧠",
  },
  {
    name: "Silene Oliveira",
    codename: "Tokyo",
    role: "Fire & Fury",
    catchphrase: "We're not a team, we're a family. And nobody messes with my family.",
    color: "bg-red-600",
    emoji: "🔥",
  },
  {
    name: "Andrés de Fonollosa",
    codename: "Berlin",
    role: "Elegance & Leadership",
    catchphrase: "Elegance is the only beauty that never fades.",
    color: "bg-purple-600",
    emoji: "👑",
  },
  {
    name: "Agata Jiménez",
    codename: "Nairobi",
    role: "Quality Control",
    catchphrase: "Let's make some noise! This is for all the women!",
    color: "bg-green-600",
    emoji: "💎",
  },
  {
    name: "Daniel Ramos",
    codename: "Denver",
    role: "Security & Chaos",
    catchphrase: "Life is like a box of chocolates, you never know what you're gonna get.",
    color: "bg-orange-600",
    emoji: "😂",
  },
  {
    name: "Mirko Dragic",
    codename: "Helsinki",
    role: "Heavy Artillery",
    catchphrase: "Sometimes the best way to solve a problem is with brute force.",
    color: "bg-gray-600",
    emoji: "💪",
  },
]

export default function CharactersSection() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  
  // Explicitly type the variants with the Variants type from framer-motion
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }
  
  const cardVariants: Variants = {
    hidden: { 
      opacity: 0,
      y: 50,
      scale: 0.9 
    },
    visible: { 
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  }

  return (
    <section
      id="characters"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-black via-primary/10 to-black relative overflow-hidden"
    >
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[url('/pattern.png')] bg-repeat opacity-10" />
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-primary/20 to-transparent" />
      </div>
      
      {/* Animated Glow Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div 
            key={i}
            className="absolute rounded-full blur-3xl"
            initial={{ 
              x: Math.random() * 100 - 50 + '%', 
              y: Math.random() * 100 - 50 + '%',
              opacity: 0.1 + Math.random() * 0.2,
              scale: 0.8 + Math.random() * 0.5
            }}
            animate={{ 
              x: [null, Math.random() * 100 - 50 + '%', Math.random() * 100 - 50 + '%', Math.random() * 100 - 50 + '%'],
              y: [null, Math.random() * 100 - 50 + '%', Math.random() * 100 - 50 + '%', Math.random() * 100 - 50 + '%'],
              opacity: [null, 0.1 + Math.random() * 0.2, 0.1 + Math.random() * 0.3, 0.1 + Math.random() * 0.2]
            }}
            transition={{ 
              duration: 20 + Math.random() * 30, 
              ease: "linear", 
              repeat: Infinity,
              repeatType: "reverse"
            }}
            style={{ 
              width: 100 + Math.random() * 200,
              height: 100 + Math.random() * 200,
              background: i % 2 === 0 ? 'rgba(200, 16, 46, 0.3)' : 'rgba(242, 201, 76, 0.3)'
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-5xl md:text-7xl text-white mb-6 t">Meet the Crew</h2>
          <motion.div 
            className="w-24 h-1 bg-secondary mx-auto mb-8 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Every perfect heist needs the perfect team. Each member brings unique skills to execute the impossible.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {characters.map((character, index) => (
            <motion.div
              key={character.codename}
              variants={cardVariants}
              className="character-card group h-[400px] perspective-1000"
              whileHover={{ 
                translateY: -15,
                rotateX: 5,
                rotateY: 5,
                boxShadow: "0 25px 50px rgba(200, 16, 46, 0.4), 0 0 50px rgba(242, 201, 76, 0.2)"
              }}
              onHoverStart={() => setFlippedCard(index)}
              onHoverEnd={() => setFlippedCard(null)}
            >
              <motion.div
                className="relative w-full h-full transform-style-preserve-3d"
                animate={{ rotateY: flippedCard === index ? 180 : 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Card Front */}
                <div className="absolute inset-0 backface-hidden bg-black/40 backdrop-blur-sm border-2 border-primary/50 rounded-2xl p-8 text-center flex flex-col items-center justify-center">
                  <motion.div 
                    className="relative mb-6"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <div
                      className={`w-24 h-24 ${character.color} rounded-full flex items-center justify-center text-5xl mx-auto shadow-2xl relative z-10`}
                    >
                      {character.emoji}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-xl animate-pulse"></div>
                  </motion.div>
                  <h3 className="font-serif text-3xl cinematic-text mb-3 font-bold">{character.codename}</h3>
                  <p className="font-sans text-xl text-secondary mb-3 font-semibold">{character.role}</p>
                  <p className="text-gray-400 text-lg">{character.name}</p>
                  <motion.div 
                    className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-secondary/60 text-sm"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Hover to reveal quote
                  </motion.div>
                </div>

                {/* Card Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-black/40 backdrop-blur-sm border-2 border-secondary/50 rounded-2xl p-8 text-center flex flex-col items-center justify-center">
                  <motion.div 
                    className="text-7xl mb-6"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🎭
                  </motion.div>
                  <h3 className="font-serif text-2xl cinematic-text mb-6 font-bold">{character.codename}</h3>
                  <div className="relative">
                    <div className="text-6xl text-secondary/20 absolute -top-4 -left-2">"</div>
                    <blockquote className="text-white italic text-lg leading-relaxed relative z-10 px-4">
                      {character.catchphrase}
                    </blockquote>
                    <div className="text-6xl text-secondary/20 absolute -bottom-4 -right-2">"</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}


