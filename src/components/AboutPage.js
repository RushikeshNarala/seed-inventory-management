import React from 'react';
import './AboutPage.css';

function AboutPage() {
  return (
    <div className="about-page">
      <div className="container">
        {/* Hero Section */}
        <section className="page-hero">
          <h1>About AgriSeed Connect</h1>
          <p>Your trusted partner in seed trading and agricultural supply chain management</p>
        </section>

        {/* Mission Section */}
        <section className="mission-section">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>To bridge the gap between local farmers and industrial factories, creating a sustainable and profitable ecosystem for all stakeholders in the agricultural supply chain.</p>
              <p>We believe in fair trade practices, quality assurance, and supporting local farming communities while meeting the demands of industrial processing facilities.</p>
            </div>
            <div className="mission-image">
              <i className="fas fa-handshake"></i>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-balance-scale"></i>
              </div>
              <h3>Fair Trade</h3>
              <p>We ensure fair prices for farmers while maintaining competitive rates for factories.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-award"></i>
              </div>
              <h3>Quality First</h3>
              <p>Rigorous quality control processes ensure only the best seeds reach our partners.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>Community Support</h3>
              <p>We actively support local farming communities through education and fair practices.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Sustainability</h3>
              <p>Promoting sustainable agricultural practices for a better future.</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2>Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">
                <i className="fas fa-user"></i>
              </div>
              <h3>Ramesh Kumar</h3>
              <p className="member-role">Founder & CEO</p>
              <p className="member-desc">20+ years of experience in agricultural trading and supply chain management.</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <i className="fas fa-user"></i>
              </div>
              <h3>Priya Sharma</h3>
              <p className="member-role">Operations Manager</p>
              <p className="member-desc">Expert in logistics and quality control processes.</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <i className="fas fa-user"></i>
              </div>
              <h3>Ajay Patel</h3>
              <p className="member-role">Quality Assurance</p>
              <p className="member-desc">Specialist in seed quality testing and certification.</p>
            </div>
          </div>
        </section>

        {/* History Section */}
        <section className="history-section">
          <h2>Our Journey</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2018</div>
              <div className="timeline-content">
                <h3>Company Founded</h3>
                <p>Started with a vision to connect local farmers with industrial factories.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2019</div>
              <div className="timeline-content">
                <h3>First 100 Farmers</h3>
                <p>Successfully partnered with 100 local farmers across the region.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2020</div>
              <div className="timeline-content">
                <h3>Quality Certification</h3>
                <p>Achieved ISO certification for quality management systems.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2021</div>
              <div className="timeline-content">
                <h3>Digital Transformation</h3>
                <p>Launched our digital inventory management system.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2024</div>
              <div className="timeline-content">
                <h3>Market Leader</h3>
                <p>Became the leading seed trading company in the region.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;






