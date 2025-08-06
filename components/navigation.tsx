"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, TrendingUp, Truck, Shield, Puzzle, Smartphone, Calculator, FileText } from 'lucide-react'
import { Button } from "@/components/ui/button"

interface NavItemProps {
  href: string
  icon: string
  label: string
  isActive?: boolean
  index: number
}

function NavItem({ href, icon, label, isActive = false, index }: NavItemProps) {
  const [isClicked, setIsClicked] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const iconMap = {
    home: Home,
    "trending-up": TrendingUp,
    truck: Truck,
    shield: Shield,
    puzzle: Puzzle,
    smartphone: Smartphone,
    calculator: Calculator,
    "file-text": FileText,
  }

  const IconComponent = iconMap[icon as keyof typeof iconMap]

  const handleClick = () => {
    setIsClicked(true)
    setTimeout(() => setIsClicked(false), 600)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className={`
        group relative flex items-center space-x-2 px-4 py-2 rounded-lg overflow-hidden
        text-slate-300 hover:text-white transition-all duration-500 ease-out
        hover:bg-gradient-to-r hover:from-slate-800/50 hover:to-slate-700/50
        hover:shadow-lg hover:shadow-teal-500/20 hover:shadow-2xl
        active:scale-95 transform hover:scale-105
        ${isClicked ? "animate-pulse bg-teal-500/20" : ""}
        ${isActive ? "bg-gradient-to-r from-slate-800/60 to-slate-700/60 text-white shadow-lg shadow-teal-500/10" : ""}
      `}
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Magnetic hover effect background */}
      <div
        className="absolute inset-0 rounded-lg bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/15 group-hover:to-cyan-500/15 transition-all duration-500"
        style={{
          background: isHovered
            ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(20, 184, 166, 0.15) 0%, rgba(6, 182, 212, 0.1) 50%, transparent 100%)`
            : undefined
        }}
      />

      {/* Ripple effect on click */}
      {isClicked && (
        <div
          className="absolute inset-0 rounded-lg animate-ping bg-teal-400/30"
          style={{
            animationDuration: '600ms',
          }}
        />
      )}

      {/* Floating particles effect */}
      {isHovered && (
        <>
          <div className="absolute top-1 left-2 w-1 h-1 bg-teal-400/60 rounded-full animate-bounce" style={{ animationDelay: '0ms', animationDuration: '2s' }} />
          <div className="absolute top-2 right-3 w-0.5 h-0.5 bg-cyan-400/60 rounded-full animate-bounce" style={{ animationDelay: '300ms', animationDuration: '2.5s' }} />
          <div className="absolute bottom-2 left-6 w-0.5 h-0.5 bg-teal-300/60 rounded-full animate-bounce" style={{ animationDelay: '600ms', animationDuration: '1.8s' }} />
        </>
      )}

      {/* Icon with enhanced animations */}
      <IconComponent
        className={`
        h-4 w-4 transition-all duration-500 ease-out relative z-10
        group-hover:scale-125 group-hover:text-teal-400 group-hover:rotate-12
        group-hover:drop-shadow-lg group-hover:drop-shadow-teal-400/50
        ${isClicked ? "animate-spin" : ""}
        ${isActive ? "text-teal-400 scale-110 drop-shadow-lg drop-shadow-teal-400/30" : ""}
      `}
      />

      <span
        className={`
        text-sm font-medium transition-all duration-500 ease-out relative z-10
        group-hover:translate-x-2 group-hover:text-white group-hover:drop-shadow-lg
        ${isClicked ? "text-teal-400 animate-pulse" : ""}
        ${isActive ? "text-white font-semibold drop-shadow-lg" : ""}
      `}
      >
        {label}
      </span>

      <div className={`absolute bottom-0 h-0.5 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 transition-all duration-500 ease-out ${
        isActive ? "w-auto left-8 right-4 animate-pulse" : "w-0 left-8 group-hover:w-auto group-hover:right-4"
      }`} />

      {/* Side glow effect */}
      <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-transparent via-teal-400 to-transparent group-hover:h-8 transition-all duration-500 ease-out opacity-0 group-hover:opacity-60" />
      <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-transparent via-cyan-400 to-transparent group-hover:h-8 transition-all duration-500 ease-out opacity-0 group-hover:opacity-60" />

      {!isActive && !isHovered && (
        <div
          className="absolute inset-0 rounded-lg bg-slate-700/10 animate-pulse opacity-0"
          style={{
            animationDuration: '4s',
            animationDelay: `${index * 500}ms`,
          }}
        />
      )}
    </Link>
  )
}

export function Navigation() {
  const pathname = usePathname()
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const navItems = [
    { href: "/", icon: "home", label: "home" },
    { href: "/lens", icon: "trending-up", label: "lens" },
    { href: "/tms", icon: "truck", label: "tms" },
    { href: "/sentinel", icon: "shield", label: "sentinel" },
    { href: "/extension", icon: "puzzle", label: "extension" },
    { href: "/spotter-app", icon: "smartphone", label: "spotter app" },
    { href: "/loan-calculators", icon: "calculator", label: "loan calculators" },
    { href: "/insights", icon: "file-text", label: "insights" },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-700/50 bg-slate-900/95 backdrop-blur-xl supports-[backdrop-filter]:bg-slate-900/80">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/50 via-slate-800/30 to-slate-900/50 animate-pulse" style={{ animationDuration: '8s' }} />

      <div className="container mx-auto px-4 relative">
        <div className="flex h-16 items-center justify-between">
          {/* Enhanced Logo with hover effects */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="flex items-center space-x-1 group-hover:scale-110 transition-transform duration-300">
              <div className="h-2 w-2 rounded-full bg-red-500 group-hover:animate-pulse group-hover:shadow-lg group-hover:shadow-red-500/50"></div>
              <div className="h-2 w-2 rounded-full bg-teal-400 group-hover:animate-pulse group-hover:shadow-lg group-hover:shadow-teal-400/50" style={{ animationDelay: '150ms' }}></div>
            </div>
            <span className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-teal-400 group-hover:bg-clip-text transition-all duration-300">
              spotter
            </span>
          </Link>

          {/* Main Navigation with staggered animations */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <div
                key={item.href}
                className={`transform transition-all duration-500 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <NavItem
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  isActive={pathname === item.href}
                  index={index}
                />
              </div>
            ))}
          </div>

          {/* Floating accent elements */}
          <div className="absolute top-2 right-20 w-1 h-1 bg-teal-400/30 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }} />
          <div className="absolute bottom-2 left-32 w-0.5 h-0.5 bg-red-400/30 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '2s' }} />
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400/50 to-transparent animate-pulse" style={{ animationDuration: '6s' }} />
    </nav>
  )
}
