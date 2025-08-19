"use client"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import CharactersSection from "@/components/characters-section"
import TimelineSection from "@/components/timeline-section"
import MoneyCollectorGame from "@/components/money-collector-game"
import QuotesSection from "@/components/quotes-section"
import BellaCiaoPlayer from "@/components/bella-ciao-player"

interface Character {
  name: string
  codename: string
  role: string
  catchphrase: string
  color: string
  emoji: string
}

interface TimelineStage {
  day: number
  title: string
  description: string
  icon: string
  details: string[]
  color: string
}

interface MoneyNote {
  id: number
  x: number
  y: number
  collected: boolean
  animating: boolean
}

interface Quote {
  text: string
  character: string
  context: string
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
  {
    text: "We are not just robbers. We are a symbol. A symbol of resistance.",
    character: "The Resistance",
    context: "The deeper meaning behind their actions",
    color: "from-red-600 to-yellow-600",
    emoji: "✊",
  },
  {
    text: "Sometimes the best way to solve a problem is with brute force.",
    character: "Helsinki",
    context: "His straightforward approach to obstacles",
    color: "from-gray-600 to-gray-800",
    emoji: "💪",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <HeroSection />
      <CharactersSection />
      <TimelineSection />
      <MoneyCollectorGame />
      <QuotesSection />
      <BellaCiaoPlayer />
    </div>
  )
}
