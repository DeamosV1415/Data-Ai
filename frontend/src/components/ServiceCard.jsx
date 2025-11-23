import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable ServiceCard Component
 * 
 * Usage:
 * <ServiceCard
 *   icon={<YourIcon size={32} />}
 *   title="Service Title"
 *   description="Service description"
 *   accentColor="purple" // purple, blue, orange, pink, green, grey
 * />
 */
const ServiceCard = ({ icon, title, description, accentColor = 'purple' }) => {
  const accentClass = `accent-${accentColor}`;

  return (
    <div className={`service-card ${accentClass}`}>
      <div className="service-icon">
        {icon}
      </div>
      <h3 className="heading-3 mt-3">{title}</h3>
      <p className="body-small mt-2" style={{ color: 'var(--text-secondary)', flexGrow: 1 }}>
        {description}
      </p>
      <div className="service-arrow mt-3">
        <ArrowRight size={20} />
      </div>
    </div>
  );
};

export default ServiceCard;