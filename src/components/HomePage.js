import React from 'react';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Connecting Farmers to Factories</h1>
          <p>We bridge the gap between local farmers and industrial factories, ensuring quality seeds reach their destination while supporting agricultural communities.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">
              <i className="fas fa-handshake"></i> Partner With Us
            </button>
            <button className="btn btn-secondary">
              <i className="fas fa-info-circle"></i> Learn More
            </button>
          </div>
        </div>
        <div className="hero-image">
          <i className="fas fa-seedling"></i>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>About AgriSeed Connect</h2>
            <p>Your trusted partner in seed trading and agricultural supply chain management</p>
          </div>
          <div className="about-cards">
            <div className="about-card">
              <div className="card-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Farmer Support</h3>
              <p>We provide fair prices and reliable payment systems to support local farming communities.</p>
            </div>
            <div className="about-card">
              <div className="card-icon">
                <i className="fas fa-industry"></i>
              </div>
              <h3>Factory Supply</h3>
              <p>We ensure consistent quality and timely delivery of seeds to industrial processing facilities.</p>
            </div>
            <div className="about-card">
              <div className="card-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Quality Assurance</h3>
              <p>Rigorous quality control processes ensure only the best seeds reach our factory partners.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Comprehensive seed trading and supply chain solutions</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-truck"></i>
              </div>
              <h3>Logistics & Transport</h3>
              <p>Efficient transportation and delivery services from farm to factory.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-microscope"></i>
              </div>
              <h3>Quality Testing</h3>
              <p>Comprehensive seed quality analysis and certification services.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-calculator"></i>
              </div>
              <h3>Price Management</h3>
              <p>Fair pricing strategies that benefit both farmers and factories.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-database"></i>
              </div>
              <h3>Inventory Management</h3>
              <p>Advanced tracking and management of seed inventory and transactions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Process</h2>
            <p>How we connect farmers to factories efficiently</p>
          </div>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Farmer Registration</h3>
                <p>Farmers register with us and provide details about their seed varieties and quantities.</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Quality Assessment</h3>
                <p>Our team assesses seed quality and determines fair market prices.</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Purchase & Collection</h3>
                <p>We purchase seeds from farmers and arrange for collection and transportation.</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Processing & Storage</h3>
                <p>Seeds are processed, cleaned, and stored in our facilities.</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <div className="step-content">
                <h3>Factory Delivery</h3>
                <p>Quality-assured seeds are delivered to factory partners on schedule.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Farmers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Factories</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Tonnes Delivered</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;






