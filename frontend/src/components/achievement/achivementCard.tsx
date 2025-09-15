import React from 'react';

type AchievementCardProps = {
  icon: React.ReactNode;
  title: string;
  description?: string;
};

const AchievementCard: React.FC<AchievementCardProps> = ({ icon, title, description }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '16px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    background: '#fff',
    width: '160px',
    minHeight: '180px',
  }}>
    <div style={{ fontSize: '48px', marginBottom: '12px' }}>
      {icon}
    </div>
    <div style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '8px', textAlign: 'center' }}>
      {title}
    </div>
    {description && (
      <div style={{ fontSize: '14px', color: '#666', textAlign: 'center' }}>
        {description}
      </div>
    )}
  </div>
);

export default AchievementCard;