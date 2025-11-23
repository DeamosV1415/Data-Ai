import React from 'react';
import { Linkedin, Twitter } from 'lucide-react';

/**
 * Reusable FounderCard Component
 * 
 * Usage:
 * <FounderCard
 *   name="Founder Name"
 *   role="Position/Title"
 *   bio="Brief bio or description"
 *   imageUrl="https://placeholder-image-url"
 *   linkedIn="#"
 *   twitter="#"
 * />
 */
const FounderCard = ({ name, role, bio, imageUrl, linkedIn, twitter }) => {
  return (
    <div className="founder-card">
      <div className="founder-image-container">
        <img
          src={imageUrl || 'https://via.placeholder.com/200x200/cccccc/666666?text=Founder'}
          alt={name}
          className="founder-image"
        />
      </div>
      <div className="founder-info">
        <h3 className="heading-3">{name}</h3>
        <p className="founder-role">{role}</p>
        <p className="body-small mt-2" style={{ color: 'var(--text-secondary)' }}>
          {bio}
        </p>
        {(linkedIn || twitter) && (
          <div className="founder-socials">
            {linkedIn && (
              <a href={linkedIn} className="founder-social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            )}
            {twitter && (
              <a href={twitter} className="founder-social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FounderCard;