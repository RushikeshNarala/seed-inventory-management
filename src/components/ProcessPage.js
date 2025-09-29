import React from 'react';
import './ProcessPage.css';

function ProcessPage() {
  return (
    <div className="process-page">
      <div className="container">
        {/* Hero Section */}
        <section className="page-hero">
          <h1>Our Process</h1>
          <p>How we efficiently connect farmers to factories through our streamlined process</p>
        </section>

        {/* Process Overview */}
        <section className="process-overview">
          <div className="overview-content">
            <h2>End-to-End Process</h2>
            <p>Our comprehensive 5-step process ensures quality, efficiency, and transparency at every stage of the seed trading journey.</p>
          </div>
        </section>

        {/* Detailed Process Steps */}
        <section className="process-steps-detailed">
          <div className="step-item">
            <div className="step-number">1</div>
            <div className="step-content">
              <div className="step-header">
                <h3>Farmer Registration & Assessment</h3>
                <div className="step-icon">
                  <i className="fas fa-user-plus"></i>
                </div>
              </div>
              <p>Farmers register with our platform and provide detailed information about their seed varieties, quantities, and farming practices.</p>
              <div className="step-details">
                <h4>What happens:</h4>
                <ul>
                  <li>Farmer profile creation and verification</li>
                  <li>Seed variety documentation</li>
                  <li>Quantity assessment and planning</li>
                  <li>Quality standards explanation</li>
                  <li>Pricing structure discussion</li>
                </ul>
              </div>
              <div className="step-timeline">
                <span className="timeline-label">Duration: 1-2 days</span>
              </div>
            </div>
          </div>

          <div className="step-item">
            <div className="step-number">2</div>
            <div className="step-content">
              <div className="step-header">
                <h3>Quality Assessment & Testing</h3>
                <div className="step-icon">
                  <i className="fas fa-microscope"></i>
                </div>
              </div>
              <p>Our quality control team conducts comprehensive testing and assessment of seed samples to ensure they meet industry standards.</p>
              <div className="step-details">
                <h4>Testing includes:</h4>
                <ul>
                  <li>Germination rate analysis</li>
                  <li>Purity and cleanliness testing</li>
                  <li>Moisture content measurement</li>
                  <li>Disease and pest inspection</li>
                  <li>Size and weight consistency</li>
                </ul>
              </div>
              <div className="step-timeline">
                <span className="timeline-label">Duration: 2-3 days</span>
              </div>
            </div>
          </div>

          <div className="step-item">
            <div className="step-number">3</div>
            <div className="step-content">
              <div className="step-header">
                <h3>Purchase Agreement & Collection</h3>
                <div className="step-icon">
                  <i className="fas fa-handshake"></i>
                </div>
              </div>
              <p>Once quality is confirmed, we finalize purchase agreements and arrange for collection and transportation of seeds.</p>
              <div className="step-details">
                <h4>Process includes:</h4>
                <ul>
                  <li>Price negotiation and agreement</li>
                  <li>Purchase contract signing</li>
                  <li>Collection schedule planning</li>
                  <li>Transportation arrangement</li>
                  <li>Initial payment processing</li>
                </ul>
              </div>
              <div className="step-timeline">
                <span className="timeline-label">Duration: 1-2 days</span>
              </div>
            </div>
          </div>

          <div className="step-item">
            <div className="step-number">4</div>
            <div className="step-content">
              <div className="step-header">
                <h3>Processing & Storage</h3>
                <div className="step-icon">
                  <i className="fas fa-warehouse"></i>
                </div>
              </div>
              <p>Seeds are processed, cleaned, and stored in our climate-controlled facilities with proper monitoring and maintenance.</p>
              <div className="step-details">
                <h4>Processing steps:</h4>
                <ul>
                  <li>Cleaning and sorting</li>
                  <li>Drying and moisture control</li>
                  <li>Packaging and labeling</li>
                  <li>Quality control verification</li>
                  <li>Storage in controlled environment</li>
                </ul>
              </div>
              <div className="step-timeline">
                <span className="timeline-label">Duration: 3-5 days</span>
              </div>
            </div>
          </div>

          <div className="step-item">
            <div className="step-number">5</div>
            <div className="step-content">
              <div className="step-header">
                <h3>Factory Delivery & Payment</h3>
                <div className="step-icon">
                  <i className="fas fa-truck"></i>
                </div>
              </div>
              <p>Quality-assured seeds are delivered to factory partners on schedule, followed by final payment processing.</p>
              <div className="step-details">
                <h4>Delivery process:</h4>
                <ul>
                  <li>Final quality inspection</li>
                  <li>Loading and transportation</li>
                  <li>Real-time delivery tracking</li>
                  <li>Factory receipt confirmation</li>
                  <li>Final payment to farmers</li>
                </ul>
              </div>
              <div className="step-timeline">
                <span className="timeline-label">Duration: 1-3 days</span>
              </div>
            </div>
          </div>
        </section>

        {/* Process Benefits */}
        <section className="process-benefits">
          <h2>Benefits of Our Process</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Time Efficient</h3>
              <p>Streamlined process reduces time from farm to factory by 40%</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Quality Assured</h3>
              <p>Multiple quality checkpoints ensure consistent product standards</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-dollar-sign"></i>
              </div>
              <h3>Cost Effective</h3>
              <p>Bulk operations and optimized logistics reduce overall costs</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-eye"></i>
              </div>
              <h3>Transparent</h3>
              <p>Full visibility into every step of the process for all stakeholders</p>
            </div>
          </div>
        </section>

        {/* Process Timeline */}
        <section className="process-timeline">
          <h2>Typical Timeline</h2>
          <div className="timeline-visual">
            <div className="timeline-item">
              <div className="timeline-marker">Day 1-2</div>
              <div className="timeline-content">
                <h4>Registration & Assessment</h4>
                <p>Farmer registration and initial quality assessment</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">Day 3-5</div>
              <div className="timeline-content">
                <h4>Quality Testing</h4>
                <p>Comprehensive laboratory testing and analysis</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">Day 6-7</div>
              <div className="timeline-content">
                <h4>Agreement & Collection</h4>
                <p>Purchase agreement and seed collection</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">Day 8-12</div>
              <div className="timeline-content">
                <h4>Processing & Storage</h4>
                <p>Processing, cleaning, and storage preparation</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">Day 13-15</div>
              <div className="timeline-content">
                <h4>Delivery & Payment</h4>
                <p>Factory delivery and final payment processing</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProcessPage;
