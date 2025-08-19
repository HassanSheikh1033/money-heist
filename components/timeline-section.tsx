"use client"

import { useState, useEffect, useRef } from "react"

interface TimelineStage {
  day: number
  title: string
  description: string
  icon: string
  details: string[]
  color: string
}

const timelineStages: TimelineStage[] = [
  {
    day: 1,
    title: "Enter the Mint",
    description: "Infiltrate the Royal Mint of Spain",
    icon: "🏦",
    details: [
      "Hostage situation begins",
      "Secure the building",
      "Establish communication",
      "Begin psychological warfare",
    ],
    color: "from-red-600 to-red-800",
  },
  {
    day: 2,
    title: "Print Money",
    description: "Start the money printing operation",
    icon: "💰",
    details: ["Access printing machines", "Begin production", "Quality control by Nairobi", "Maintain hostage morale"],
    color: "from-green-600 to-green-800",
  },
  {
    day: 3,
    title: "Negotiation",
    description: "Psychological manipulation phase",
    icon: "🎭",
    details: [
      "Media attention peaks",
      "Public opinion shifts",
      "Police pressure increases",
      "Internal conflicts arise",
    ],
    color: "from-purple-600 to-purple-800",
  },
  {
    day: 4,
    title: "The Escape",
    description: "Execute the final phase",
    icon: "🚁",
    details: ["Tunnel completion", "Final negotiations", "Dramatic exit", "Freedom achieved"],
    color: "from-yellow-600 to-yellow-800",
  },
]

export default function TimelineSection() {
  const [visibleStages, setVisibleStages] = useState<boolean[]>([false, false, false, false])
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect()
        const isInView = rect.top < window.innerHeight && rect.bottom > 0

        if (isInView) {
          timelineStages.forEach((_, index) => {
            setTimeout(() => {
              setVisibleStages((prev) => {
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
    <section id="timeline" ref={timelineRef} className="py-20 bg-gradient-to-b from-black to-red-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-anton text-4xl md:text-6xl text-red-400 mb-4 comic-text">The Master Plan</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Every detail calculated, every moment planned. Follow the Professor's meticulous strategy that turned a
            simple heist into a revolution.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-red-600 to-yellow-600 rounded-full"></div>

          {timelineStages.map((stage, index) => (
            <div
              key={stage.day}
              className={`relative flex items-center mb-16 ${
                index % 2 === 0 ? "flex-row" : "flex-row-reverse"
              } ${visibleStages[index] ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Timeline Node */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-full border-4 border-white flex items-center justify-center text-2xl z-10 shadow-lg">
                {stage.icon}
              </div>

              {/* Content Card */}
              <div className={`w-5/12 ${index % 2 === 0 ? "mr-auto pr-8" : "ml-auto pl-8"}`}>
                <div
                  className={`bg-gradient-to-br ${stage.color} p-6 rounded-lg border-2 border-red-400 shadow-2xl hover:scale-105 transition-transform duration-300`}
                >
                  <div className="flex items-center mb-4">
                    <span className="font-anton text-3xl text-white mr-3">Day {stage.day}</span>
                    <div className="flex-1 h-px bg-white/30"></div>
                  </div>

                  <h3 className="font-bangers text-2xl text-white mb-2">{stage.title}</h3>
                  <p className="text-gray-200 mb-4">{stage.description}</p>

                  <ul className="space-y-2">
                    {stage.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center text-sm text-gray-200">
                        <span className="w-2 h-2 bg-red-400 rounded-full mr-3 flex-shrink-0"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
