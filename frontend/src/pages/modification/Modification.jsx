import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/footer/Footer";
import {
  modAccessories,
  modPackages,
  modFaqs,
} from "../../data/modificationdata";
import "./Modification.css";

const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const categories = ["All", "Interior", "Exterior", "Lighting", "Utility"];

export default function Modification() {
  const [selectedCar, setSelectedCar] = useState("Hatchback");
  const [selectedItems, setSelectedItems] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [notice, setNotice] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const navigate = useNavigate();

  const filteredAccessories = useMemo(() => {
    const searchText = search.toLowerCase().trim();
    return modAccessories.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchText) ||
        item.description.toLowerCase().includes(searchText);
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const selectedProducts = useMemo(
    () => modAccessories.filter((item) => selectedItems.includes(item.id)),
    [selectedItems]
  );

  const partsTotal = selectedProducts.reduce(
    (total, item) => total + item.price,
    0
  );
  const labourTotal = selectedProducts.reduce(
    (total, item) => total + item.labour,
    0
  );
  const customTotal = partsTotal + labourTotal;

  const toggleCustomItem = (item) => {
    setSelectedItems((prev) =>
      prev.includes(item.id)
        ? prev.filter((id) => id !== item.id)
        : [...prev, item.id]
    );
    setNotice("");
  };

  const beginModificationCheckout = (request) => {
    const checkoutRequest = {
      ...request,
      source: "modification",
      createdAt: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem(
        "rahulModificationCheckout",
        JSON.stringify(checkoutRequest)
      );
    } catch {
      // Route state still carries the request
    }

    navigate("/modification-checkout", {
  state: { modificationCheckout: checkoutRequest },
});

  };

  const handleBuyNow = (item) => {
    const vehicleType = item.cars.includes(selectedCar)
      ? selectedCar
      : item.cars[0];

    beginModificationCheckout({
      type: "individual",
      title: item.name,
      vehicleType,
      items: [
        {
          id: item.id,
          name: item.name,
          image: item.image,
          category: item.category,
          price: item.price,
          labour: item.labour,
          quantity: 1,
        },
      ],
      partsTotal: item.price,
      labourTotal: item.labour,
      total: item.price + item.labour,
    });
  };

  const handlePackage = (item) => {
    beginModificationCheckout({
      type: "package",
      title: item.name,
      vehicleType: selectedCar,
      packageFeatures: item.items,
      items: [
        {
          id: item.id,
          name: item.name,
          image: item.image,
          price: item.price,
          labour: item.labour,
          quantity: 1,
        },
      ],
      partsTotal: item.price,
      labourTotal: item.labour,
      total: item.price + item.labour,
    });
  };

  const handleCustomPackage = () => {
    if (selectedItems.length === 0) {
      setNotice("Please add at least one compatible accessory from the grid.");
      return;
    }

    beginModificationCheckout({
      type: "custom",
      title: "Custom Modification Design",
      vehicleType: selectedCar,
      items: selectedProducts.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        category: item.category,
        price: item.price,
        labour: item.labour,
        quantity: 1,
      })),
      partsTotal,
      labourTotal,
      total: customTotal,
    });
  };

  const handleWhatsAppCustomQuote = () => {
    if (selectedItems.length === 0) {
      setNotice("Please select at least one accessory first.");
      return;
    }

    const phone = "919350877933";
    const itemsText = selectedProducts
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (Parts: ${money(item.price)} + Labour: ${money(item.labour)})`
      )
      .join("\n");

    const message = `Hello Rahul Motors, I want a Custom Modification Quote:

*Vehicle Type:* ${selectedCar}
*Selected Upgrades:*
${itemsText}

*Parts Total:* ${money(partsTotal)}
*Labour Total:* ${money(labourTotal)}
*Estimated Total:* ${money(customTotal)}

Please confirm exact fitment & appointment slot.`;

    const url =
      "https://wa.me" + phone + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <main className="mod-page">
        {/* 1. CINEMATIC HERO */}
        <section className="mod-hero">
          <div className="mod-hero-overlay" />
          <div className="mod-hero-content">
            <p className="mod-eyebrow">GLS GROUP PRESENTS · RAHUL MOTORS</p>
            <h1>
              REDEFINE
              <br />
              YOUR <span>RIDE.</span>
            </h1>
            <p className="mod-hero-description">
              Your vision. Your style. Your build. Upgrade your car with
              personalized automotive modifications.
            </p>
            <div className="mod-hero-actions">
              <a href="#mod-packages" className="mod-btn mod-btn-primary">
                Explore Packages <span>↗</span>
              </a>
              <a href="#design-car" className="mod-btn mod-btn-outline">
                Design Your Own
              </a>
            </div>
            <div className="mod-hero-meta">
              <span>01 / PERSONALIZED BUILDS</span>
              <span>EST. RAHUL MOTORS</span>
            </div>
          </div>
          <div className="mod-hero-side-label">CUSTOMIZATION STUDIO</div>
        </section>

        {/* 2. READY-MADE PACKAGES */}
        <section className="mod-section" id="mod-packages">
          <div className="mod-section-heading">
            <div>
              <p className="mod-eyebrow">CURATED FOR YOUR DRIVE</p>
              <h2>
                Modification <span>Packages.</span>
              </h2>
            </div>
            <p className="mod-section-description">
              Ready-made upgrades with transparent parts and labour breakdowns.
            </p>
          </div>
          <div className="mod-package-grid">
            {modPackages.map((item) => (
              <article className="mod-package-card" key={item.id}>
                <div className="mod-package-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="mod-package-number">{item.number}</span>
                  {item.popular && (
                    <span className="mod-popular-label">POPULAR</span>
                  )}
                </div>
                <div className="mod-package-body">
                  <p className="mod-card-kicker">MODIFICATION PACKAGE</p>
                  <h3>{item.name}</h3>
                  <p className="mod-card-description">{item.tagline}</p>
                  <ul className="mod-package-features">
                    {item.items.map((feature) => (
                      <li key={feature}>
                        <span>✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mod-price-breakdown">
                    <div>
                      <span>Parts</span>
                      <strong>{money(item.price)}</strong>
                    </div>
                    <div>
                      <span>Labour</span>
                      <strong>{money(item.labour)}</strong>
                    </div>
                  </div>
                  <div className="mod-package-total">
                    <span>Package total</span>
                    <strong>{money(item.price + item.labour)}</strong>
                  </div>
                  <button
                    type="button"
                    className="mod-btn mod-btn-primary mod-full-btn"
                    onClick={() => handlePackage(item)}
                  >
                    Book Package <span>↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

               {/* 3. DESIGN YOUR OWN CAR */}
        <section className="mod-builder-section" id="design-car">
          <div className="mod-builder-intro">
            <p className="mod-eyebrow">MADE FOR YOUR TASTE</p>
            <h2>
              Design Your
              <br />
              <span>Own Car.</span>
            </h2>
            <p>
              Choose your vehicle, then add compatible accessories directly from
              the accessories grid. Your estimate updates as you select items.
            </p>
            <div className="mod-builder-benefit">
              <span>01</span> Choose your vehicle
            </div>
            <div className="mod-builder-benefit">
              <span>02</span> Select accessories below
            </div>
            <div className="mod-builder-benefit">
              <span>03</span> Review your estimate and send an inquiry
            </div>
          </div>

          <div className="mod-builder-panel">
            <div className="mod-builder-panel-header">
              <div>
                <p className="mod-card-kicker">CUSTOM CONFIGURATOR</p>
                <h3>Your Vehicle</h3>
              </div>
              <span className="mod-builder-step">STEP 01 — 03</span>
            </div>

            <label className="mod-field-label" htmlFor="mod-car-select">
              Select your car type
            </label>
            <select
              id="mod-car-select"
              className="mod-car-select"
              value={selectedCar}
              onChange={(event) => {
                setSelectedCar(event.target.value);
                setSelectedItems([]);
                setNotice("");
              }}
            >
              <option value="Hatchback">Hatchback</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Luxury">Luxury car</option>
            </select>

            <div className="mod-vehicle-selected-note">
              <strong>Selected vehicle: {selectedCar}</strong>
              <p>
                Only accessories compatible with this vehicle can be added to
                your custom design. Exact make, model and variant will be
                confirmed during the inquiry.
              </p>
              <a
                href="#mod-accessories"
                className="mod-btn mod-btn-primary mod-full-btn"
              >
                Browse Compatible Accessories <span>↘</span>
              </a>
            </div>
          </div>
        </section>

        {/* 4. INDIVIDUAL ACCESSORIES */}
        <section
          className="mod-section mod-accessories-section"
          id="mod-accessories"
        >
          <div className="mod-section-heading">
            <div>
              <p className="mod-eyebrow">UPGRADE YOUR WAY</p>
              <h2>
                Modification <span>Accessories.</span>
              </h2>
            </div>
            <p className="mod-section-description">
              Choose compatible accessories, see the live parts + labour
              estimate, or buy any item individually.
            </p>
          </div>

          <div className="mod-catalog-controls">
            <div className="mod-search-box">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search modification accessories..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search modification accessories"
              />
            </div>

            <div className="mod-category-filters">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={activeCategory === category ? "active" : ""}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredAccessories.length > 0 ? (
            <div className="mod-accessory-grid">
              {filteredAccessories.map((item) => {
                const discount = Math.round(
                  ((item.oldPrice - item.price) / item.oldPrice) * 100
                );
                return (
                  <article className="mod-accessory-card" key={item.id}>
                    <div className="mod-accessory-image">
                      <img src={item.image} alt={item.name} loading="lazy" />
                      <span className="mod-discount-badge">
                        {discount}% OFF
                      </span>
                    </div>

                    <div className="mod-accessory-body">
                      <span className="mod-accessory-category">
                        {item.category}
                      </span>
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <p className="mod-accessory-compatibility">
                        <strong>Compatible with:</strong>{" "}
                        {item.cars.join(", ")}
                      </p>

                      <div className="mod-accessory-price">
                        <strong>{money(item.price)}</strong>
                        <del>{money(item.oldPrice)}</del>
                      </div>

                      <div className="mod-accessory-actions">
                        <button
                          type="button"
                          className="mod-btn mod-btn-primary"
                          onClick={() => handleBuyNow(item)}
                        >
                          Buy Now
                        </button>

                        <button
                          type="button"
                          className={`mod-btn mod-btn-outline ${
                            selectedItems.includes(item.id) ? "is-added" : ""
                          }`}
                          disabled={!item.cars.includes(selectedCar)}
                          onClick={() => toggleCustomItem(item)}
                        >
                          {!item.cars.includes(selectedCar)
                            ? "Not Compatible"
                            : selectedItems.includes(item.id)
                            ? "Remove from Custom"
                            : "Add to Custom"}
                        </button>
                      </div>

                      <p className="mod-install-note">
                        Labour for installation: {money(item.labour)}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mod-empty-state">
              <h3>No accessories found</h3>
              <p>Try another search or choose a different category.</p>
            </div>
          )}

          {/* LIVE ESTIMATE */}
          <section className="mod-live-estimate" aria-live="polite">
            <div className="mod-live-estimate-heading">
              <div>
                <p className="mod-card-kicker">YOUR CUSTOM DESIGN</p>
                <h3>Live Estimate</h3>
                <p>
                  {selectedCar} · {selectedProducts.length}{" "}
                  {selectedProducts.length === 1 ? "accessory" : "accessories"}{" "}
                  selected
                </p>
              </div>
              <div className="mod-live-estimate-total">
                <span>Estimated total</span>
                <strong>{money(customTotal)}</strong>
              </div>
            </div>

            {selectedProducts.length > 0 ? (
              <div className="mod-estimate-items">
                {selectedProducts.map((item) => (
                  <div className="mod-estimate-item" key={item.id}>
                    <div>
                      <strong>{item.name}</strong>
                      <small>
                        Parts {money(item.price)} · Labour {money(item.labour)}
                      </small>
                    </div>
                    <div className="mod-estimate-item-total">
                      <strong>{money(item.price + item.labour)}</strong>
                      <button
                        type="button"
                        onClick={() => toggleCustomItem(item)}
                        aria-label={`Remove ${item.name} from custom design`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mod-estimate-empty">
                No accessories selected yet. Choose “Add to Custom” on a
                compatible accessory above.
              </p>
            )}

            <div className="mod-live-estimate-breakdown">
              <div>
                <span>Parts total</span>
                <strong>{money(partsTotal)}</strong>
              </div>
              <div>
                <span>Installation labour</span>
                <strong>{money(labourTotal)}</strong>
              </div>
              <div className="mod-live-estimate-grand">
                <span>Estimated total</span>
                <strong>{money(customTotal)}</strong>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button
                type="button"
                className="mod-btn mod-btn-primary"
                style={{ flex: 1 }}
                onClick={handleCustomPackage}
                disabled={selectedItems.length === 0}
              >
                Proceed to Checkout ↗
              </button>

              <button
                type="button"
                className="mod-btn mod-btn-outline"
                style={{
                  flex: 1,
                  borderColor: "#16a34a",
                  color: "#4ade80",
                }}
                onClick={handleWhatsAppCustomQuote}
                disabled={selectedItems.length === 0}
              >
                Send Quote on WhatsApp ↗
              </button>
            </div>

            <p className="mod-estimate-disclaimer">
              This is an estimate. Final compatibility, availability and labour
              charges will be confirmed by Rahul Motors.
            </p>
          </section>
        </section>

        {/* 5. FINAL CTA */}
        <section className="mod-final-cta">
          <p className="mod-eyebrow">YOUR VISION. OUR WORKSHOP.</p>
          <h2>
            LET'S MODIFY
            <br />
            YOUR <span>RIDE.</span>
          </h2>
          <a href="#mod-packages" className="mod-btn mod-btn-primary">
            Explore Packages <span>↗</span>
          </a>
        </section>

        {/* 6. FREQUENTLY ASKED QUESTIONS */}
        <section className="mod-faq-section" id="mod-faq">
          <div className="mod-faq-heading">
            <p className="mod-eyebrow">GOT QUESTIONS? WE HAVE ANSWERS.</p>
            <h2>
              Frequently Asked <span>Questions.</span>
            </h2>
            <p>
              Everything you need to know before upgrading your ride with Rahul
              Motors.
            </p>
          </div>

          <div className="mod-faq-list">
            {modFaqs.map((faq, index) => (
              <article
                className={`mod-faq-item ${openFaq === index ? "is-open" : ""}`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="mod-faq-question"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  <span className="mod-faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mod-faq-question-text">
                    {faq.question}
                  </span>
                  <span className="mod-faq-icon" aria-hidden="true">
                    {openFaq === index ? "-" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="mod-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="mod-faq-footer">
            <p>Still have questions about your build?</p>
            <a href="#design-car" className="mod-btn mod-btn-primary">
              Design Your Own <span>↗</span>
            </a>
          </div>
        </section>

            {/* DEMO ACTION FEEDBACK */}
     {notice && (
       <div className="mod-notice" role="status">
         <p>{notice}</p>
         <button
           type="button"
           onClick={() => setNotice("")}
           aria-label="Close notification"
         >
           ×
         </button>
       </div>
     )}
   </main>

   <Footer />
 </>
  );
}