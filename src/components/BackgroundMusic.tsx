import { useEffect, useRef, useState } from 'react'
import { PlayIcon, PauseIcon } from './Icons'

const BackgroundMusic = () => {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.3
      audio.loop = true
      audio.play().catch(error => {
        console.log('自动播放失败，等待用户交互:', error)
      })
    }
  }, [])

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play().catch(error => {
        console.log('播放失败:', error)
      })
    }
    setIsPlaying(!isPlaying)
  }

  return (
    <>
      <audio ref={audioRef} src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" controls={false}></audio>
      <button
        onClick={toggleMusic}
        className="bg-white/90 backdrop-blur-sm shadow-md p-3 rounded-full hover:bg-white transition-all background-music-button"
        aria-label={isPlaying ? '暂停音乐' : '播放音乐'}
      >
        {isPlaying ? <PauseIcon size={24} color="#3b82f6" /> : <PlayIcon size={24} color="#3b82f6" />}
      </button>
    </>
  )
}

export default BackgroundMusic