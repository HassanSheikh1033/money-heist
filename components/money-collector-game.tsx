"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"

interface MoneyNote {
  id: number
  x: number
  y: number
  collected: boolean
  animating: boolean
}

export default function MoneyCollectorGame() {
  const [gameActive, setGameActive] = useState(false)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [moneyNotes, setMoneyNotes] = useState<MoneyNote[]>([])
  const [highScore, setHighScore] = useState(0)
  const gameAreaRef = useRef<HTMLDivElement>(null)

  const generateMoneyNote = useCallback(() => {
    if (!gameAreaRef.current) return

    const rect = gameAreaRef.current.getBoundingClientRect()
    const newNote: MoneyNote = {
      id: Date.now() + Math.random(),
      x: Math.random() * (rect.width - 60),
      y: Math.random() * (rect.height - 60),
      collected: false,
      animating: false,
    }

    setMoneyNotes((prev) => [...prev, newNote])

    setTimeout(() => {
      setMoneyNotes((prev) => prev.filter((note) => note.id !== newNote.id))
    }, 3000)
  }, [])

  const collectMoney = (noteId: number) => {
    setMoneyNotes((prev) =>
      prev.map((note) => (note.id === noteId ? { ...note, collected: true, animating: true } : note)),
    )
    setScore((prev) => prev + 10)

    setTimeout(() => {
      setMoneyNotes((prev) => prev.filter((note) => note.id !== noteId))
    }, 300)
  }

  const startGame = () => {
    setGameActive(true)
    setScore(0)
    setTimeLeft(30)
    setMoneyNotes([])
  }

  const endGame = () => {
    setGameActive(false)
    if (score > highScore) {
      setHighScore(score)
      localStorage.setItem("moneyHeistHighScore", score.toString())
    }
  }

  useEffect(() => {
    const savedHighScore = localStorage.getItem("moneyHeistHighScore")
    if (savedHighScore) {
      setHighScore(Number.parseInt(savedHighScore))
    }
  }, [])

  useEffect(() => {
    if (gameActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      endGame()
    }
  }, [gameActive, timeLeft])

  useEffect(() => {
    if (gameActive) {
      const interval = setInterval(generateMoneyNote, 800)
      return () => clearInterval(interval)
    }
  }, [gameActive, generateMoneyNote])

  return (
    <section id="game" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-anton text-4xl md:text-6xl text-red-400 mb-4 comic-text">Money Collector</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Help the crew collect as much money as possible! Click the floating notes before they disappear.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Game Stats */}
          <div className="flex justify-between items-center mb-6 bg-gradient-to-r from-red-900 to-black p-4 rounded-lg border-2 border-red-600">
            <div className="text-center">
              <div className="font-bangers text-2xl text-red-400">Score</div>
              <div className="font-anton text-3xl text-white">{score}</div>
            </div>
            <div className="text-center">
              <div className="font-bangers text-2xl text-red-400">Time</div>
              <div className="font-anton text-3xl text-white">{timeLeft}s</div>
            </div>
            <div className="text-center">
              <div className="font-bangers text-2xl text-red-400">High Score</div>
              <div className="font-anton text-3xl text-white">{highScore}</div>
            </div>
          </div>

          {/* Game Area */}
          <div
            ref={gameAreaRef}
            className="relative w-full h-96 bg-gradient-to-br from-gray-800 to-black border-4 border-red-600 rounded-lg overflow-hidden cursor-crosshair"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23dc2626' fillOpacity='0.05'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          >
            {!gameActive && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                <div className="text-center">
                  <div className="text-6xl mb-4">💰</div>
                  <h3 className="font-anton text-3xl text-red-400 mb-4">Ready to Collect?</h3>
                  <p className="text-gray-300 mb-6">Click the money notes as fast as you can!</p>
                  <Button
                    onClick={startGame}
                    className="bg-red-600 hover:bg-red-700 text-white font-bangers text-xl px-8 py-3 rounded-none border-2 border-red-400"
                  >
                    START HEIST
                  </Button>
                </div>
              </div>
            )}

            {/* Money Notes */}
            {moneyNotes.map((note) => (
              <div
                key={note.id}
                className={`absolute w-12 h-12 cursor-pointer transform transition-all duration-300 ${
                  note.collected ? "scale-150 opacity-0" : "hover:scale-110"
                }`}
                style={{ left: note.x, top: note.y }}
                onClick={() => !note.collected && collectMoney(note.id)}
              >
                <div className="w-full h-full bg-green-600 rounded border-2 border-green-400 flex items-center justify-center text-white font-bold text-xs animate-pulse shadow-lg">
                  💵
                </div>
              </div>
            ))}

            {/* Game Over Screen */}
            {!gameActive && score > 0 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/90">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="font-anton text-3xl text-red-400 mb-2">Heist Complete!</h3>
                  <p className="text-2xl text-white mb-2">Final Score: {score}</p>
                  {score === highScore && <p className="text-yellow-400 font-bangers text-xl mb-4">NEW HIGH SCORE!</p>}
                  <Button
                    onClick={startGame}
                    className="bg-red-600 hover:bg-red-700 text-white font-bangers text-xl px-8 py-3 rounded-none border-2 border-red-400"
                  >
                    PLAY AGAIN
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
