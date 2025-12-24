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
import GlobalVoiceControl from './components/GlobalVoiceControl'

function App() {
  const [activePage, setActivePage] = useState(0)

  return (
    <div className="App">
      <FixedBackground />
      <Header />
      

      
      {/* Global voice control button */}
      <GlobalVoiceControl activePage={activePage} />
      
      <ContentScroller activePage={activePage} setActivePage={setActivePage}>
        <BrandSlogan />
        <AboutUs />
        <ServiceMode />
        <DeliveryAbility />
        <ProfessionalOPS />
        <SoftwareOutsourcing />
        <IntegratedPlatform />
        <DailyEngineering />
      </ContentScroller>
    </div>
  )
}

export default App