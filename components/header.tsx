"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center font-bold text-lg">💪</div>
          <span className="text-2xl font-bold">FitZone</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#classes" className="hover:text-accent transition">
            Classes
          </a>
          <a href="#trainers" className="hover:text-accent transition">
            Trainers
          </a>
          <a href="#membership" className="hover:text-accent transition">
            Membership
          </a>
          <a href="#contact" className="hover:text-accent transition">
            Contact
          </a>
        </div>

        <div className="hidden md:flex gap-4">
          <Button
            variant="outline"
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
          >
            Sign In
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Join Now</Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary/95 px-4 py-4 space-y-4">
          <a href="#classes" className="block hover:text-accent transition">
            Classes
          </a>
          <a href="#trainers" className="block hover:text-accent transition">
            Trainers
          </a>
          <a href="#membership" className="block hover:text-accent transition">
            Membership
          </a>
          <a href="#contact" className="block hover:text-accent transition">
            Contact
          </a>
          <div className="flex gap-2 pt-4">
            <Button
              variant="outline"
              className="flex-1 border-primary-foreground text-primary-foreground bg-transparent"
            >
              Sign In
            </Button>
            <Button className="flex-1 bg-accent text-accent-foreground">Join Now</Button>
          </div>
        </div>
      )}
    </header>
  )
}
