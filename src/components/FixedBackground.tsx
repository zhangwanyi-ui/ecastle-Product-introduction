import React, { useState, useEffect } from 'react'

const FixedBackground = () => {
  const [particles, setParticles] = useState<Array<{width: string, height: string, left: string, top: string, animationDuration: string, animationDelay: string, opacity: string}>>([])
  const [lightParticles, setLightParticles] = useState<Array<{width: string, height: string, left: string, top: string, animationDuration: string, animationDelay: string, opacity: string}>>([])

  useEffect(() => {
    // Generate floating particles
    const generatedParticles = [...Array(30)].map(() => ({
      width: `${Math.random() * 8 + 2}px`,
      height: `${Math.random() * 8 + 2}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 10 + 15}s`,
      animationDelay: `${Math.random() * 7}s`,
      opacity: `${Math.random() * 0.4 + 0.1}`
    }))

    // Generate light particles
    const generatedLightParticles = [...Array(15)].map(() => ({
      width: `${Math.random() * 12 + 4}px`,
      height: `${Math.random() * 12 + 4}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 15 + 20}s`,
      animationDelay: `${Math.random() * 10}s`,
      opacity: `${Math.random() * 0.3 + 0.1}`
    }))

    setParticles(generatedParticles)
    setLightParticles(generatedLightParticles)
  }, [])
  
  return (
    <div className="fixed-background">
      {/* Layer 1 - Abstract gradient blobs */}
      <div className="abstract-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
        <div className="blob blob-4"></div>
      </div>
      
      {/* Layer 2 - Large geometric shapes */}
      <div className="shape large circle"></div>
      <div className="shape large rectangle"></div>
      <div className="shape large hexagon"></div>
      <div className="shape large ellipse"></div>
      
      {/* Layer 3 - Medium geometric shapes */}
      <div className="shape medium circle"></div>
      <div className="shape medium triangle"></div>
      <div className="shape medium diamond"></div>
      <div className="shape medium rectangle"></div>
      <div className="shape medium pentagon"></div>
      
      {/* Layer 4 - Small geometric shapes */}
      <div className="shape small circle"></div>
      <div className="shape small triangle"></div>
      <div className="shape small hexagon"></div>
      <div className="shape small diamond"></div>
      <div className="shape small rectangle"></div>
      <div className="shape small star"></div>
      
      {/* Layer 5 - Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="particle animate-float"
            style={particle}
          />
        ))}
      </div>
      
      {/* Layer 6 - Light particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {lightParticles.map((particle, i) => (
          <div
            key={`light-${i}`}
            className="light-particle animate-float"
            style={particle}
          />
        ))}
      </div>
      
      {/* Layer 7 - Subtle grid overlay */}
      <div className="grid-overlay"></div>
      
      {/* Layer 8 - Light rays */}
      <div className="light-rays">
        <div className="ray ray-1"></div>
        <div className="ray ray-2"></div>
        <div className="ray ray-3"></div>
      </div>
    </div>
  )
}

export default FixedBackground