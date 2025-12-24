import ContentCard from './ContentCard'
import ListItem from './ListItem'

const DailyEngineering = () => {
  return (
    <ContentCard>
      <div className="service-tag mb-4">我们的服务菜单</div>
      <h2 className="text-xl md:text-2xl text-primary mb-4 font-bold">日常工程服务方案</h2>
      <p className="text-mediumGray text-xs md:text-sm text-center leading-relaxed mb-3 max-w-lg">
        匹配业务特点与工作习惯，快速响应业务变化和工程变更需求。
      </p>
      <div className="w-32 h-24 rounded-lg shadow-md mb-6 mt-4 overflow-hidden mx-auto">
        <img 
          src="https://img.freepik.com/free-vector/engineering-maintenance-icon-set_1284-11553.jpg?w=320&h=240&fit=crop" 
          alt="日常工程" 
          className="w-full h-full object-cover" 
        />
      </div>
      <div className="service-grid">
        <ListItem text="智能楼宇" />
        <ListItem text="数字园区" />
        <ListItem text="企业网络建设" />
        <ListItem text="安防监控" />
      </div>
    </ContentCard>
  )
}

export default DailyEngineering