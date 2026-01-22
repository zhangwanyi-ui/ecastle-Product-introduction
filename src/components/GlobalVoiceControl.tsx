import React, { useState, useRef, useEffect } from 'react'

interface GlobalVoiceControlProps {
  activePage: number
}

const GlobalVoiceControl: React.FC<GlobalVoiceControlProps> = ({ activePage }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [speakingContent, setSpeakingContent] = useState<number>(-1)
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null)
  const isSpeakingRef = useRef(false)
  const isManualToggleRef = useRef(false)

  // Voice content for each page 
  const voiceContent = [
    { 
     
      content: '陆融通达，你身边的 I T 服务专家。专注 I T 服务，助力业务创新。' 
    },
    { 
      title: '认识我们', 
      content: '我们是一家专业化的 I T 服务企业，长期致力于将前沿技术成果转化为你的业务创新动力。拥有20余年从业经验，始终专注于技术实践，在政企、医疗、教育领域积累了丰富案例，服务合同收入占比显著。' 
    },
    { 
      title: '服务模式', 
      content: '你身边的多面手。欢迎加入我们的360度服务计划。多专业融合的独特能力，让你的 I T 服务运营事务由繁到简。随时响应技术事务，充当项目落地的技术接口，完成常态化工程的可靠交付，辅助持续规划的有效性。' 
    },
    { 
      title: '可信赖的交付能力', 
      content: '别人做专，我们做全。紧随技术前沿和长期实践积累，是我们兑现客户项目预期的底气。拥有多专业融合的服务团队，工程交付的全过程保障能力，项目评审与安全合规经验，以及与主流厂商的深度合作。' 
    },
    { 
      title: '专业运维服务方案', 
      content: '确保数据中心的稳定运行和安全合规，我们的服务更专业。包括应用性能优化，安全运维管理，复杂事件响应，重大活动保障。' 
    },
    { 
      title: '软件外包服务方案', 
      content: '聚焦数据资产、移动应用、人工智能等复杂技术体系，提供高效外包支持。包括硬件加速，AI算法应用，异构语言融合，海量数据处理。' 
    },
    { 
      title: '业务一体化平台', 
      content: '自主知识产权的共享协同平台，助力企业实现数字化运营升级。包括多场景协作空间，数据驱动的流程再造，团队协同在线互动，多终端随时接入。' 
    },
    { 
      title: '日常工程服务方案', 
      content: '匹配业务特点与工作习惯，快速响应业务变化和工程变更需求。包括智能楼宇，数字园区，企业网络建设，安防监控。' 
    }
  ]

  const speakContent = () => {
    console.log('[GlobalVoiceControl] speakContent called, activePage:', activePage, 'speakingContent:', speakingContent)
    
    // Prevent speaking the same content multiple times consecutively
    if (speakingContent === activePage && isSpeakingRef.current) {
      console.log('[GlobalVoiceControl] Already speaking this content, skipping')
      return
    }
    
    stopSpeech()
    
    const currentContent = voiceContent[activePage]
    if (!currentContent.title && !currentContent.content) {
      console.log('[GlobalVoiceControl] No content for this page')
      return
    }
    
    const utterance = new SpeechSynthesisUtterance()
    utterance.lang = 'zh-CN'
    utterance.rate = 0.8
    utterance.pitch = 1
    utterance.volume = 0.7
    
    // Update isPlaying when speech starts
    utterance.onstart = () => {
      console.log('[GlobalVoiceControl] Speech started')
      isSpeakingRef.current = true
      setIsPlaying(true)
      setSpeakingContent(activePage)
    }
    
    // Update isPlaying when speech ends
    utterance.onend = () => {
      console.log('[GlobalVoiceControl] Speech ended')
      isSpeakingRef.current = false
      setIsPlaying(false)
      setSpeakingContent(-1)
    }
    
    let text = ''
    if (currentContent.title) {
      text += currentContent.title + '。'
    }
    if (currentContent.content) {
      text += currentContent.content
    }
    
    utterance.text = text
    console.log('[GlobalVoiceControl] Speaking text:', text)
    speechSynthesis.speak(utterance)
    speechRef.current = utterance
  }

  const stopSpeech = () => {
    console.log('[GlobalVoiceControl] stopSpeech called')
    if (speechRef.current) {
      speechSynthesis.cancel()
      speechRef.current = null
      isSpeakingRef.current = false
      setIsPlaying(false)
      console.log('[GlobalVoiceControl] Speech stopped')
    }
  }

  const togglePlayPause = () => {
    console.log('[GlobalVoiceControl] togglePlayPause called, current isPlaying:', isPlaying)
    isManualToggleRef.current = true
    
    if (isPlaying) {
      stopSpeech()
      setIsPlaying(false)
    } else {
      speakContent()
      setIsPlaying(true)
    }
  }

  // Auto-play when activePage changes
  useEffect(() => {
    console.log('[GlobalVoiceControl] useEffect triggered by activePage change, activePage:', activePage)
    // Only speak when page changes, regardless of isPlaying state
    // This prevents infinite loop caused by isPlaying state change
    speakContent()
  }, [activePage])

  return (
    <button
        onClick={togglePlayPause}
        className={`global-voice-button ${isPlaying ? 'animate-pulse' : ''}`}
        aria-label={isPlaying ? "暂停语音播报" : "开始语音播报"}
        title={isPlaying ? "暂停语音播报" : "开始语音播报"}
      >
      {isPlaying ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="4" width="4" height="16"/>
          <rect x="14" y="4" width="4" height="16"/>
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="5 3 19 12 5 21 5 3"/>
        </svg>
      )}
    </button>
  )
}

export default GlobalVoiceControl