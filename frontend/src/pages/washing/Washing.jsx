import React, { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CarFront,
  CheckCircle2,
  Leaf,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import "./Washing.css";
import Footer from "../../components/footer/Footer";
import {
  washingServices,
  washingProcess,
  washingPackages,
  washingWhyUs,
} from "../../data/washingdata";

const Washing = () => {
  const [selectedService, setSelectedService] = useState(washingServices[0]);
  const [bookingItem, setBookingItem] = useState(null);
  const [formData, setFormData] = useState({ name: "", phone: "", car: "" });

  const handleLearnMore = (service) => {
    setSelectedService(service);
    setTimeout(() => {
      document.getElementById("service-details")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();

    const phone = "919350877933";
    const message = `Hello Rahul Motors, I want to book a Car Wash:
Service/Package: ${bookingItem}
Name: ${formData.name}
Phone: ${formData.phone}
Car: ${formData.car}`;

    const url = "https://wa.me" + phone + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");

    setBookingItem(null);
    setFormData({ name: "", phone: "", car: "" });
  };
  return (
    <div className="washing-page">
      {/* HERO */}
      <section className="washing-hero">
        <div className="washing-hero-overlay"></div>

        <div className="washing-hero-content">
          <div className="washing-hero-text">
            <span className="washing-eyebrow">CAR WASHING SERVICE</span>

            <h1>
              Premium Car
              <span> Washing Service</span>
            </h1>

            <p>
              Keep your car clean, fresh and protected with our professional
              washing and detailing services. Because your car deserves the best.
            </p>

            <button
              type="button"
              onClick={() => setBookingItem("Car Washing Appointment")}
              className="washing-main-btn"
            >
              <CalendarDays size={17} />
              Book a Service
              <ArrowRight size={17} />
            </button>

            <div className="washing-hero-features">
              <div>
                <ShieldCheck size={19} />
                <span>Professional Care</span>
              </div>
              <div>
                <Leaf size={19} />
                <span>Eco Friendly Products</span>
              </div>
              <div>
                <Users size={19} />
                <span>Skilled Team</span>
              </div>
            </div>
          </div>
        </div>

        <img
          className="washing-hero-image"
          src="/wash/hero.webp"
          alt="Professional car washing service"
        />
      </section>

      {/* SERVICES */}
      <section className="washing-services section-space">
        <div className="section-heading">
          <span>OUR WASHING SERVICES</span>
          <h2>Complete Care for Your Car</h2>
          <p>
            From deep cleaning to premium detailing, we offer a range of washing
            services to keep your vehicle looking its best.
          </p>
        </div>

        <div className="washing-services-grid">
          {washingServices.map((service) => {
            const Icon = service.icon;
            return (
              <div className="washing-service-card" key={service.id}>
                <div className="washing-service-icon">
                  <Icon size={30} />
                </div>

                <div className="washing-service-content">
                  <h3>{service.title}</h3>
                  <p>{service.shortDescription}</p>
                  <button
                    type="button"
                    onClick={() => handleLearnMore(service)}
                    className="learn-more-btn"
                  >
                    Learn More <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SERVICE DETAILS */}
      <section className="service-details" id="service-details">
        <div className="service-details-container">
          <button
            type="button"
            className="back-services"
            onClick={() =>
              document.querySelector(".washing-services")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            ← Back to Services
          </button>

          <div className="service-details-grid">
             <div className="service-details-image">
              <img src={selectedService.image} alt={selectedService.title} />
            </div>
            <div className="service-details-text">
              <span className="details-label">
                {selectedService.title.toUpperCase()}
              </span>
              <h2>Professional {selectedService.title}</h2>
              <p className="details-description">{selectedService.description}</p>

              <div className="included-list">
                {selectedService.included.map((item) => (
                  <div className="included-item" key={item}>
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setBookingItem(selectedService.title)}
                className="details-book-btn"
              >
                <CalendarDays size={17} />
                Book This Service
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="washing-process section-space">
        <div className="process-heading">
          <span>HOW OUR WASHING WORKS</span>
          <h2>Simple Process. Professional Finish.</h2>
        </div>

        <div className="process-wrapper">
          {washingProcess.map((step, index) => {
            const Icon = step.icon;
            return (
              <React.Fragment key={step.number}>
                <div className="process-card">
                  <div className="process-number">{step.number}</div>
                  <Icon size={30} />
                  <h3>{step.title}</h3>
                </div>

                {index !== washingProcess.length - 1 && (
                  <ArrowRight className="process-arrow" size={20} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* PACKAGES */}
      <section className="washing-packages section-space">
        <div className="section-heading">
          <span>WASHING PACKAGES</span>
          <h2>Choose the Right Package</h2>
          <p>Flexible options to suit your needs and budget.</p>
        </div>

        <div className="packages-grid">
          {washingPackages.map((pkg) => (
            <div
              className={`package-card ${pkg.popular ? "popular-package" : ""}`}
              key={pkg.name}
            >
              {pkg.popular && <div className="popular-label">Most Popular</div>}
              <h3>{pkg.name}</h3>
              <p className="package-subtitle">{pkg.subtitle}</p>
              <div className="package-price">{pkg.price}</div>

              <div className="package-features">
                {pkg.features.map((feature) => (
                  <div className="package-feature" key={feature}>
                    <CheckCircle2 size={16} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setBookingItem(`${pkg.name} (${pkg.price})`)}
                className="package-btn"
              >
                Book Now <ArrowRight size={15} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="washing-why section-space">
        <div className="why-heading">
          <span>WHY CHOOSE US</span>
          <h2>The Rahul Motors Advantage</h2>
        </div>

        <div className="why-grid">
          {washingWhyUs.map((item) => {
            const Icon = item.icon;
            return (
              <div className="why-item" key={item.id}>
                <Icon />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="washing-cta" id="washing-booking">
        <div className="cta-content">
          <div className="cta-icon">
            <CarFront size={35} />
          </div>
          <div>
            <h2>Ready to Refresh Your Car?</h2>
            <p>
              Book your car washing service today and experience the difference.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setBookingItem("Car Washing Appointment")}
          className="cta-btn"
        >
          <CalendarDays size={17} />
          Book a Service
          <ArrowRight size={17} />
        </button>
      </section>

           {/* QUICK BOOKING MODAL */}
      {bookingItem && (
        <div
          className="booking-modal-backdrop"
          onClick={() => setBookingItem(null)}
        >
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setBookingItem(null)}
            >
              <X size={20} />
            </button>

            <span className="modal-tag">WASHING BOOKING</span>
            <h3>{bookingItem}</h3>
            <p>Share your details to confirm your slot on WhatsApp.</p>

            <form onSubmit={handleWhatsAppBooking} className="modal-form">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
              <input
                type="tel"
                placeholder="Phone / WhatsApp Number"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Car Brand & Model (e.g. Swift, Creta)"
                required
                value={formData.car}
                onChange={(e) =>
                  setFormData({ ...formData, car: e.target.value })
                }
              />
              <button type="submit" className="modal-submit-btn">
                Confirm via WhatsApp →
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Washing;
