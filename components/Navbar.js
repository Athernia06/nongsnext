'use client'

import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-primary cursor-pointer" onClick={() => scrollToSection('hero')}>
              Nongslab
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('hero')} className="text-dark hover:text-primary transition-colors font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-dark hover:text-primary transition-colors font-medium">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-dark hover:text-primary transition-colors font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection('process')} className="text-dark hover:text-primary transition-colors font-medium">
              Process
            </button>
            <button onClick={() => scrollToSection('contact')} className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all font-medium">
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark hover:text-primary focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <button onClick={() => scrollToSection('hero')} className="block w-full text-left text-dark hover:text-primary transition-colors font-medium py-2">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left text-dark hover:text-primary transition-colors font-medium py-2">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left text-dark hover:text-primary transition-colors font-medium py-2">
              Services
            </button>
            <button onClick={() => scrollToSection('process')} className="block w-full text-left text-dark hover:text-primary transition-colors font-medium py-2">
              Process
            </button>
            <button onClick={() => scrollToSection('contact')} className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all font-medium w-full">
              Contact Us
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}