import React, { useState, useEffect, useRef } from 'react'
import { PlayIcon, PauseIcon, RewindIcon, ForwardIcon, StopIcon } from './Icons'

// 简单的 MD5 哈希函数实现（浏览器端）
const md5 = (message: string): string => {
  // 这里使用一个简化的 MD5 实现，实际项目中可能需要使用更完整的库
  // 注意：这个实现可能与标准 MD5 有差异，仅用于演示
  let h0 = 0x67452301
  let h1 = 0xEFCDAB89
  let h2 = 0x98BADCFE
  let h3 = 0x10325476
  
  const bytes = new TextEncoder().encode(message)
  const padding = new Uint8Array([0x80, ...Array((56 - (bytes.length + 1) % 64) % 64).fill(0), ...new Uint8Array(8).map((_, i) => (bytes.length * 8) >>> (i * 8) & 0xFF)])
  const data = new Uint8Array([...bytes, ...padding])
  
  for (let i = 0; i < data.length; i += 64) {
    const chunk = data.subarray(i, i + 64)
    const words = new Uint32Array(chunk.buffer)
    
    let a = h0
    let b = h1
    let c = h2
    let d = h3
    
    // 简化的轮次操作
    for (let j = 0; j < 64; j++) {
      let f: number
      let g: number
      
      if (j < 16) {
        f = (b & c) | (~b & d)
        g = j
      } else if (j < 32) {
        f = (d & b) | (~d & c)
        g = (5 * j + 1) % 16
      } else if (j < 48) {
        f = b ^ c ^ d
        g = (3 * j + 5) % 16
      } else {
        f = c ^ (b | ~d)
        g = (7 * j) % 16
      }
      
      const temp = d
      d = c
      c = b
      b = (b + ((a + f + 0x5A827999 + words[g]) << 7 | (a + f + 0x5A827999 + words[g]) >>> 25)) >>> 0
      a = temp
    }
    
    h0 = (h0 + a) >>> 0
    h1 = (h1 + b) >>> 0
    h2 = (h2 + c) >>> 0
    h3 = (h3 + d) >>> 0
  }
  
  const hex = (n: number) => n.toString(16).padStart(8, '0')
  return hex(h0) + hex(h1) + hex(h2) + hex(h3)
};

interface VoicePlayerProps {
  activePage: number
  totalPages: number
  onPageChange: (page: number) => void
  onSpeechEnd?: () => void
}

const VoicePlayer: React.FC<VoicePlayerProps> = ({ activePage, totalPages, onPageChange, onSpeechEnd }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentProgress, setCurrentProgress] = useState(0)
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const speechRef = useRef<SpeechSynthesisUtterance | HTMLAudioElement | null>(null)
  const isSpeakingRef = useRef(false)
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const contentRef = useRef<string>('')
  const currentPageRef = useRef<number>(0)
  const totalChunksRef = useRef<number>(10)

  // Voice content for each page
  const voiceContent = [
    { 
      content: '陆融通达，你身边的IT服务专家。专注IT服务，助力业务创新。' 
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

  // Extract the text content for current page
  const getCurrentPageText = (pageIndex: number): string => {
    const currentContent = voiceContent[pageIndex]
    let text = ''
    if (currentContent.title) {
      text += currentContent.title + '。'
    }
    if (currentContent.content) {
      text += currentContent.content
    }
    return text
  }

  // Generate text chunks for simulated fast forward/rewind
  const getTextChunks = (text: string, totalChunks: number = 10): string[] => {
    const chunks: string[] = []
    const chunkSize = Math.ceil(text.length / totalChunks)
    
    for (let i = 0; i < totalChunks; i++) {
      chunks.push(text.slice(i * chunkSize, (i + 1) * chunkSize))
    }
    
    return chunks
  }

  // 讯飞语音 API 调用函数（通过本地代理服务）
  const fetchSpeechFromXunfei = async (text: string): Promise<HTMLAudioElement | null> => {
    console.log('开始调用讯飞语音 API...');
    const PROXY_URL = 'http://localhost:3001/api/tts';
    
    try {
      console.log('准备发送请求到本地代理:', PROXY_URL);
      console.log('请求文本:', text);
      
      const response = await fetch(PROXY_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text: text,
          voice_name: 'aisjiuxu' // 讯飞男声
        })
      });
      
      console.log('响应状态:', response.status);
      console.log('响应头部:', Object.fromEntries(response.headers));
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('代理请求失败:', errorText);
        throw new Error(`Proxy request failed: ${response.status} - ${errorText}`);
      }
      
      // 检查响应内容类型
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('audio')) {
        const errorText = await response.text();
        console.error('讯飞 API 返回的不是音频类型:', errorText);
        throw new Error(`Xunfei API returned non-audio response: ${errorText}`);
      }
      
      const audioBlob = await response.blob();
      console.log('获取到音频 Blob:', audioBlob);
      
      const audioUrl = URL.createObjectURL(audioBlob);
      console.log('创建音频 URL:', audioUrl);
      
      const audio = new Audio(audioUrl);
      console.log('创建音频对象:', audio);
      
      return audio;
    } catch (error) {
      console.error('Error fetching speech from Xunfei proxy:', error);
      return null;
    }
  };

  const speakContent = async (pageIndex: number, startIndex: number = 0) => {
    stopSpeech()
    
    const fullText = getCurrentPageText(pageIndex)
    contentRef.current = fullText
    currentPageRef.current = pageIndex
    
    if (!fullText) return
    
    // Generate chunks for fast forward/rewind functionality
    const totalChunks = 10
    totalChunksRef.current = totalChunks
    const chunks = getTextChunks(fullText, totalChunks)
    const startChunkIndex = Math.max(0, Math.min(startIndex, chunks.length - 1))
    const textToSpeak = chunks.slice(startChunkIndex).join('')
    
    try {
      console.log('尝试使用讯飞语音 API...');
      // 尝试使用讯飞语音 API
      const audio = await fetchSpeechFromXunfei(textToSpeak);
      
      if (audio) {
        console.log('讯飞语音 API 调用成功，使用讯飞语音播放');
        // 使用讯飞语音
        audio.onplay = () => {
          console.log('音频开始播放');
          isSpeakingRef.current = true
          setIsPlaying(true)
          setCurrentTextIndex(startChunkIndex)
          // Start progress simulation based on chunks
          startProgressSimulation(startChunkIndex, totalChunks)
        }
        
        audio.onended = () => {
          console.log('音频播放结束');
          isSpeakingRef.current = false
          setIsPlaying(false)
          setCurrentProgress(0)
          setCurrentTextIndex(0)
          stopProgressSimulation()
          // Call onSpeechEnd callback when speech ends
          if (onSpeechEnd) {
            onSpeechEnd()
          }
        }
        
        audio.onerror = (error) => {
          console.error('音频播放错误:', error);
          isSpeakingRef.current = false
          setIsPlaying(false)
          setCurrentProgress(0)
          setCurrentTextIndex(0)
          stopProgressSimulation()
          // 回退到浏览器语音合成
          fallbackToBrowserSpeech(textToSpeak, startChunkIndex, totalChunks);
        }
        
        console.log('尝试播放音频...');
        audio.play().then(() => {
          console.log('音频播放请求成功');
        }).catch(error => {
          console.error('音频播放请求失败:', error);
          // 尝试使用浏览器语音合成作为 fallback
          fallbackToBrowserSpeech(textToSpeak, startChunkIndex, totalChunks);
        });
        speechRef.current = audio
      } else {
        console.log('讯飞语音 API 调用失败，回退到浏览器语音合成');
        fallbackToBrowserSpeech(textToSpeak, startChunkIndex, totalChunks);
      }
    } catch (error) {
      console.error('Error in speakContent:', error);
      console.log('发生错误，回退到浏览器语音合成（男声）');
      // Fallback to browser speech synthesis with male voice
      fallbackToBrowserSpeech(textToSpeak, startChunkIndex, totalChunks);
    }
  }

  // 回退到浏览器语音合成
  const fallbackToBrowserSpeech = (text: string, startChunkIndex: number, totalChunks: number) => {
    console.log('回退到浏览器语音合成');
    const utterance = new SpeechSynthesisUtterance()
    utterance.lang = 'zh-CN'
    utterance.rate = 0.8
    utterance.pitch = 0.6 // 降低音调，使声音更男性化
    utterance.volume = 0.9
    utterance.text = text
    
    utterance.onstart = () => {
      console.log('浏览器语音开始播放');
      isSpeakingRef.current = true
      setIsPlaying(true)
      setCurrentTextIndex(startChunkIndex)
      startProgressSimulation(startChunkIndex, totalChunks)
    }
    
    utterance.onend = () => {
      console.log('浏览器语音播放结束');
      isSpeakingRef.current = false
      setIsPlaying(false)
      setCurrentProgress(0)
      setCurrentTextIndex(0)
      stopProgressSimulation()
      if (onSpeechEnd) {
        onSpeechEnd()
      }
    }
    
    utterance.onerror = (error) => {
      console.error('浏览器语音播放错误:', error);
      isSpeakingRef.current = false
      setIsPlaying(false)
      setCurrentProgress(0)
      setCurrentTextIndex(0)
      stopProgressSimulation()
    }
    
    speechSynthesis.speak(utterance)
    speechRef.current = utterance
  }

  const stopSpeech = () => {
    if (speechRef.current) {
      // Check if it's an HTMLAudioElement (from Xunfei API)
      if (speechRef.current instanceof HTMLAudioElement) {
        speechRef.current.pause()
        speechRef.current.currentTime = 0
      } else {
        // It's a SpeechSynthesisUtterance (browser speech)
        speechSynthesis.cancel()
      }
      speechRef.current = null
      isSpeakingRef.current = false
      setIsPlaying(false)
      setCurrentProgress(0)
      setCurrentTextIndex(0)
      stopProgressSimulation()
    }
  }

  const togglePlayPause = () => {
    if (isPlaying) {
      stopSpeech()
    } else {
      speakContent(currentPageRef.current, currentTextIndex)
    }
  }

  // Voice backward functionality
  const voiceBackward = () => {
    stopSpeech()
    // Rewind by 2 chunks (adjustable)
    const newTextIndex = Math.max(0, currentTextIndex - 2)
    speakContent(currentPageRef.current, newTextIndex)
  }

  // Voice forward functionality
  const voiceForward = () => {
    stopSpeech()
    // Fast forward by 2 chunks (adjustable)
    const newTextIndex = Math.min(totalChunksRef.current - 1, currentTextIndex + 2)
    speakContent(currentPageRef.current, newTextIndex)
  }

  // Voice stop functionality
  const voiceStop = () => {
    stopSpeech()
  }

  const startProgressSimulation = (startChunkIndex: number, totalChunks: number) => {
    stopProgressSimulation()
    
    // Calculate initial progress based on start chunk
    const initialProgress = (startChunkIndex / totalChunks) * 100
    setCurrentProgress(initialProgress)
    
    // Simulate progress based on chunks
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

  const stopProgressSimulation = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current)
      progressIntervalRef.current = null
    }
  }

  // Reset and auto-play when page changes
  useEffect(() => {
    stopSpeech()
    setCurrentProgress(0)
    setCurrentTextIndex(0)
    
    // Auto-play speech when page changes
    speakContent(activePage)
  }, [activePage])

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopSpeech()
      stopProgressSimulation()
    }
  }, [])

  return (
    <div className="voice-player-container">
      <div className="voice-player">
        {/* Voice backward button */}
        <button 
          className="voice-control-button"
          onClick={voiceBackward}
          aria-label="语音后退"
        >
          <RewindIcon size={20} color="#3b82f6" />
        </button>

        {/* Play/Pause button */}
        <button 
          className="voice-control-button primary"
          onClick={togglePlayPause}
          aria-label={isPlaying ? "暂停" : "播放"}
        >
          {isPlaying ? <PauseIcon size={24} color="#ffffff" /> : <PlayIcon size={24} color="#ffffff" />}
        </button>

        {/* Voice forward button */}
        <button 
          className="voice-control-button"
          onClick={voiceForward}
          aria-label="语音快进"
        >
          <ForwardIcon size={20} color="#3b82f6" />
        </button>

        {/* Voice stop button */}
        <button 
          className="voice-control-button"
          onClick={voiceStop}
          aria-label="停止语音"
        >
          <StopIcon size={20} color="#3b82f6" />
        </button>

        {/* Progress bar */}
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

export default VoicePlayer
