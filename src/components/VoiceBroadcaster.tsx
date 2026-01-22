import React, { useEffect, useRef, useState } from 'react'

interface VoiceBroadcasterProps {
  children: React.ReactNode
  title?: string
  content?: string
}

const VoiceBroadcaster = ({ children, title, content }: VoiceBroadcasterProps) => {
  const [isVisible, setIsVisible] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const observerRef = useRef<HTMLDivElement>(null)
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null)
  const isSpeakingRef = useRef(false)

  const stopSpeech = () => {
    if (speechRef.current) {
      speechSynthesis.cancel()
      speechRef.current = null
      isSpeakingRef.current = false
      setIsPlaying(false)
    }
  }

  const speakContent = () => {
    stopSpeech()
    
    if (!title && !content) return
    
    const utterance = new SpeechSynthesisUtterance()
    utterance.lang = 'zh-CN'
    utterance.rate = 0.8
    utterance.pitch = 1
    utterance.volume = 0.7
    
    // Update isPlaying when speech starts
    utterance.onstart = () => {
      isSpeakingRef.current = true
      setIsPlaying(true)
    }
    
    // Update isPlaying when speech ends
    utterance.onend = () => {
      isSpeakingRef.current = false
      setIsPlaying(false)
    }
    
    let text = ''
    if (title) {
      text += title + '。'
    }
    if (content) {
      text += content
    }
    
    utterance.text = text
    speechSynthesis.speak(utterance)
    speechRef.current = utterance
  }

  useEffect(() => {
    console.log('[VoiceBroadcaster] IntersectionObserver effect initialized')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          console.log('[VoiceBroadcaster] IntersectionObserver callback, isIntersecting:', entry.isIntersecting)
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (!isPlaying) {
              console.log('[VoiceBroadcaster] Element is visible, calling speakContent')
              speakContent()
            }
          } else {
            console.log('[VoiceBroadcaster] Element is not visible, calling stopSpeech')
            setIsVisible(false)
            stopSpeech()
          }
        })
      },
      {
        threshold: 0.5
      }
    )

    const currentRef = observerRef.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      stopSpeech()
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [title, content, isPlaying, speakContent, stopSpeech])

  return (
    <div ref={observerRef} className="relative" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      {children}
    </div>
  )
}

export default VoiceBroadcaster