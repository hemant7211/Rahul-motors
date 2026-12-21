import { useState } from "react";
import { Clock3,Check,ShieldCheck,Cog,BadgeCheck,CalendarDays,ArrowRight,X,} from "lucide-react";
import "./Services.css";
import Footer from "../../components/footer/Footer";
import { servicesData } from "../../data/servicedata";
function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    car: "",
  });
  const openModal = (serviceTitle = "General Car Service") => {
    setSelectedService(serviceTitle);
  };
  const closeModal = () => {
    setSelectedService(null);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const phone = "919350877933"; // Rahul Motors WhatsApp number
    const message = `Hello Rahul Motors, I want to book a service:
Service: ${selectedService}
Name: ${formData.name}
Phone: ${formData.phone}
Car: ${formData.car}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    closeModal();
    setFormData({ name: "", phone: "", car: "" });
  };
  return (
    <main className="services-page">
      {/* HERO */}
      <section className="services-hero">
        <div className="services-hero-overlay" />
        <div className="services-hero-content">
          <span className="services-label">OUR SERVICES</span>
          <h1>
            Professional Care
            <strong>For Every Drive</strong>
          </h1>
          <p>
            From routine maintenance to complete vehicle care, Rahul Motors
            provides expert automotive solutions with skilled technicians and
            genuine parts.
          </p>
          <div className="hero-highlights">
            <span><ShieldCheck size={17} /> Expert Technicians</span>
            <span><Cog size={17} /> Genuine Parts</span>
            <span><BadgeCheck size={17} /> Trusted Service</span>
          </div>
        </div>
      </section>
      <div className="service-marquee">
        <div className="marquee-track">
          <span>RAHUL MOTORS</span><i>✦</i><span>PREMIUM SERVICE</span><i>✦</i><span>GENUINE PARTS</span><i>✦</i>    <span>EXPERT TECHNICIANS</span><i>✦</i>
          <span>RAHUL MOTORS</span><i>✦</i><span>PREMIUM SERVICE</span><i>✦</i><span>GENUINE PARTS</span><i>✦</i><span>EXPERT TECHNICIANS</span><i>✦</i>
        </div>
      </div>
      <section className="services-area">
        <div className="services-content">
          {servicesData.map((service, index) => (
            <article
              className={`service-detail ${index % 2 !== 0 ? "service-reverse" : ""}`}
              key={service.id}
            >
              <div className="service-main">
                <div className="service-main-content">
                  <div className="service-heading-row">
                    <div>
                      <span className="service-no">{service.no}</span>
                      <h2>{service.title}</h2>
                    </div>
                    <div className="service-time">
                      <Clock3 size={18} />
                      <span>
                        <small>Approx. Time</small>
                        {service.time}
                      </span>
                    </div>
                  </div>
                  <p className="service-tags">{service.tags}</p>
                  <p className="service-description">{service.description}</p>
                  <button
                    className="book-service"
                    onClick={() => openModal(service.title)}
                  >
                    Book This Service
                    <ArrowRight size={15} />
                  </button>
                </div>
                <div className="service-detail-image">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="service-extra">
                <div>
                  <h4>Included Work</h4>
                  <ul>
                    {service.included.map((item) => (
                      <li key={item}><Check size={14} /> {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Why Choose Us?</h4>
                  <ul>
                    {service.why.map((item) => (
                      <li key={item}><Check size={14} /> {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="service-bottom-cta">
        <div className="cta-bg" />
        <div className="cta-content">
          <div className="cta-icon"><CalendarDays size={23} /></div>
          <div>
            <span>READY TO GET STARTED?</span>
            <h2>Book Your Service Today</h2>
            <p>Choose your service and let our experts take care of your vehicle.</p>
          </div>
        </div>
        <div className="cta-buttons">
          <button onClick={() => openModal("General Appointment")}>
            Book Appointment
            <ArrowRight size={15} />
          </button>
          <button className="outline-btn" onClick={() => openModal("Service Enquiry")}>
            Contact Us
          </button>
        </div>
      </section>
      {selectedService && (
        <div className="booking-modal-backdrop" onClick={closeModal}>
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeModal}>
              <X size={20} />
            </button>
            <span className="modal-tag">QUICK BOOKING</span>
            <h3>{selectedService}</h3>
            <p>Enter your details to get an instant call back or WhatsApp confirmation.</p>
            <form onSubmit={handleSubmit} className="modal-form">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Phone / WhatsApp Number"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <input
                type="text"
                placeholder="Car Brand & Model (e.g. Creta, Swift)"
                required
                value={formData.car}
                onChange={(e) => setFormData({ ...formData, car: e.target.value })}
              />
              <button type="submit" className="modal-submit-btn">
                Confirm Booking via WhatsApp →
              </button>
            </form>
          </div>
        </div>
      )}
      <Footer />
    </main>
  );
}
export default Services;