import { CheckIcon } from './Icons'

const ListItem = ({ text, icon, showIcon = true }: { text: string; icon?: React.ReactNode; showIcon?: boolean }) => {
  return (
    <div className="list-item">
      {showIcon && (
        <div className="list-item-icon">
          {icon || <CheckIcon size={20} color="#3b82f6" />}
        </div>
      )}
      <div className="text-lg font-medium">{text}</div>
    </div>
  )
}

export default ListItem