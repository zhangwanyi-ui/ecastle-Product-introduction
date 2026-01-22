import ContentCard from './ContentCard'
import ListItem from './ListItem'
import { RefreshIcon, PhoneIcon, PlugIcon, PackageIcon, CalendarIcon } from './Icons'

const ServiceMode = () => {
  return (
    <ContentCard>
      <div className="flex flex-col items-center mb-6">
        <div className="brand-circle w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mb-3">
          <RefreshIcon size={28} color="#ffffff" />
        </div>
      </div>
      <h2 className="text-xl md:text-2xl text-primary mb-6 font-bold">你身边的多面手</h2>
      <p className="text-mediumGray text-xs md:text-sm text-center leading-relaxed mb-6 max-w-lg">
        欢迎加入我们的360度服务计划。多专业融合的独特能力，让你的IT服务运营事务由繁到简。
      </p>

      <div className="list-container">
        <ListItem text="随时响应技术事务" icon={<PhoneIcon size={20} color="#3b82f6" />} />
        <ListItem text="充当项目落地的技术接口" icon={<PlugIcon size={20} color="#3b82f6" />} />
        <ListItem text="完成常态化工程的可靠交付" icon={<PackageIcon size={20} color="#3b82f6" />} />
        <ListItem text="辅助持续规划的有效性" icon={<CalendarIcon size={20} color="#3b82f6" />} />
      </div>
    </ContentCard>
  )
}

export default ServiceMode