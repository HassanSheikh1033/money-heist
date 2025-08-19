"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/95 backdrop-blur-md border-b border-primary/50 shadow-2xl shadow-primary/20"
          : "bg-black/70 backdrop-blur-sm border-b border-primary/30"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-red-800 rounded-full flex items-center justify-center neon-glow transition-all duration-300 group-hover:scale-110">
                <span className="text-white font-bold text-lg animate-pulse">🎭</span>
              </div>
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg animate-pulse"></div>
            </div>
            <span className="font-serif text-xl cinematic-text font-bold tracking-wider">LA CASA DE PAPEL</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { label: "Home", id: "hero" },
              { label: "Crew", id: "characters" },
              { label: "The Plan", id: "timeline" },
              { label: "Symbols", id: "mask" },
              { label: "Bella Ciao", id: "music" },
              { label: "Game", id: "game" },
              { label: "Quotes", id: "quotes" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative text-white hover:text-secondary transition-all duration-300 font-sans text-lg group interactive-hover"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button className="vault-button font-sans text-lg px-6 py-3 rounded-lg font-bold tracking-wide">
              JOIN THE HEIST
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-secondary transition-all duration-300 interactive-hover"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden glass-effect border-t border-primary/30 animate-fade-in-scale">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {["Home", "Crew", "The Plan", "Symbols", "Bella Ciao", "Game", "Quotes"].map((item, index) => {
                const sectionIds = ["hero", "characters", "timeline", "mask", "music", "game", "quotes"]
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(sectionIds[index])}
                    className="block w-full text-left px-3 py-3 text-white hover:text-secondary transition-all duration-300 font-sans text-lg hover:bg-primary/10 rounded-lg"
                  >
                    {item}
                  </button>
                )
              })}
              <div className="px-3 py-2">
                <Button className="w-full vault-button font-sans text-lg py-3 rounded-lg font-bold">
                  JOIN THE HEIST
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
