import { useState } from 'react'
import './App.css'
import FixedBackground from './components/FixedBackground'
import Header from './components/Header'
import ContentScroller from './components/ContentScroller'
import BrandSlogan from './components/BrandSlogan'
import AboutUs from './components/AboutUs'
import ServiceMode from './components/ServiceMode'
import DeliveryAbility from './components/DeliveryAbility'
import ProfessionalOPS from './components/ProfessionalOPS'
import SoftwareOutsourcing from './components/SoftwareOutsourcing'
import IntegratedPlatform from './components/IntegratedPlatform'
import DailyEngineering from './components/DailyEngineering'
import VoicePlayer from './components/VoicePlayer'

function App() {
  const [activePage, setActivePage] = useState(0)
  const [isAutoPaused, setIsAutoPaused] = useState(false)
  const [isManualMode, setIsManualMode] = useState(false)

  // Handle speech end event for auto-scrolling
  const handleSpeechEnd = () => {
    // Auto-scroll to next page only if in auto mode and not paused
    if (!isManualMode && !isAutoPaused) {
      const totalPages = 8
      const nextPage = (activePage + 1) % totalPages
      setActivePage(nextPage)
    }
  }

  return (
    <div className="App">
      <FixedBackground />
      <Header />
      
      <ContentScroller 
        activePage={activePage} 
        setActivePage={setActivePage}
        isAutoPaused={isAutoPaused}
        setIsAutoPaused={setIsAutoPaused}
        isManualMode={isManualMode}
        setIsManualMode={setIsManualMode}
      >
        <BrandSlogan />
        <AboutUs />
        <ServiceMode />
        <DeliveryAbility />
        <ProfessionalOPS />
        <SoftwareOutsourcing />
        <IntegratedPlatform />
        <DailyEngineering />
      </ContentScroller>
      
      {/* Voice Player */}
      <VoicePlayer 
        activePage={activePage} 
        totalPages={8} 
        onPageChange={setActivePage}
        onSpeechEnd={handleSpeechEnd}
      />
    </div>
  )
}

export default App