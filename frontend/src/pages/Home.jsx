import React from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import { BarChart3, Bot, Database, Cloud, Sparkles } from 'lucide-react';
import './Home.css';

const Home = () => {
  // Reusable services data structure - Add more services here!
  const services = [
    {
      id: 1,
      icon: <BarChart3 size={32} />,
      title: 'Data Analytics',
      description: 'Transform raw data into actionable insights with advanced analytics solutions that drive informed decision-making.',
      accentColor: 'purple'
    },
    {
      id: 2,
      icon: <Bot size={32} />,
      title: 'AI Automation',
      description: 'Streamline your operations with intelligent automation that reduces costs and increases efficiency.',
      accentColor: 'blue'
    },
    {
      id: 3,
      icon: <Database size={32} />,
      title: 'Data Engineering',
      description: 'Build robust data pipelines and infrastructure that scale with your business needs.',
      accentColor: 'orange'
    },
    {
      id: 4,
      icon: <Cloud size={32} />,
      title: 'Cloud Data Platforms',
      description: 'Leverage modern cloud technologies to build scalable, secure, and high-performance data platforms.',
      accentColor: 'pink'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Empowering Data-Driven Decisions</span>
            </div>
            <h1 className="heading-hero mt-3">
              Transform Your Business with Data & AI
            </h1>
            <p className="body-large mt-4" style={{ maxWidth: '700px', margin: '1.5rem auto 0' }}>
              We deliver cutting-edge data and AI solutions that unlock your organization's potential.
              From analytics to automation, we're your partner in digital transformation.
            </p>
            <div className="hero-cta mt-5">
              <Link to="/contact" className="btn-primary">
                Start Your Journey
              </Link>
              <Link to="/about" className="btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="heading-1">Our Services</h2>
            <p className="body-medium mt-2" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto 0' }}>
              Comprehensive solutions designed to accelerate your data and AI initiatives
            </p>
          </div>

          <div className="services-grid mt-5">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.description}
                accentColor={service.accentColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-card">
            <h2 className="heading-1">Ready to Transform Your Data?</h2>
            <p className="body-large mt-3" style={{ color: 'var(--text-secondary)' }}>
              Let's discuss how our AI and data solutions can drive your business forward.
            </p>
            <div className="cta-buttons mt-4">
              <Link to="/contact" className="btn-primary">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;