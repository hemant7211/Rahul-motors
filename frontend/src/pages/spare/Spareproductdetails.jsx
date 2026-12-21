import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Products from "./Productdata";
import { useCart } from "../../context/CartContext";
import CartDrawer from "./CartDrawer";
import Footer from "../../components/footer/Footer";
import "./Spareproductdetails.css";

function Spareproductdetails() {
  const { id, category } = useParams();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const decodedCategory = decodeURIComponent(category || "").toLowerCase();

  // Jab user Similar Product par click kare toh page top par scroll ho
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id, category]);

  const product = Products.find(
    (item) =>
      item.id === Number(id) &&
      item.category.toLowerCase() === decodedCategory
  );

  if (!product) {
    return (
      <>
        <main className="sp-detail-page">
          <div className="sp-not-found">
            <h2>Product Not Found</h2>
            <Link to="/spare-parts">← Continue Shopping</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // Same category ke similar items (current product ko chhodkar max 4 items)
  const similarProducts = Products.filter(
    (item) =>
      item.category.toLowerCase() === product.category.toLowerCase() &&
      item.id !== product.id
  ).slice(0, 4);

  function handleAddToCart() {
    if (product.stock <= 0) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function enquireOnWhatsApp() {
    if (product.stock <= 0) {
      alert("This product is currently out of stock.");
      return;
    }

    const phone = "919350877933";
    const message = `Hello Rahul Motors, I want to enquire about:
Product: ${product.name}
Price: ₹${product.price.toLocaleString("en-IN")}
Category: ${product.category}
Product ID: ${product.id}`;

    const url =
      "https://wa.me" + phone + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <main className="sp-detail-page">
        {/* MAIN PRODUCT SECTION */}
        <section className="sp-detail-layout">
          <div className="sp-detail-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="sp-detail-info">
            <p className="sp-detail-eyebrow">
              RAHUL MOTORS • {product.category.toUpperCase()}
            </p>

            <h1>{product.name}</h1>

            <p className="sp-detail-price">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="sp-detail-description">{product.description}</p>

            {/* Specifications Table */}
            <div className="sp-detail-row">
              <span>Brand / Grade</span>
              <strong>{product.brand || "OEM Genuine Replacement"}</strong>
            </div>

            {product.compatibleCars?.length > 0 && (
              <div className="sp-detail-row">
                <span>Compatible Cars</span>
                <strong>{product.compatibleCars.join(", ")}</strong>
              </div>
            )}

            <div className="sp-detail-row">
              <span>Warranty</span>
              <strong>{product.warranty || "Manufacturer Standard Warranty"}</strong>
            </div>

            <div className="sp-detail-row">
              <span>Availability</span>
              <strong
                className={
                  product.stock > 0
                    ? "sp-detail-available"
                    : "sp-detail-unavailable"
                }
              >
                {product.stock > 0
                  ? `In Stock (${product.stock} units)`
                  : "Out of Stock"}
              </strong>
            </div>

            {/* Action Buttons */}
            <div className="sp-detail-actions">
              <button
                type="button"
                className="sp-add-cart-btn"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
              >
                {added ? "Added to Cart ✓" : "Add to Cart"}
              </button>

              <button
                type="button"
                className="sp-whatsapp-btn"
                onClick={enquireOnWhatsApp}
                disabled={product.stock <= 0}
              >
                Enquire on WhatsApp ↗
              </button>
            </div>

            <Link to="/spare-parts" className="sp-continue-link">
              ← Back to All Spare Parts
            </Link>
          </div>
        </section>

        {/* EXTENDED PRODUCT DESCRIPTION & HIGHLIGHTS */}
        <section className="sp-extended-info">
          <div className="sp-info-box">
            <h3>Product Details & Key Highlights</h3>
            <p>
              {product.longDescription ||
                `${product.name} is sourced directly from trusted automotive suppliers to ensure reliable performance, durability, and an exact fit for your vehicle. Inspected by Rahul Motors technicians before dispatch or workshop installation.`}
            </p>
            <ul className="sp-highlights-list">
              {(
                product.highlights || [
                  "100% Genuine & Quality-Tested Automotive Part",
                  "Direct OEM Fitment for Smooth Performance",
                  "Workshop Installation Available at Rahul Motors, Palwal",
                  "Quick Same-Day Pickup or Local Delivery Support",
                ]
              ).map((point, index) => (
                <li key={index}>✓ {point}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* SIMILAR ITEMS SECTION */}
        {similarProducts.length > 0 && (
          <section className="sp-similar-section">
            <div className="sp-similar-header">
              <h2>Similar {product.category}</h2>
              <Link to="/spare-parts">View All →</Link>
            </div>

            <div className="sp-similar-grid">
              {similarProducts.map((item) => {
                const itemUrl = `/spare-parts/${encodeURIComponent(
                  item.category
                )}/${item.id}`;
                return (
                  <Link
                    to={itemUrl}
                    className="sp-similar-card"
                    key={`${item.category}-${item.id}`}
                  >
                    <div className="sp-similar-img">
                      <img src={item.image} alt={item.name} loading="lazy" />
                    </div>
                    <div className="sp-similar-body">
                      <span className="sp-similar-cat">{item.category}</span>
                      <h4>{item.name}</h4>
                      <p className="sp-similar-price">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <CartDrawer />
    </>
  );
}

export default Spareproductdetails;
