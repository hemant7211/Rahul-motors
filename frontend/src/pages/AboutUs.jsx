import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-container">
      {/* 1. Hero Section */}
      <section className="about-hero">
        <div className="container-inner">
          <span className="about-badge">About Rahul Motors</span>
          <h1>Honest Car Care &amp; Quality Auto Parts You Can Trust</h1>
          <p>
            Dedicated to keeping your vehicle running smoothly with certified mechanics,
            transparent pricing, and 100% genuine spare parts and modifications.
          </p>
        </div>
      </section>

      {/* 2. Our Story & Mission */}
      <section className="about-story-section">
        <div className="container-inner story-grid">
          <div className="story-content">
            <h2>Driven by Passion, Built on Trust</h2>
            <p>
              At <strong>Rahul Motors</strong>, we started with a simple goal: to take the stress
              and guesswork out of car maintenance, modifications, and auto parts shopping. Whether
              you need routine servicing, custom upgrades, or genuine replacement parts, we treat
              every vehicle like our own.
            </p>
            <p>
              By combining hands-on workshop expertise with a modern digital platform, our customers
              can easily browse parts, estimate modifications, and track their orders in real time
              with zero hidden charges.
            </p>

            {/* Quick Stats */}
            <div className="stats-row">
              <div>
                <p className="stat-number">10+</p>
                <p className="stat-label">Years Experience</p>
              </div>
              <div>
                <p className="stat-number">1,00,000+</p>
                <p className="stat-label">Cars Serviced</p>
              </div>
              <div>
                <p className="stat-number">100%</p>
                <p className="stat-label">Genuine Parts</p>
              </div>
            </div>
          </div>

          {/* Workshop Image Placeholder */}
          <div className="workshop-placeholder">
            <div className="workshop-icon">🔧</div>
            <h4>Rahul Motors Workshop</h4>
            <span>(Replace this box with a real photo of your workshop)</span>
          </div>
        </div>
      </section>

      {/* 3. Core Pillars */}
      <section className="pillars-section">
        <div className="container-inner">
          <h2 className="section-heading">What Sets Us Apart</h2>
          <div className="pillars-grid">
            <div className="pillar-card">
              <span className="pillar-icon">🛡️</span>
              <h3>100% Genuine Parts</h3>
              <p>
                We source OEM and certified aftermarket parts directly from trusted brands for
                maximum safety and durability.
              </p>
            </div>

            <div className="pillar-card">
              <span className="pillar-icon">🏆</span>
              <h3>Skilled Technicians</h3>
              <p>
                Our experienced mechanics diagnose issues accurately using modern tools—saving you
                both time and money.
              </p>
            </div>

            <div className="pillar-card">
              <span className="pillar-icon">⏱️</span>
              <h3>Live Order &amp; Service Tracking</h3>
              <p>
                Stay updated from the moment you place an order or drop off your car until it is
                ready for pickup or delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Call-to-Action Banner */}
      <section className="about-cta">
        <div className="container-inner cta-flex">
          <div className="cta-text">
            <h3>Need Service, Modifications, or Spare Parts Today?</h3>
            <p>📍 Visit our workshop or call us directly for quick assistance.</p>
          </div>
          <a href="tel:09467945901" className="cta-btn">
            📞 Call: 09467945901
          </a>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
