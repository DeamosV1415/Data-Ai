import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable ServiceCard Component
 * 
 * Usage:
 * <ServiceCard
 *   icon={<YourIcon size={36} />}
 *   title="Service Title"
 *   description="Service description"
 * />
 */
const ServiceCard = ({ icon, title, description }) => {
  return (
    <div className="service-card">
      <div className="service-icon">
        {icon}
      </div>
      <h3 className="heading-3" style={{ marginTop: '1.5rem' }}>{title}</h3>
      <p className="body-small" style={{ color: 'var(--text-secondary)', flexGrow: 1, marginTop: '1rem' }}>
        {description}
      </p>
      <div className="service-arrow" style={{ marginTop: '1.5rem' }}>
        <ArrowRight size={22} />
      </div>
    </div>
  );
};

export default ServiceCard;