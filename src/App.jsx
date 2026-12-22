
import "./App.css";

function App() {
  return (
    <div>
      {/* HEADER / NAVBAR */}
      <header className="navbar">
        <div className="logo">
          NEON<span>.</span>
          <small>GLOBAL TRADE</small>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#services">Services</a>
          <a href="#global-network">Global Network</a>
          <a href="#contact">Contact</a>
          
        </nav>

        <a href="#contact" className="quote-btn">
          Get a Quote
        </a>
      </header>
      {/* FLOATING WHATSAPP ICON */}
<a
  href="https://wa.me/919876543210"
  className="floating-whatsapp"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat on WhatsApp"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    width="32"
    height="32"
    fill="white"
  >
    <path d="M16 .5A15.4 15.4 0 0 0 2.8 23.8L1 31l7.4-1.9A15.5 15.5 0 1 0 16 .5zm0 28.2c-2.4 0-4.7-.6-6.7-1.8l-.5-.3-4.4 1.1 1.2-4.3-.3-.5a12.7 12.7 0 1 1 10.7 5.8zm7-9.5c-.4-.2-2.2-1.1-2.6-1.2-.4-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.4-.2.3-.5.3-.9.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.2 0-.5 0-.7-.1-.2-.9-2.1-1.3-2.9-.3-.7-.7-.6-.9-.6h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 4c.2.3 2.7 4.1 6.5 5.7.9.4 1.6.6 2.1.7.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5z"/>
  </svg>
</a>

      {/* HOME */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="hero-tag">
            GLOBAL IMPORT & EXPORT SOLUTIONS
          </p>

          <h1>
            Connecting Markets.
            <br />
            Delivering <span>Opportunities.</span>
          </h1>

          <p className="hero-description">
            Your trusted partner for international
            trade, global sourcing and reliable
            logistics solutions.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="hero-btn">
              Explore Services
            </a>

            <a href="#contact" className="outline-btn">
              Request a Quote
            </a>
          </div>

          <div className="hero-highlights">
            <div>
              <strong>GLOBAL</strong>
              <small>Trade Network</small>
            </div>

            <div>
              <strong>RELIABLE</strong>
              <small>Logistics Support</small>
            </div>

            <div>
              <strong>QUALITY</strong>
              <small>Business Solutions</small>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="about" id="about">
        <div className="about-content">
          <p>ABOUT NEON</p>
          <h2>Your Trusted Partner in Global Trade</h2>
          <p>
            NEON connects businesses worldwide through reliable
            import, export, and logistics solutions.
          </p>
          <a href="#services" className="learn-more-btn">
            Learn More
          </a>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products" id="products">
        <div className="section-heading">
          <p>OUR PRODUCTS</p>
          <h2>Explore Our Global Product Portfolio</h2>
          <span>
            Quality products connecting businesses across international markets.
          </span>
        </div>

        <div className="products-grid">
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=700&q=80" alt="Agricultural Products" />
            <div className="product-info">
              <h3>Agricultural Products</h3>
              <p>Grains, cereals and agricultural commodities.</p>
            </div>
          </div>

          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=700&q=80" alt="Industrial Machinery" />
            <div className="product-info">
              <h3>Industrial Machinery</h3>
              <p>Industrial equipment and manufacturing machinery.</p>
            </div>
          </div>

          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=700&q=80" alt="Textiles and Garments" />
            <div className="product-info">
              <h3>Textiles & Garments</h3>
              <p>Quality fabrics, trendy garments, and textile products for global markets.</p>
            </div>
          </div>

          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&q=80" alt="Electronics" />
            <div className="product-info">
              <h3>Electronics & Electrical</h3>
              <p>Electronic components and electrical products.</p>
            </div>
          </div>

          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=700&q=80" alt="Raw Materials" />
            <div className="product-info">
              <h3>Raw Materials</h3>
              <p>Essential materials for industrial production.</p>
            </div>
          </div>

          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80" alt="Consumer Goods" />
            <div className="product-info">
              <h3>Consumer Goods</h3>
              <p>Quality everyday products and household essentials for global markets.</p>
            </div>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80"
              alt="Additional Business Products"
            />
            <div className="product-info">
              <h3>Additional Business Categories</h3>
              <p>
                Diverse business products and customized
                sourcing solutions for global buyers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="section-heading">
          <p>WHAT WE DO</p>
          <h2>Our Comprehensive Services</h2>
          <span>
            Reliable logistics solutions for your global business needs.
          </span>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🚢</div>
            <h3>Sea Freight</h3>
            <p>
              Reliable ocean transportation for international
              cargo and bulk shipments.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">✈️</div>
            <h3>Air Freight</h3>
            <p>
              Fast and secure air cargo solutions for
              time-sensitive deliveries.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">🚛</div>
            <h3>Land Transportation</h3>
            <p>
              Efficient road transportation for smooth
              domestic and cross-border delivery.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">🏭</div>
            <h3>Warehouse & Distribution</h3>
            <p>
              Organized storage and distribution
              solutions for your products.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">📦</div>
            <h3>Custom Clearance</h3>
            <p>
              Professional customs documentation
              and clearance coordination.
            </p>
          </div>
        </div>

        {/* DOCUMENTATION & COMPLIANCE */}
        <div className="compliance-feature">
          <div className="compliance-header">
            <span>TRADE DOCUMENTATION</span>
            <h2>Documentation & Compliance</h2>
            <p>
              Supporting smooth international trade with essential
              shipping and export documentation.
            </p>
          </div>

          <div className="document-list">
            <div>📄 Commercial Invoice</div>
            <div>📦 Packing List</div>
            <div>🌍 Certificate of Origin</div>
            <div>🚢 Bill of Lading / Airway Bill</div>
            <div>📋 Export and Import Documentation</div>
            <div>✓ Applicable Trade Documentation Guidance</div>
          </div>
        </div>

        {/* CUSTOMS & TRADE COMPLIANCE */}
        <div className="customs-feature">
          <div className="customs-content">
            <span>TRADE REGULATIONS</span>
            <h2>Customs & Trade Compliance</h2>
            <p>
              Supporting smooth international trade through
              customs coordination and regulatory guidance.
            </p>
          </div>

          <div className="customs-list">
            <div>✓ Customs Clearance Coordination</div>
            <div>✓ Import / Export Regulations</div>
            <div>✓ HS Code Classification Support</div>
            <div>✓ Duties and Tax Information</div>
            <div>✓ Trade Compliance Documentation</div>
          </div>
        </div>

        {/* QUALITY ASSURANCE */}
        <div className="quality-section">
          <div className="quality-heading">
            <span>OUR COMMITMENT</span>
            <h2>Quality Assurance</h2>
            <p>
              Ensuring quality, consistency and reliability
              throughout every stage of global trade.
            </p>
          </div>

          <div className="quality-grid">
            <div className="quality-card">
              <div className="quality-icon">🔍</div>
              <h3>Product Quality Inspection</h3>
              <p>Careful inspection to maintain product quality.</p>
            </div>

            <div className="quality-card">
              <div className="quality-icon">🤝</div>
              <h3>Supplier Quality Verification</h3>
              <p>Verifying supplier quality and reliability.</p>
            </div>

            <div className="quality-card">
              <div className="quality-icon">📋</div>
              <h3>Product Specification Checks</h3>
              <p>Checking products against required specifications.</p>
            </div>

            <div className="quality-card">
              <div className="quality-icon">📦</div>
              <h3>Packaging Standards</h3>
              <p>Maintaining appropriate packaging standards.</p>
            </div>

            <div className="quality-card">
              <div className="quality-icon">🚢</div>
              <h3>Pre-shipment Inspection</h3>
              <p>Coordinating inspections before shipment.</p>
            </div>

            <div className="quality-card">
              <div className="quality-icon">📑</div>
              <h3>Quality Documentation</h3>
              <p>Supporting quality-related documentation.</p>
            </div>
          </div>
        </div>

        {/* PROCUREMENT SOLUTIONS */}
        <div className="procurement-feature">
          <div className="procurement-content">
            <span>SPECIALIZED SERVICE</span>
            <h2>Procurement Solutions</h2>
            <p>
              Smart sourcing, reliable suppliers and efficient
              procurement support for your business.
            </p>
          </div>

          <div className="procurement-list">
            <p>✓ Global Supplier Sourcing</p>
            <p>✓ Product Procurement</p>
            <p>✓ Supplier Identification</p>
            <p>✓ Price Negotiation Support</p>
            <p>✓ Purchase Coordination</p>
            <p>✓ Bulk Order Procurement</p>
          </div>
        </div>

        {/* PROCUREMENT NETWORK */}
        <div className="procurement-why">
          <div className="section-heading">
            <p>OUR ADVANTAGE</p>
            <h2>Why Choose Our Procurement Network?</h2>
            <span>Building reliable connections for smarter global sourcing.</span>
          </div>

          <div className="procurement-why-grid">
            <div className="why-card">
              <h3>✓ Verified Suppliers</h3>
              <p>Verified supplier information.</p>
            </div>

            <div className="why-card">
              <h3>✓ Competitive Sourcing</h3>
              <p>Competitive sourcing opportunities.</p>
            </div>

            <div className="why-card">
              <h3>✓ Multiple Categories</h3>
              <p>Multiple product categories.</p>
            </div>

            <div className="why-card">
              <h3>✓ Professional Coordination</h3>
              <p>Professional supplier coordination.</p>
            </div>

            <div className="why-card">
              <h3>✓ Transparent Communication</h3>
              <p>Transparent procurement communication.</p>
            </div>
          </div>
        </div>

        {/* END-TO-END LOGISTICS */}
        <div className="logistics-section">
          <div className="logistics-heading">
            <span>OUR LOGISTICS PROCESS</span>
            <h2>End-to-End Logistics & Supply Chain Operations</h2>
            <p>
              Managing every stage of the supply chain
              with reliable coordination and efficient delivery.
            </p>
          </div>

          <div className="logistics-steps">
            <div className="logistics-step">
              <span>01</span>
              <h3>Product Sourcing</h3>
              <p>Identifying suitable products and reliable suppliers.</p>
            </div>

            <div className="logistics-step">
              <span>02</span>
              <h3>Supplier Coordination</h3>
              <p>Coordinating with suppliers for product availability and requirements.</p>
            </div>

            <div className="logistics-step">
              <span>03</span>
              <h3>Purchase Management</h3>
              <p>Managing purchase requirements and order confirmations.</p>
            </div>

            <div className="logistics-step">
              <span>04</span>
              <h3>Export Documentation</h3>
              <p>Preparing and coordinating necessary export documents.</p>
            </div>

            <div className="logistics-step">
              <span>05</span>
              <h3>Customs Coordination</h3>
              <p>Supporting customs clearance and trade compliance processes.</p>
            </div>

            <div className="logistics-step">
              <span>06</span>
              <h3>International Shipping</h3>
              <p>Coordinating international transportation and shipment movement.</p>
            </div>

            <div className="logistics-step">
              <span>07</span>
              <h3>Warehousing</h3>
              <p>Supporting storage and warehouse coordination.</p>
            </div>

            <div className="logistics-step">
              <span>08</span>
              <h3>Final Delivery Coordination</h3>
              <p>Coordinating final delivery and shipment completion.</p>
            </div>
          </div>

          {/* WAREHOUSING & DISTRIBUTION */}
          <section className="warehouse-section">
            <div className="warehouse-heading">
              <span>STORAGE & DISTRIBUTION SOLUTIONS</span>
              <h2>Warehousing & Distribution</h2>
              <p>
                Reliable warehousing and distribution coordination
                to support efficient inventory management, cargo
                storage and smooth supply chain operations.
              </p>
            </div>

            <div className="warehouse-content">
              <div className="warehouse-intro">
                <h3>Smart Storage. Smooth Distribution.</h3>
                <p>
                  NEON Global Trade supports warehousing and
                  distribution activities through organized storage
                  coordination, inventory handling and shipment
                  movement support.
                </p>

                <div className="warehouse-highlights">
                  <div>
                    <span>01</span>
                    <p>Organized Warehouse Operations</p>
                  </div>
                  <div>
                    <span>02</span>
                    <p>Efficient Inventory Coordination</p>
                  </div>
                  <div>
                    <span>03</span>
                    <p>Reliable Cargo Distribution Support</p>
                  </div>
                </div>
              </div>

              <div className="warehouse-services">
                <div className="warehouse-detail">
                  <span>01</span>
                  <div>
                    <h3>Warehouse Coordination</h3>
                    <p>
                      Coordinating warehouse arrangements,
                      storage activities and goods handling
                      requirements.
                    </p>
                  </div>
                </div>

                <div className="warehouse-detail">
                  <span>02</span>
                  <div>
                    <h3>Inventory Handling</h3>
                    <p>
                      Supporting inventory organization,
                      stock movement and product handling
                      coordination.
                    </p>
                  </div>
                </div>

                <div className="warehouse-detail">
                  <span>03</span>
                  <div>
                    <h3>Cargo Storage</h3>
                    <p>
                      Coordinating suitable storage arrangements
                      for different types of goods and cargo.
                    </p>
                  </div>
                </div>

                <div className="warehouse-detail">
                  <span>04</span>
                  <div>
                    <h3>Distribution Management</h3>
                    <p>
                      Supporting distribution planning,
                      transportation coordination and goods
                      movement to destinations.
                    </p>
                  </div>
                </div>

                <div className="warehouse-detail">
                  <span>05</span>
                  <div>
                    <h3>Shipment Tracking Coordination</h3>
                    <p>
                      Coordinating shipment status updates
                      and tracking communication throughout
                      the delivery process.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* GLOBAL NETWORK */}
      <section className="global-network" id="global-network">
        <div className="global-network-heading">
          <span>CONNECT GLOBALLY</span>
          <h2>Global Buyers & Suppliers</h2>
          <p>
            Building international business connections by
            bringing buyers and suppliers together through
            trusted trade and partnership opportunities.
          </p>
        </div>

        <div className="global-network-grid">
          <div className="network-card">
            <div className="network-icon">🌍</div>
            <h3>International Buyer Network</h3>
            <p>
              Connecting businesses with international buyers
              across different markets and industries.
            </p>
          </div>

          <div className="network-card">
            <div className="network-icon">🏭</div>
            <h3>Global Supplier Network</h3>
            <p>
              Supporting businesses in discovering and
              connecting with global product suppliers.
            </p>
          </div>

          <div className="network-card">
            <div className="network-icon">🤝</div>
            <h3>Business Partnership Opportunities</h3>
            <p>
              Creating opportunities for long-term
              international business partnerships.
            </p>
          </div>

          <div className="network-card">
            <div className="network-icon">📩</div>
            <h3>Buyer and Supplier Enquiry</h3>
            <p>
              Submit enquiries to explore suitable buyer
              and supplier business opportunities.
            </p>
          </div>
        </div>

        <div className="network-cta">
          <h2>Become a Part of Our Global Network</h2>
          <p>
            Register your business and explore new
            international trade opportunities with NEON.
          </p>

          <a href="#contact" className="network-btn">
            Register / Partner With Us
          </a>
        </div>
      </section>

      {/* WHY BUSINESSES CHOOSE NEON */}
      <section className="why-choose" id="why-choose">
        <div className="why-heading">
          <span>WHY CHOOSE US</span>
          <h2>Why Businesses Choose NEON</h2>
          <p>
            Delivering quality, reliability, and excellence worldwide.
          </p>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon">💼</div>
            <h3>Professional Business Approach</h3>
            <p>
              Maintaining professional standards and organized
              business practices in every interaction.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🌍</div>
            <h3>Global Trade Connectivity</h3>
            <p>
              Connecting international buyers and suppliers
              across global markets.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">⭐</div>
            <h3>Quality-focused Operations</h3>
            <p>
              Focusing on product quality and reliable
              operational coordination.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🤝</div>
            <h3>Transparent Communication</h3>
            <p>
              Supporting clear communication and transparent
              business interactions.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🎯</div>
            <h3>Customer-oriented Solutions</h3>
            <p>
              Understanding customer requirements and
              supporting suitable business solutions.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🚢</div>
            <h3>Reliable Business Coordination</h3>
            <p>
              Coordinating trade activities and logistics
              with a focus on reliability.
            </p>
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS */}

<section className="testimonials" id="testimonials">

  <div className="testimonials-heading">
    <span>CLIENT TESTIMONIALS</span>
    <h2>Trusted by Businesses Worldwide</h2>
    <p>
      Our commitment to quality service, timely coordination
      and customer satisfaction makes every partnership valuable.
    </p>
  </div>

  <div className="testimonial-grid">

    <div className="testimonial-card">
      <div className="testimonial-stars">★★★★★</div>
      <p>
        "NEON Global Trade provided excellent support throughout
        our import process. Their team maintained clear
        communication and handled every requirement professionally."
      </p>
      <div className="client-info">
        <div className="client-avatar">RK</div>
        <div>
          <h3>Rajesh Kumar</h3>
          <span>Import Manager, RK Enterprises</span>
        </div>
      </div>
    </div>

    <div className="testimonial-card">
      <div className="testimonial-stars">★★★★★</div>
      <p>
        "We had a smooth experience working with NEON.
        Their product sourcing assistance and business
        coordination made our trading operations easier."
      </p>
      <div className="client-info">
        <div className="client-avatar">AM</div>
        <div>
          <h3>Arun Mehta</h3>
          <span>Managing Director, Mehta Exports</span>
        </div>
      </div>
    </div>

    <div className="testimonial-card">
      <div className="testimonial-stars">★★★★★</div>
      <p>
        "Professional service and excellent customer support.
        The team understood our business needs and provided
        helpful guidance at every stage."
      </p>
      <div className="client-info">
        <div className="client-avatar">SP</div>
        <div>
          <h3>Sarah Peterson</h3>
          <span>Procurement Head, Global Connect Ltd.</span>
        </div>
      </div>
    </div>

  </div>
</section>
      {/* BUSINESS ENQUIRY PROCESS */}
      <section className="trade-process">
        <div className="trade-process-heading">
          <span>OUR BUSINESS PROCESS</span>
          <h2>From Enquiry to Delivery</h2>
          <p>
            A smooth and transparent process for connecting
            global buyers and suppliers.
          </p>
        </div>

        <div className="trade-process-grid">
          <div className="trade-process-card">
            <div className="trade-number">01</div>
            <h3>Submit Business Enquiry</h3>
            <p>Submit your business enquiry with basic company and contact details.</p>
          </div>

          <div className="trade-process-card">
            <div className="trade-number">02</div>
            <h3>Share Product Requirements</h3>
            <p>Share product details, quantity and specific requirements.</p>
          </div>

          <div className="trade-process-card">
            <div className="trade-number">03</div>
            <h3>Supplier / Buyer Coordination</h3>
            <p>We coordinate with suitable buyers and suppliers.</p>
          </div>

          <div className="trade-process-card">
            <div className="trade-number">04</div>
            <h3>Quotation & Confirmation</h3>
            <p>Discuss pricing, quotations and confirm business requirements.</p>
          </div>

          <div className="trade-process-card">
            <div className="trade-number">05</div>
            <h3>Documentation & Shipment</h3>
            <p>Coordinate trade documentation and shipment arrangements.</p>
          </div>

          <div className="trade-process-card">
            <div className="trade-number">06</div>
            <h3>Delivery & Business Follow-up</h3>
            <p>Support delivery coordination and follow-up communication.</p>
          </div>
        </div>
      </section>

      {/* BUSINESS ENQUIRY FORM */}
      <section className="business-enquiry" id="business-enquiry">
        <div className="enquiry-heading">
          <span>LET'S CONNECT</span>

          <h2>Ready to Start Your Global Trade Journey?</h2>

          <p>
            Connect with NEON Global Trade to explore business
            opportunities, request quotations and build
            international partnerships.
          </p>

          <div className="enquiry-cta-buttons">
            <a href="#business-enquiry">Request a Business Quote</a>
            <a href="#global-network">Become a Business Partner</a>
            <a href="#contact">Contact NEON</a>
          </div>
        </div>

        <div className="enquiry-container">
          <div className="enquiry-info">
            <h3>Let's Build Global Business Connections</h3>
            <p>
              Whether you are a buyer or supplier, connect
              with NEON Global Trade to explore international
              business opportunities.
            </p>

            <div className="enquiry-benefit">
              <span>🌍</span>
              <p>International Trade Opportunities</p>
            </div>

            <div className="enquiry-benefit">
              <span>🤝</span>
              <p>Buyer & Supplier Coordination</p>
            </div>

            <div className="enquiry-benefit">
              <span>📦</span>
              <p>Product Sourcing & Logistics Support</p>
            </div>
          </div>

          <form
            className="enquiry-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! Your business enquiry has been received.");
            }}
          >
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Enter your name" required />
              </div>

              <div className="form-group">
                <label>Company Name</label>
                <input type="text" placeholder="Enter company name" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="Enter email address" required />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="Enter phone number" required />
              </div>
            </div>

            <div className="form-group">
              <label>Enquiry Type</label>
              <select required defaultValue="">
                <option value="" disabled>Select enquiry type</option>
                <option>Buyer Enquiry</option>
                <option>Supplier Enquiry</option>
                <option>Business Partnership</option>
                <option>General Enquiry</option>
              </select>
            </div>

            <div className="form-group">
              <label>Product / Service Requirements</label>
              <textarea
                rows="4"
                placeholder="Describe your business requirements..."
                required
              ></textarea>
            </div>

            <button type="submit" className="enquiry-submit">
              Submit Enquiry →
            </button>
          </form>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="section-heading">
          <p>CONTACT US</p>
          <h2>Let's Connect for Global Opportunities</h2>
          <span>Get in touch with our team for business enquiries.</span>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Get In Touch</h3>
            <p>📍 Location: Coimbatore, Tamil Nadu, India</p>
            <p>📧 Email: info@neon.com</p>
            <p>📞 Phone: +91 98765 43210</p>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! Your message has been received.");
            }}
          >
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="main-footer">
        <div className="footer-container">
          <div className="footer-about">
            <h2>NEON<span> GLOBAL TRADE</span></h2>
            <p>
              Connecting global buyers and suppliers through
              reliable trade, sourcing and logistics solutions.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#products">Products</a>
            <a href="#services">Services</a>
            <a href="#global-network">Global Network</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-services">
            <h3>Our Services</h3>
            <p>Sea & Air Freight</p>
            <p>Land Transportation</p>
            <p>Procurement Solutions</p>
            <p>Customs & Trade Compliance</p>
            <p>Warehousing & Distribution</p>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>📍 Coimbatore, Tamil Nadu, India</p>
            <p>✉ info@neon.com</p>
            <p>☎ +91 98765 43210</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 NEON Global Trade. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
