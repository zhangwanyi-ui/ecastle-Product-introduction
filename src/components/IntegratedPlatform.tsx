import ContentCard from './ContentCard'
import ListItem from './ListItem'

const IntegratedPlatform = () => {
  return (
    <ContentCard>
      <div className="service-tag mb-4">我们的服务菜单</div>
      <h2 className="text-xl md:text-2xl text-primary mb-4 font-bold">业务一体化平台</h2>
      <p className="text-mediumGray text-xs md:text-sm text-center leading-relaxed mb-3 max-w-lg">
        自主知识产权的共享协同平台，助力企业实现数字化运营升级。
      </p>
      <div className="w-32 h-24 rounded-lg shadow-md mb-6 mt-4 overflow-hidden mx-auto">
        <img 
          src="https://img.freepik.com/free-vector/digital-transformation-concept-illustration_114360-4761.jpg?w=320&h=240&fit=crop" 
          alt="业务平台" 
          className="w-full h-full object-cover" 
        />
      </div>
      <div className="service-grid">
        <ListItem text="多场景的协作空间" />
        <ListItem text="数据驱动的流程再造" />
        <ListItem text="团队协同的在线互动" />
        <ListItem text="多终端的随时融入" />
      </div>
    </ContentCard>
  )
}

export default IntegratedPlatform