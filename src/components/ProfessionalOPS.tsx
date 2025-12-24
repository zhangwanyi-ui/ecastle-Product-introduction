import ContentCard from './ContentCard'
import ListItem from './ListItem'

const ProfessionalOPS = () => {
  return (
    <ContentCard>
      <div className="service-tag mb-4">我们的服务菜单</div>
      <h2 className="text-xl md:text-2xl text-primary mb-4 font-bold">专业运维服务方案</h2>
      <p className="text-mediumGray text-xs md:text-sm text-center leading-relaxed mb-3 max-w-lg">
        确保数据中心的稳定运行和安全合规，我们的服务更专业。
      </p>
      <div className="w-32 h-24 rounded-lg shadow-md mb-6 mt-4 overflow-hidden mx-auto">
        <img 
          src="https://img.freepik.com/free-vector/data-center-illustration_114360-6222.jpg?w=320&h=240&fit=crop" 
          alt="数据中心" 
          className="w-full h-full object-cover" 
        />
      </div>
      <div className="service-grid">
        <ListItem text="应用性能优化" />
        <ListItem text="安全运维管理" />
        <ListItem text="复杂事件响应" />
        <ListItem text="重大活动保障" />
      </div>
    </ContentCard>
  )
}

export default ProfessionalOPS