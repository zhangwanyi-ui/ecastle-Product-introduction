import ContentCard from './ContentCard'
import { BriefcaseIcon } from './Icons'

const BrandSlogan = () => {
  return (
    <ContentCard>
      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full">
        <div className="w-full text-center" style={{ width: '100%', maxWidth: '32rem' }}>
          <h1 className="mb-8 gradient-text font-bold text-3xl md:text-5xl leading-tight">
            陆融通达
          </h1>
          <p className="text-mediumGray text-center text-base md:text-xl mb-10">
            你身边的IT服务专家
          </p>
          <div className="brand-circle">
            <BriefcaseIcon size={40} color="#ffffff" />
          </div>
          <p className="text-darkGray/80 text-sm md:text-base mt-10 mb-10">
            专注IT服务 · 助力业务创新
          </p>
          {/* Add empty service-grid to ensure consistent width with other pages */}
          <div className="service-grid">
            <div className="h-0"></div>
            <div className="h-0"></div>
            <div className="h-0"></div>
            <div className="h-0"></div>
          </div>
        </div>
      </div>
    </ContentCard>
  )
}

export default BrandSlogan