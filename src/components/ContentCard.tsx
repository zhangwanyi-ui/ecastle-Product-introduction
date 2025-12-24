import React from 'react'

const ContentCard = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="content-card">
      {children}
    </div>
  )
}

export default ContentCard
