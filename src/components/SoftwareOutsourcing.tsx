import ContentCard from './ContentCard'
import ListItem from './ListItem'

const SoftwareOutsourcing = () => {
  return (
    <ContentCard>
      <div className="service-tag mb-4">我们的服务菜单</div>
      <h2 className="text-xl md:text-2xl text-primary mb-4 font-bold">软件外包服务方案</h2>
      <p className="text-mediumGray text-xs md:text-sm text-center leading-relaxed mb-3 max-w-lg">
        聚焦数据资产、移动应用、人工智能等复杂技术体系，提供高效外包支持。
      </p>
      <div className="w-32 h-24 rounded-lg shadow-md mb-6 mt-4 overflow-hidden mx-auto">
        <img 
          src="https://img.freepik.com/free-vector/software-development-process-illustration_114360-1518.jpg?w=320&h=240&fit=crop" 
          alt="软件开发" 
          className="w-full h-full object-cover" 
        />
      </div>
      <div className="service-grid">
        <ListItem text="硬件加速" />
        <ListItem text="AI算法应用" />
        <ListItem text="异构语言融合" />
        <ListItem text="海量数据处理" />
      </div>
    </ContentCard>
  )
}

export default SoftwareOutsourcing