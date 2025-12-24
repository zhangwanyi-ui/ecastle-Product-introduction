import ContentCard from './ContentCard'
import ListItem from './ListItem'
import { ShieldIcon, UsersIcon, LockIcon, CheckIcon } from './Icons'

const DeliveryAbility = () => {
  return (
    <ContentCard>
      <div className="brand-circle mb-6">
        <ShieldIcon size={40} color="#ffffff" />
      </div>
      <h2 className="text-xl md:text-2xl text-primary mb-6 font-bold">可信赖的交付能力</h2>
      <p className="text-mediumGray text-center leading-relaxed mb-8 max-w-lg">
        别人做专，我们做全。紧随技术前沿和长期实践积累，是我们兑现客户项目预期的底气。
      </p>
      <div className="list-container">
        <ListItem text="多专业融合的服务团队" icon={<UsersIcon size={20} color="#3b82f6" />} />
        <ListItem text="工程交付的全过程保障能力" icon={<LockIcon size={20} color="#3b82f6" />} />
        <ListItem text="项目评审与安全合规经验" icon={<CheckIcon size={20} color="#3b82f6" />} />
        <ListItem text="与主流厂商的深度合作" icon={<UsersIcon size={20} color="#3b82f6" />} />
      </div>
    </ContentCard>
  )
}

export default DeliveryAbility