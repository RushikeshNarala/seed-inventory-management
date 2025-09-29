import React from 'react';
import './ServicesPage.css';

function ServicesPage() {
  return (
    <div className="services-page">
      <div className="container">
        {/* Hero Section */}
        <section className="page-hero">
          <h1>Our Services</h1>
          <p>Comprehensive seed trading and supply chain solutions for farmers and factories</p>
        </section>

        {/* Main Services */}
        <section className="main-services">
          <div className="service-item">
            <div className="service-content">
              <div className="service-icon">
                <i className="fas fa-truck"></i>
              </div>
              <div className="service-details">
                <h2>Logistics & Transportation</h2>
                <p>We provide comprehensive logistics solutions to ensure your seeds reach their destination safely and on time.</p>
                <ul>
                  <li>Door-to-door collection from farmers</li>
                  <li>Climate-controlled transportation</li>
                  <li>Real-time tracking and monitoring</li>
                  <li>Insurance coverage for all shipments</li>
                  <li>Flexible delivery schedules</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="service-item">
            <div className="service-content">
              <div className="service-icon">
                <i className="fas fa-microscope"></i>
              </div>
              <div className="service-details">
                <h2>Quality Testing & Certification</h2>
                <p>Our state-of-the-art laboratory ensures all seeds meet the highest quality standards before delivery.</p>
                <ul>
                  <li>Germination rate testing</li>
                  <li>Purity analysis</li>
                  <li>Moisture content measurement</li>
                  <li>Disease and pest inspection</li>
                  <li>Quality certification reports</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="service-item">
            <div className="service-content">
              <div className="service-icon">
                <i className="fas fa-calculator"></i>
              </div>
              <div className="service-details">
                <h2>Price Management & Fair Trade</h2>
                <p>We ensure fair pricing that benefits both farmers and factories while maintaining market competitiveness.</p>
                <ul>
                  <li>Market-based pricing analysis</li>
                  <li>Fair trade certification</li>
                  <li>Transparent pricing policies</li>
                  <li>Regular price updates</li>
                  <li>Bulk purchase discounts</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="service-item">
            <div className="service-content">
              <div className="service-icon">
                <i className="fas fa-database"></i>
              </div>
              <div className="service-details">
                <h2>Digital Inventory Management</h2>
                <p>Advanced digital systems for tracking inventory, transactions, and supply chain management.</p>
                <ul>
                  <li>Real-time inventory tracking</li>
                  <li>Automated reporting systems</li>
                  <li>Mobile app for field operations</li>
                  <li>Data analytics and insights</li>
                  <li>Integration with ERP systems</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="additional-services">
          <h2>Additional Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="card-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>Farmer Training</h3>
              <p>Educational programs on best farming practices, seed quality, and sustainable agriculture.</p>
            </div>
            <div className="service-card">
              <div className="card-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Quality Assurance</h3>
              <p>Comprehensive quality control processes and certification services for all seed varieties.</p>
            </div>
            <div className="service-card">
              <div className="card-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Market Analysis</h3>
              <p>Detailed market research and analysis to help farmers and factories make informed decisions.</p>
            </div>
            <div className="service-card">
              <div className="card-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>Partnership Support</h3>
              <p>Assistance in building long-term partnerships between farmers and factory representatives.</p>
            </div>
            <div className="service-card">
              <div className="card-icon">
                <i className="fas fa-warehouse"></i>
              </div>
              <h3>Storage Solutions</h3>
              <p>Climate-controlled storage facilities for seeds with proper pest control and monitoring.</p>
            </div>
            <div className="service-card">
              <div className="card-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer support for farmers and factory partners with dedicated account managers.</p>
            </div>
          </div>
        </section>

        {/* Service Benefits */}
        <section className="benefits-section">
          <h2>Why Choose Our Services?</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Time Efficient</h3>
              <p>Streamlined processes save time for both farmers and factories.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">
                <i className="fas fa-dollar-sign"></i>
              </div>
              <h3>Cost Effective</h3>
              <p>Optimized logistics and bulk operations reduce overall costs.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">
                <i className="fas fa-award"></i>
              </div>
              <h3>Quality Guaranteed</h3>
              <p>Rigorous quality control ensures consistent product standards.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Community Focused</h3>
              <p>Supporting local farming communities while serving industrial needs.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ServicesPage;






