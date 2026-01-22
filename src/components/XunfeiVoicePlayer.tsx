import React, { useState, useEffect, useRef } from 'react'
import { PlayIcon, PauseIcon, RewindIcon, ForwardIcon, StopIcon } from './Icons'

interface XunfeiVoicePlayerProps {
  activePage: number
  totalPages: number
  onPageChange: (page: number) => void
  onSpeechEnd?: () => void
}

const XunfeiVoicePlayer: React.FC<XunfeiVoicePlayerProps> = ({ activePage, totalPages, onPageChange, onSpeechEnd }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentProgress, setCurrentProgress] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const currentPageRef = useRef<number>(0)

  // 音频文件路径映射（这里使用模拟路径，实际项目中需要替换为真实的音频文件）
  const audioFiles = [
    // 首页
    'https://api.xfyun.cn/v1/service/v1/tts?text=陆融通达，你身边的IT服务专家。专注IT服务，助力业务创新。&voice_name=aisjiuxu',
    // 认识我们
    'https://api.xfyun.cn/v1/service/v1/tts?text=认识我们。我们是一家专业化的 I T 服务企业，长期致力于将前沿技术成果转化为你的业务创新动力。拥有20余年从业经验，始终专注于技术实践，在政企、医疗、教育领域积累了丰富案例，服务合同收入占比显著。&voice_name=aisjiuxu',
    // 服务模式
    'https://api.xfyun.cn/v1/service/v1/tts?text=服务模式。你身边的多面手。欢迎加入我们的360度服务计划。多专业融合的独特能力，让你的 I T 服务运营事务由繁到简。随时响应技术事务，充当项目落地的技术接口，完成常态化工程的可靠交付，辅助持续规划的有效性。&voice_name=aisjiuxu',
    // 可信赖的交付能力
    'https://api.xfyun.cn/v1/service/v1/tts?text=可信赖的交付能力。别人做专，我们做全。紧随技术前沿和长期实践积累，是我们兑现客户项目预期的底气。拥有多专业融合的服务团队，工程交付的全过程保障能力，项目评审与安全合规经验，以及与主流厂商的深度合作。&voice_name=aisjiuxu',
    // 专业运维服务方案
    'https://api.xfyun.cn/v1/service/v1/tts?text=专业运维服务方案。确保数据中心的稳定运行和安全合规，我们的服务更专业。包括应用性能优化，安全运维管理，复杂事件响应，重大活动保障。&voice_name=aisjiuxu',
    // 软件外包服务方案
    'https://api.xfyun.cn/v1/service/v1/tts?text=软件外包服务方案。聚焦数据资产、移动应用、人工智能等复杂技术体系，提供高效外包支持。包括硬件加速，AI算法应用，异构语言融合，海量数据处理。&voice_name=aisjiuxu',
    // 业务一体化平台
    'https://api.xfyun.cn/v1/service/v1/tts?text=业务一体化平台。自主知识产权的共享协同平台，助力企业实现数字化运营升级。包括多场景协作空间，数据驱动的流程再造，团队协同在线互动，多终端随时接入。&voice_name=aisjiuxu',
    // 日常工程服务方案
    'https://api.xfyun.cn/v1/service/v1/tts?text=日常工程服务方案。匹配业务特点与工作习惯，快速响应业务变化和工程变更需求。包括智能楼宇，数字园区，企业网络建设，安防监控。&voice_name=aisjiuxu'
  ]

  // 播放当前页面的音频
  const playCurrentPageAudio = () => {
    stopAudio()
    
    const audioUrl = audioFiles[activePage]
    const audio = new Audio(audioUrl)
    
    audio.onplay = () => {
      setIsPlaying(true)
      startProgressSimulation()
    }
    
    audio.onended = () => {
      setIsPlaying(false)
      setCurrentProgress(0)
      stopProgressSimulation()
      if (onSpeechEnd) {
        onSpeechEnd()
      }
    }
    
    audio.onerror = (error) => {
      console.error('音频播放错误:', error)
      setIsPlaying(false)
      setCurrentProgress(0)
      stopProgressSimulation()
    }
    
    audio.play().catch(error => {
      console.error('无法播放音频:', error)
      setIsPlaying(false)
    })
    
    audioRef.current = audio
    currentPageRef.current = activePage
  }

  // 停止音频播放
  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current = null
      setIsPlaying(false)
      setCurrentProgress(0)
      stopProgressSimulation()
    }
  }

  // 切换播放/暂停
  const togglePlayPause = () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
      stopProgressSimulation()
    } else {
      playCurrentPageAudio()
    }
  }

  // 快退
  const rewind = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 2)
    }
  }

  // 快进
  const fastForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(
        audioRef.current.duration || 60, 
        audioRef.current.currentTime + 2
      )
    }
  }

  // 模拟进度条更新
  const startProgressSimulation = () => {
    stopProgressSimulation()
    
    progressIntervalRef.current = setInterval(() => {
      setCurrentProgress(prev => {
        const newProgress = prev + 0.5
        if (newProgress >= 100) {
          stopProgressSimulation()
          return 100
        }
        return newProgress
      })
    }, 50)
  }

  // 停止进度条模拟
  const stopProgressSimulation = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current)
      progressIntervalRef.current = null
    }
  }

  // 当页面变化时，自动播放对应音频
  useEffect(() => {
    playCurrentPageAudio()
    
    return () => {
      stopAudio()
    }
  }, [activePage])

  // 组件卸载时清理
  useEffect(() => {
    return () => {
      stopAudio()
      stopProgressSimulation()
    }
  }, [])

  return (
    <div className="voice-player-container">
      <div className="voice-player">
        {/* 快退按钮 */}
        <button 
          className="voice-control-button"
          onClick={rewind}
          aria-label="快退"
        >
          <RewindIcon size={20} color="#3b82f6" />
        </button>

        {/* 播放/暂停按钮 */}
        <button 
          className="voice-control-button primary"
          onClick={togglePlayPause}
          aria-label={isPlaying ? "暂停" : "播放"}
        >
          {isPlaying ? <PauseIcon size={24} color="#ffffff" /> : <PlayIcon size={24} color="#ffffff" />}
        </button>

        {/* 快进按钮 */}
        <button 
          className="voice-control-button"
          onClick={fastForward}
          aria-label="快进"
        >
          <ForwardIcon size={20} color="#3b82f6" />
        </button>

        {/* 停止按钮 */}
        <button 
          className="voice-control-button"
          onClick={stopAudio}
          aria-label="停止"
        >
          <StopIcon size={20} color="#3b82f6" />
        </button>

        {/* 进度条 */}
        <div className="voice-progress-container">
          <div className="voice-progress-track">
            <div 
              className="voice-progress-fill" 
              style={{
                width: `${currentProgress}%`,
                transition: 'width 0.1s ease'
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default XunfeiVoicePlayer