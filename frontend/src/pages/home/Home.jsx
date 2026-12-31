import { Link } from "react-router-dom";
import { servicesList, preOwnedCars, detailingServices, whyChooseUs } from "../../data/homedata";
import { useEffect, useRef, useState } from "react";
import "./Home.css";
import home1 from "../../assets/home1.webp";
import spare1 from "../../assets/spare1.webp";
import "../services/Services";
import Footer from "../../components/footer/Footer";
function Home() {
  const aboutRef = useRef(null);
  const [aboutVisible, setAboutVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAboutVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.3,
      }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);
  // service scroll animation
  const servicesRef = useRef(null);
  const [servicesVisible, setServicesVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setServicesVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (servicesRef.current) {
      observer.observe(servicesRef.current);
    }

    return () => observer.disconnect();
  }, []);
  return (
    <>
      <main className="home-page">
        <section
          className="hero-section">
          <img src={home1} alt="Mahindra Thar" className="hero-car" />
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <p className="hero-tagline">DRIVEN BY PASSION</p>
            <h1> RAHUL<br /><span>MOTORS</span></h1>
            <p className="hero-subtitle">Automotive Solutions</p>
            <p className="hero-brand">BY GLS GROUP</p>
          </div>
        </section>
        <section
          className={`about-section ${aboutVisible ? "show" : ""}`} ref={aboutRef}>
          <div className="about-image"><img src={spare1} alt="Rahul Motors"loading="lazy"
  decoding="async" /></div>
          <div className="about-content">
            <p className="about-tagline">ABOUT RAHUL MOTORS</p>
            <h2>YOUR CAR, <span>OUR PASSION</span></h2>
            <p className="about-description">
              From expert car repairs to premium detailing,
              Rahul Motors provides complete automotive
              solutions to keep your journey smooth.
            </p>
            <button className="about-btn">Explore Our Services →</button>
          </div>
        </section>
        <section className={`services-section ${servicesVisible ? "services-show" : ""}`} ref={servicesRef}>
          <h1>⚙︎ ── 🔧 Services 🔧 ── ⚙︎</h1>
          <div className="services-container">
            {servicesList.map((service) => (
              <div className="service-box" key={service.id}>
                <img src={service.image} alt={service.title} loading="lazy"
  decoding="async" className="service-img" />
                <div className="service-content">
                  <h3>{service.title}</h3>
                  {/* <p>{service.description}</p> */}
                  <Link to={service.link} className="service-link"><button className="explore-btn">Explore More →</button></Link>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="features">
          <span> <h1>⚙︎ ◈ ━━━ Pre-Owned Cars ━━━ ◈ ⚙︎</h1> </span>
          <div className="f-container">
            {preOwnedCars.map((car) => (
              <div className="f-box" key={car.id}>
                <img src={car.image} alt={car.name} loading="lazy"
  decoding="async" />
                <div className="f-content">
                  <h3>{car.name}</h3>
                  {/* <p>{car.details}</p> */}
                  <Link to={car.link} className="service-link"><button className="explore-btn">Check Now</button> </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="wash">
          <h1>⚙︎ ── 🛠️ Auto Detailing 🛠️ ── ⚙︎</h1>
          <div className="wash-container">
            {detailingServices.map((item) => (
              <div className="wash-detail" key={item.id}>
                <img src={item.image} alt={item.title} loading="lazy"
  decoding="async" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a href={item.link} className="book-btn">BOOK NOW</a>
              </div>
            ))}
          </div>
        </section>
        <section>
          <div className="choose">
            <h1>⚙︎ ─ 🔧 Why Rahul Motors 🔧 ─ ⚙︎</h1>
            <h3>Your Car, Our Responsibility</h3>
          </div>
          <div className="choose-container">
            {whyChooseUs.map((item) => {
              const IconComponent = item.icon;
              return (
                <div className="choose-box" key={item.id}>
                  <IconComponent className="why-icon" />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>
        <section className="google-rating-strip">
          <div className="rating-content">
            <span className="rating-stars">★★★★★</span>
            <p className="rating-text"><strong>4.9/5 Rated on Google</strong> • Trusted by Car Owners in Palwal</p>
            <a href="https://www.google.com/search?q=rahul+motors+palwal&ved=1t:230914&ictx=111&biw=1424&bih=670&dpr=1.35#sv=CAESzQEKuQEStgEKd0FERGJXZVlLV3lKNk9meXZPSUFRcWFnaDZEbVVNTEk1TFBOTjVpcTkwU1Nubm5MY1NiSWxrWkJZa0paUG1OSDZ4SElyakFDQy1aano4LTQ2Nm1sNE5sTkZocUlYOUVQNmF0d0thWlN5SDBPeGIxNzNzUVNLanlzEhdjNXNyYTV6Q0w2YXBodmNQbHRUMWtROBoiQUhOMEU3RnI2SUlrMWktVGNIal9CY3dlY3MxWjktdGM1QRIEODA1MRoBMyoAMAA4AUAAGAAg-YfiOkoCEAE" target="_blank" rel="noopener noreferrer" className="review-cta-btn" >
              See / Write Reviews →
            </a>
          </div>
        </section>
        <section id="contact" className="service-enquiry-section">
          <div className="contact">
            <h1>⚙︎ ── 🔧 Service Enquiry 🔧 ── ⚙︎</h1>
          </div>
          <div className="c-container">
            <div className="inquiry">
              <h1>Book a Service</h1>
              <p className="inquiry-text">
                Share your car details and our team will call you back shortly.
              </p>
              <form className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone / WhatsApp Number</label>
                  <input type="tel" id="phone" placeholder="Enter 10-digit mobile number" required />
                </div>
                <div className="form-group">
                  <label htmlFor="car">Car Brand & Model</label>
                  <input type="text" id="car" placeholder="e.g. Hyundai Creta, Mahindra Thar" required />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Service Needed</label>
                  <select id="service" required>
                    <option value="">Select a service...</option>
                    <option value="Car Repair & Servicing">Car Repair & Servicing</option>
                    <option value="Car Washing & Detailing">Car Washing & Detailing</option>
                    <option value="Car Painting & Denting">Car Painting & Denting</option>
                    <option value="Car Modification">Car Modification</option>
                    <option value="Genuine Spare Parts">Genuine Spare Parts</option>
                    <option value="Buy / Sell / Rent Car">Buy / Sell / Rent Car</option>
                  </select>
                </div>
                <div className="submit-box">
                  <button type="submit">Get Call Back →</button>
                </div>
              </form>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
export default Home;