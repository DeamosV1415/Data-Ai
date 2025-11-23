import React from 'react';
import FounderCard from '../components/FounderCard';
import { Target, Eye, Award } from 'lucide-react';
import './About.css';

const About = () => {
  // Reusable founders data structure - Add more founders here!
  const founders = [
    {
      id: 1,
      name: 'Aapt Bhatt',
      role: 'Founder & CEO',
      bio: 'Visionary leader with over a decade of experience in data science and AI implementation across Fortune 500 companies.',
      imageUrl: 'https://via.placeholder.com/300x300/E4EDF8/232323?text=Aapt+Bhatt',
      linkedIn: '#',
      twitter: '#'
    }
    // Add more founders using the same structure:
    // {
    //   id: 2,
    //   name: 'Jane Smith',
    //   role: 'CTO',
    //   bio: 'Tech innovator...',
    //   imageUrl: 'url',
    //   linkedIn: '#',
    //   twitter: '#'
    // }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero-section">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="heading-hero">About Us</h1>
            <p className="body-large mt-3" style={{ maxWidth: '800px', margin: '1.5rem auto 0' }}>
              Pioneering the future of data-driven innovation
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section section">
        <div className="container">
          <div className="story-content">
            <h2 className="heading-1">Our Story</h2>
            <div className="story-text mt-4">
              <p className="body-medium mb-3">
                Data AI Activator was born from a simple observation: businesses were drowning in data
                but starving for insights. In 2019, our founder Aapt Bhatt recognized that the gap between
                data collection and actionable intelligence was costing companies billions in missed opportunities.
              </p>
              <p className="body-medium mb-3">
                After years of working with Fortune 500 companies and witnessing the transformative power
                of properly implemented AI and data solutions, Aapt decided to democratize access to
                enterprise-grade data capabilities. The mission was clear: make sophisticated data and AI
                solutions accessible to organizations of all sizes.
              </p>
              <p className="body-medium">
                Starting from a small office in Rotterdam, we've grown into a remote-first company serving
                clients across Europe and beyond. What sets us apart isn't just our technical expertise—it's
                our commitment to understanding each client's unique challenges and crafting solutions that
                deliver real, measurable impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section section" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <h2 className="heading-1" style={{ textAlign: 'center' }}>Our Values</h2>
          <div className="values-grid mt-5">
            <div className="value-card">
              <div className="value-icon">
                <Target size={32} />
              </div>
              <h3 className="heading-3 mt-3">Mission</h3>
              <p className="body-small mt-2" style={{ color: 'var(--text-secondary)' }}>
                Empower organizations to unlock the full potential of their data through innovative AI
                and analytics solutions that drive sustainable growth.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Eye size={32} />
              </div>
              <h3 className="heading-3 mt-3">Vision</h3>
              <p className="body-small mt-2" style={{ color: 'var(--text-secondary)' }}>
                A world where every business, regardless of size, has access to enterprise-grade data
                intelligence that transforms decision-making.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Award size={32} />
              </div>
              <h3 className="heading-3 mt-3">Excellence</h3>
              <p className="body-small mt-2" style={{ color: 'var(--text-secondary)' }}>
                We're committed to delivering solutions that exceed expectations, combining technical
                expertise with deep industry knowledge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="founders-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Meet Our Founder</h2>
            <p className="body-medium mt-2" style={{ color: 'var(--text-secondary)' }}>
              The visionary behind Data AI Activator
            </p>
          </div>

          <div className="founders-grid mt-5">
            {founders.map((founder) => (
              <FounderCard
                key={founder.id}
                name={founder.name}
                role={founder.role}
                bio={founder.bio}
                imageUrl={founder.imageUrl}
                linkedIn={founder.linkedIn}
                twitter={founder.twitter}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;