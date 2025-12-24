import React, { useRef, useEffect } from 'react'

interface ContentScrollerProps {
  children: React.ReactNode
  activePage: number
  setActivePage: (page: number) => void
}

const ContentScroller: React.FC<ContentScrollerProps> = ({ 
  children, 
  activePage, 
  setActivePage 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const totalPages = React.Children.count(children)

  // Define voice content for each page
  const voiceContent = [
    { 
      title: '品牌标语', 
      content: '陆融通达，你身边的IT服务专家。专注IT服务，助力业务创新。' 
    },
    { 
      title: '认识我们', 
      content: '我们是一家专业化的IT服务企业，长期致力于将前沿技术成果转化为你的业务创新动力。拥有20余年从业经验，始终专注于技术实践，在政企、医疗、教育领域积累了丰富案例，服务合同收入占比显著。' 
    },
    { 
      title: '服务模式', 
      content: '你身边的多面手。欢迎加入我们的360度服务计划。多专业融合的独特能力，让你的IT服务运营事务由繁到简。随时响应技术事务，充当项目落地的技术接口，完成常态化工程的可靠交付，辅助持续规划的有效性。' 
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

  const scrollToPage = (index: number) => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const pageWidth = container.clientWidth
    container.scrollTo({
      left: pageWidth * index,
      behavior: 'smooth'
    })
    setActivePage(index)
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

  return (
    <div className="relative">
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
      
      {/* Left arrow button */}
      <button 
        onClick={() => scrollToPage(Math.max(0, activePage - 1))}
        className="arrow-button left"
        aria-label="Previous page"
      >
        ←
      </button>
      
      {/* Right arrow button */}
      <button 
        onClick={() => scrollToPage(Math.min(totalPages - 1, activePage + 1))}
        className="arrow-button right"
        aria-label="Next page"
      >
        →
      </button>
      

    </div>
  )
}

export default ContentScroller