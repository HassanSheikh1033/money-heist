"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"

export default function BellaCiaoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(180) // 3 minutes mock duration
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    } else {
      setIsPlaying(true)
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false)
            if (intervalRef.current) clearInterval(intervalRef.current)
            return 0
          }
          return prev + 1
        })
      }, 1000)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const progressPercentage = (currentTime / duration) * 100

  return (
    <section id="music" className="py-20 bg-gradient-to-b from-black to-red-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-anton text-4xl md:text-6xl text-red-400 mb-4 comic-text">Bella Ciao</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            The anthem of resistance. Listen to the song that became the heartbeat of the revolution.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Cassette Player */}
          <div className="bg-gradient-to-br from-gray-800 to-black p-8 rounded-2xl border-4 border-red-600 shadow-2xl">
            {/* Cassette Tapes */}
            <div className="flex justify-center mb-8">
              <div className="flex space-x-8">
                <div
                  className={`w-20 h-20 bg-gray-700 rounded-full border-4 border-red-400 flex items-center justify-center ${isPlaying ? "animate-spin" : ""}`}
                >
                  <div className="w-8 h-8 bg-red-600 rounded-full"></div>
                </div>
                <div
                  className={`w-20 h-20 bg-gray-700 rounded-full border-4 border-red-400 flex items-center justify-center ${isPlaying ? "animate-spin" : ""}`}
                >
                  <div className="w-8 h-8 bg-red-600 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Song Info */}
            <div className="text-center mb-6">
              <h3 className="font-bangers text-2xl text-red-400 mb-2">Bella Ciao</h3>
              <p className="text-gray-300">Traditional Italian Folk Song</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-red-600 to-red-400 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex justify-center items-center space-x-6">
              <Button
                variant="outline"
                size="sm"
                className="border-red-400 text-red-400 hover:bg-red-400 hover:text-white bg-transparent"
              >
                ⏮️
              </Button>

              <Button
                onClick={togglePlay}
                className="bg-red-600 hover:bg-red-700 text-white w-16 h-16 rounded-full text-2xl"
              >
                {isPlaying ? "⏸️" : "▶️"}
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="border-red-400 text-red-400 hover:bg-red-400 hover:text-white bg-transparent"
              >
                ⏭️
              </Button>
            </div>

            {/* Music Waves */}
            {isPlaying && (
              <div className="flex justify-center items-end space-x-1 mt-6 h-16">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-red-400 rounded-full animate-pulse"
                    style={{
                      width: "4px",
                      height: `${Math.random() * 60 + 10}px`,
                      animationDelay: `${i * 100}ms`,
                      animationDuration: `${800 + Math.random() * 400}ms`,
                    }}
                  ></div>
                ))}
              </div>
            )}
          </div>

          {/* Lyrics Preview */}
          <div className="mt-8 text-center">
            <div className="bg-black/50 p-6 rounded-lg border border-red-600/30">
              <p className="text-gray-300 italic leading-relaxed">
                "Una mattina mi son svegliato
                <br />O bella ciao, bella ciao, bella ciao ciao ciao
                <br />
                Una mattina mi son svegliato
                <br />E ho trovato l'invasor..."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
