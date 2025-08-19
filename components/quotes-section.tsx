"use client"

import { useState, useEffect, useRef } from "react"

interface Quote {
  text: string
  character: string
  context: string
  color: string
  emoji: string
}

const iconicQuotes: Quote[] = [
  {
    text: "In this world, everything is about time.",
    character: "Berlin",
    context: "On the importance of perfect timing",
    color: "from-purple-600 to-purple-800",
    emoji: "👑",
  },
  {
    text: "Hope is kind of like dominos. Once one falls, the rest follow.",
    character: "Tokyo",
    context: "About maintaining morale during the heist",
    color: "from-red-600 to-red-800",
    emoji: "🔥",
  },
  {
    text: "I don't like to improvise. I work with facts, data, and statistics.",
    character: "The Professor",
    context: "His methodical approach to planning",
    color: "from-blue-600 to-blue-800",
    emoji: "🧠",
  },
  {
    text: "We're not robbing anyone. We're not stealing anything. We're printing our own money.",
    character: "The Professor",
    context: "Explaining the true nature of their operation",
    color: "from-blue-600 to-blue-800",
    emoji: "🧠",
  },
  {
    text: "Let's make some noise! This is for all the women!",
    character: "Nairobi",
    context: "Rallying cry during the money printing",
    color: "from-green-600 to-green-800",
    emoji: "💎",
  },
  {
    text: "Elegance is the only beauty that never fades.",
    character: "Berlin",
    context: "His philosophy on style and grace",
    color: "from-purple-600 to-purple-800",
    emoji: "👑",
  },
]

export default function QuotesSection() {
  const [visibleQuotes, setVisibleQuotes] = useState<boolean[]>(new Array(iconicQuotes.length).fill(false))
  const quotesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (quotesRef.current) {
        const rect = quotesRef.current.getBoundingClientRect()
        const isInView = rect.top < window.innerHeight && rect.bottom > 0

        if (isInView) {
          iconicQuotes.forEach((_, index) => {
            setTimeout(() => {
              setVisibleQuotes((prev) => {
                const newVisible = [...prev]
                newVisible[index] = true
                return newVisible
              })
            }, index * 300)
          })
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="quotes" ref={quotesRef} className="py-20 bg-gradient-to-b from-red-950 via-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-anton text-4xl md:text-6xl text-red-400 mb-4 comic-text">Words of Wisdom</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            The most memorable quotes from the greatest heist ever told. Each word carefully chosen, each phrase a piece
            of the larger philosophy that drives the resistance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {iconicQuotes.map((quote, index) => (
            <div
              key={index}
              className={`quote-bubble transform transition-all duration-700 ${
                visibleQuotes[index] ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`bg-gradient-to-br ${quote.color} p-6 rounded-2xl border-2 border-red-400 relative shadow-2xl hover:scale-105 transition-transform duration-300`}
              >
                <div className="absolute -top-3 -left-3 w-12 h-12 bg-black rounded-full flex items-center justify-center text-2xl border-2 border-red-400">
                  {quote.emoji}
                </div>

                <blockquote className="text-white text-lg font-medium mb-4 italic leading-relaxed pl-6">
                  "{quote.text}"
                </blockquote>

                <div className="flex items-center justify-between">
                  <cite className="font-bangers text-xl text-red-200">— {quote.character}</cite>
                  <div className="text-sm text-gray-300 italic">{quote.context}</div>
                </div>

                {/* Speech bubble tail */}
                <div className="absolute bottom-0 left-8 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[15px] border-t-red-600 transform translate-y-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
