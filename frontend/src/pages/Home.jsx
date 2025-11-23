import React from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import { BarChart3, Bot, Database, Cloud, Sparkles, ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  // Reusable services data structure - Add more services here!
  const services = [
    {
      id: 1,
      icon: <BarChart3 size={36} />,
      title: 'Data Analytics',
      description: 'Turn raw data into actionable insights with advanced analytics that drive smarter decisions and measurable business outcomes.'
    },
    {
      id: 2,
      icon: <Bot size={36} />,
      title: 'AI Automation',
      description: 'Streamline your operations with intelligent automation that reduces costs, increases efficiency, and delivers measurable results.'
    },
    {
      id: 3,
      icon: <Database size={36} />,
      title: 'Data Engineering',
      description: 'Design scalable, high-performance data pipelines and architectures that power your analytics and business intelligence systems.'
    },
    {
      id: 4,
      icon: <Cloud size={36} />,
      title: 'Cloud Data Platforms',
      description: 'Leverage modern cloud technologies to build scalable, secure, and high-performance data platforms for your business.'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>Empowering Data-Driven Innovation</span>
            </div>
            <h1 className="heading-hero">
              Fuel Innovation with Data and AI
            </h1>
            <p className="body-large" style={{ maxWidth: '700px', margin: '1.5rem auto 0' }}>
              Transform challenges into opportunities with intelligent insights. We deliver cutting-edge data and AI solutions that unlock your organization's potential.
            </p>
            <div className="hero-cta">
              <Link to="/contact" className="btn-primary">
                contact us <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
              </Link>
              <Link to="/about" className="btn-secondary">
                learn more
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="trusted-section">
        <div className="container">
          <div className="trusted-title">Trusted by Industry Leaders</div>
          <div className="trusted-logos">
            <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: '600' }}>DHL</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: '600' }}>Rabobank</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: '600' }}>ASML</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: '600' }}>NN Group</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Services</span>
            <h2 className="heading-1">How We Accelerate Your AI Journey</h2>
            <p className="body-medium mt-2" style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '1rem auto 0' }}>
              Comprehensive data and AI solutions designed to deliver measurable outcomes and drive business growth
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.description}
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
            <p className="body-large mt-3" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '1.5rem auto 0' }}>
              Let's discuss how our AI and data solutions can drive your business forward and deliver measurable results.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn-primary">
                get in touch <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;