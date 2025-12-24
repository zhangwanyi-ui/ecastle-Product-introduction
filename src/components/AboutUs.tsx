import ContentCard from './ContentCard'
import ListItem from './ListItem'
import { BuildingIcon, CalendarIcon, FlaskIcon, BarChartIcon, DollarSignIcon } from './Icons'

const AboutUs = () => {
  return (
    <ContentCard>
      <div className="brand-circle mb-6 animate-pulse">
        <BuildingIcon size={40} color="#ffffff" />
      </div>
      <h2 className="text-2xl text-primary mb-6 font-bold">认识我们</h2>
      <p className="text-mediumGray text-center leading-relaxed mb-8 max-w-lg">
        我们是一家专业化的IT服务企业，长期致力于将前沿技术成果转化为你的业务创新动力。
      </p>
      <div className="list-container">
        <ListItem text="20余年从业经验" icon={<CalendarIcon size={20} color="#3b82f6" />} />
        <ListItem text="始终专注于技术实践" icon={<FlaskIcon size={20} color="#3b82f6" />} />
        <ListItem text="政企、医疗、教育领域案例积累" icon={<BarChartIcon size={20} color="#3b82f6" />} />
        <ListItem text="服务合同收入的显著占比" icon={<DollarSignIcon size={20} color="#3b82f6" />} />
      </div>
    </ContentCard>
  )
}

export default AboutUs