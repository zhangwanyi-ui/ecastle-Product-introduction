import React, { useRef, useEffect, useState } from 'react'

interface ContentScrollerProps {
  children: React.ReactNode
  activePage: number
  setActivePage: (page: number) => void
  isAutoPaused: boolean
  setIsAutoPaused: (isPaused: boolean) => void
  isManualMode: boolean
  setIsManualMode: (isManual: boolean) => void
}

const ContentScroller: React.FC<ContentScrollerProps> = ({ 
  children, 
  activePage, 
  setActivePage,
  isAutoPaused,
  setIsAutoPaused,
  isManualMode,
  setIsManualMode
}) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const totalPages = React.Children.count(children)
  
  // Auto-scroll state
  const autoScrollIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const scrollToPage = (index: number) => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const pageWidth = container.clientWidth
    const totalPages = React.Children.count(children)
    
    // Implement loop pagination
    const normalizedIndex = index < 0 ? totalPages - 1 : index >= totalPages ? 0 : index
    
    container.scrollTo({
      left: pageWidth * normalizedIndex,
      behavior: 'smooth'
    })
    setActivePage(normalizedIndex)
  }

  const handleScroll = () => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const index = Math.round(container.scrollLeft / container.clientWidth)
    setActivePage(index)
  }

  // Sync activePage prop with scroll position
  useEffect(() => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const pageWidth = container.clientWidth
    const currentScroll = container.scrollLeft
    const expectedScroll = pageWidth * activePage
    
    // Only scroll if there's a significant difference
    if (Math.abs(currentScroll - expectedScroll) > pageWidth * 0.1) {
      scrollToPage(activePage)
    }
  }, [activePage])

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return
    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])
  
  // Handle speech end event for auto-scrolling
  const handleSpeechEnd = () => {
    // Auto-scroll to next page only if in auto mode and not paused
    if (!isManualMode && !isAutoPaused) {
      scrollToPage(activePage + 1)
    }
  }
  
  // Toggle auto-scroll pause/resume
  const toggleAutoPause = () => {
    setIsAutoPaused(!isAutoPaused)
  }
  
  // Toggle manual/auto mode
  const toggleManualMode = () => {
    setIsManualMode(!isManualMode)
    // If switching to auto mode, start auto-scroll
    if (isManualMode) {
      setIsAutoPaused(false)
    }
  }

  return (
    <div className="relative">
      {/* Top control buttons - Status and auto-scroll */}
      <div className="top-controls-container">
        {/* Company name */}
        <div className="company-name">
          陆融通达
        </div>
        
        <div className="top-controls-row">
          {/* Status indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(15px)', padding: '0.625rem 1.25rem', borderRadius: '2rem', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)', whiteSpace: 'nowrap', border: '1px solid rgba(0, 0, 0, 0.1)', marginRight: '1rem', zIndex: 1000 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: '#1e3a8a' }}>
              <div style={{ width: '0.75rem', height: '0.75rem', borderRadius: '50%', transition: 'all 0.3s ease', position: 'relative', background: isManualMode ? '#f59e0b' : (isAutoPaused ? '#f44336' : '#4caf50'), boxShadow: isManualMode ? '0 0 8px rgba(245, 158, 11, 0.5)' : (isAutoPaused ? '0 0 8px rgba(244, 67, 54, 0.5)' : '0 0 8px rgba(76, 175, 80, 0.5)'), animation: !isManualMode && !isAutoPaused ? 'pulse 2s ease-in-out infinite' : 'none' }}></div>
              <span style={{ color: isManualMode ? '#d97706' : (isAutoPaused ? '#dc2626' : '#16a34a') }}>
                {isManualMode ? '手动翻页' : (isAutoPaused ? '自动暂停' : '自动翻页')}
              </span>
            </div>
          </div>
          
          {/* Auto-scroll control buttons */}
          <div className="auto-scroll-controls">
            <button
                onClick={toggleAutoPause}
                className={`control-btn ${isAutoPaused ? 'active' : ''}`}
                aria-label={isAutoPaused ? '继续自动翻页' : '暂停自动翻页'}
              >
                {isAutoPaused ? '继续自动翻页' : '暂停自动翻页'}
              </button>
              
              <button
                onClick={toggleManualMode}
                className={`control-btn ${isManualMode ? 'active' : ''}`}
                aria-label={isManualMode ? '切换到自动模式' : '切换到手动模式'}
              >
                {isManualMode ? '自动翻页' : '手动翻页'}
              </button>
          </div>
        </div>
      </div>
      
      {/* Middle control buttons - Arrow buttons */}
      <div className="middle-controls-container">
        <div className="arrow-buttons-container">
          {/* Left arrow button */}
          <button 
            onClick={() => scrollToPage(activePage - 1)}
            className="arrow-button middle"
            aria-label="Previous page"
          >
            ←
          </button>
          
          {/* Right arrow button */}
          <button 
            onClick={() => scrollToPage(activePage + 1)}
            className="arrow-button middle"
            aria-label="Next page"
          >
            →
          </button>
        </div>
      </div>
      
      {/* Scroll container */}
      <div 
        ref={scrollRef}
        className="content-scroller"
        style={{ scrollbarWidth: 'none' }}
      >
        {/* Render each page with VoiceBroadcaster */}
        {React.Children.map(children, (child, index) => (
          <div 
            key={index}
            className="content-page"
          >
            {child}
          </div>
        ))}
      </div>
      
      {/* Page dots indicator - Bottom placement */}
      <div className="page-dots-bottom">
        <div className="page-dots-container">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              className={`page-dot ${index === activePage ? 'active' : ''}`}
              onClick={() => scrollToPage(index)}
              aria-label={`Go to page ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>

    </div>
  )
}

export default ContentScroller