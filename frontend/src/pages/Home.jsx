import React from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import { Sparkles, Bot, Database, Cloud, LineChart, Zap, ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  // Priority-ordered services - Add more here!
  const services = [
    {
      id: 1,
      icon: <Bot size={36} />,
      title: 'AI Automation & GenAI',
      description: 'Production-ready AI copilots, intelligent agents, and workflow automation. From concept to deployment, including early expertise in AI robotics for smart devices and kiosks.'
    },
    {
      id: 2,
      icon: <Database size={36} />,
      title: 'Data Engineering & Platforms',
      description: 'Scalable lakehouse architectures, real-time and batch pipelines, and reusable data products. The foundation for all your AI and analytics initiatives.'
    },
    {
      id: 3,
      icon: <Cloud size={36} />,
      title: 'Cloud Platforms & Modernization',
      description: 'Cloud-agnostic expertise across AWS, Azure, and GCP. Seamless migrations, performance tuning, and proactive cost optimization for reduced TCO.'
    },
    {
      id: 4,
      icon: <LineChart size={36} />,
      title: 'Data Analytics & Insights',
      description: 'Self-service BI, operational dashboards, and KPI tracking. Transform raw data into actionable insights that drive business decisions.'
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
              <span>End-to-End Data & AI Excellence</span>
            </div>
            <h1 className="heading-hero">
              From Messy Data to Production AI
            </h1>
            <p className="body-large" style={{ maxWidth: '800px', margin: '1.5rem auto 0' }}>
              We deliver complete solutions—from raw data and pipelines to deployed AI models and automated workflows. 
              Not just dashboards or proof-of-concepts, but scalable, production-ready systems that drive real ROI.
            </p>
            <div className="hero-cta">
              <Link to="/contact" className="btn-primary">
                start your project <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
              </Link>
              <Link to="/about" className="btn-secondary">
                our approach
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="trusted-section">
        <div className="container">
          <div className="trusted-title">Trusted Across Industries</div>
          <div className="trusted-logos">
            <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: '600' }}>Telecom</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: '600' }}>E-Commerce</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: '600' }}>Finance</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: '600' }}>Climate Tech</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontWeight: '600' }}>High Tech</span>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Why Data AI Activator</span>
            <h2 className="heading-1">Built for Real-World Impact</h2>
            <p className="body-medium mt-2" style={{ color: 'var(--text-secondary)', maxWidth: '750px', margin: '1rem auto 0' }}>
              We're not body-leasers or buzzword chasers. We're your long-term partner in building scalable, cost-efficient, and future-proof data and AI systems.
            </p>
          </div>

          <div className="features-grid mt-5">
            <div className="feature-item">
              <div className="feature-icon">
                <Zap size={28} />
              </div>
              <h3 className="heading-3" style={{ marginTop: '1rem' }}>Fast, Senior Delivery</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
                16+ years of hands-on experience means rapid turnaround without sacrificing quality. Templates, proven patterns, and battle-tested expertise.
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <Cloud size={28} />
              </div>
              <h3 className="heading-3" style={{ marginTop: '1rem' }}>Cloud-Agnostic Mastery</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
                Deep expertise across AWS, Azure, and GCP. Single-cloud, multi-cloud, or migrations—we speak all dialects fluently.
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <Database size={28} />
              </div>
              <h3 className="heading-3" style={{ marginTop: '1rem' }}>Cost-Aware Engineering</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
                Proactive cloud cost optimization and lean pipelines. We design for efficiency and reduced TCO from day one.
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <Bot size={28} />
              </div>
              <h3 className="heading-3" style={{ marginTop: '1rem' }}>Production AI, Not Hype</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
                Real AI copilots and intelligent agents that work. Including early advantage in AI robotics for smart devices and automation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Services</span>
            <h2 className="heading-1">Comprehensive Solutions, Real Results</h2>
            <p className="body-medium mt-2" style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '1rem auto 0' }}>
              From startups to enterprises, we deliver data and AI solutions that scale with your ambition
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

      {/* Case Studies Teaser */}
      <section className="cases-section section" style={{ background: 'var(--bg-dark-secondary)', borderTop: '1px solid var(--border-primary)', borderBottom: '1px solid var(--border-primary)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Proven Track Record</span>
            <h2 className="heading-1">Real Projects, Measurable Impact</h2>
          </div>

          <div className="cases-grid mt-5">
            <div className="case-card">
              <span className="case-label">Telecom</span>
              <h3 className="heading-3" style={{ marginTop: '1rem' }}>Real-Time Customer Analytics</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
                Built end-to-end streaming pipelines enabling live monitoring and faster operational decisions at scale.
              </p>
            </div>

            <div className="case-card">
              <span className="case-label">Global Enterprise</span>
              <h3 className="heading-3" style={{ marginTop: '1rem' }}>Cloud Cost Optimization</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
                Reduced cloud spend while upgrading pipelines, governance, and CI/CD. Platform now AI-ready at scale.
              </p>
            </div>

            <div className="case-card">
              <span className="case-label">Climate Tech</span>
              <h3 className="heading-3" style={{ marginTop: '1rem' }}>Satellite & IoT Lakehouse</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
                Designed scalable lakehouse for satellite and IoT data with standardized workflows and improved maintainability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-card">
            <h2 className="heading-1">Ready to Build Production-Ready AI?</h2>
            <p className="body-large mt-3" style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '1.5rem auto 0' }}>
              Whether you're a startup with an idea or an enterprise modernizing legacy systems, let's create scalable solutions that deliver real ROI.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn-primary">
                start a conversation <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;