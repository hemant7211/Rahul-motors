import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";
import Footer from "../../components/footer/Footer";
import { usedcarsdata } from "../../data/usedcarsdata";
import "./Usedcars.css";

const API_URL = `${API_BASE_URL}/api/used-cars`;
const formatPrice = (price) => `₹${Number(price).toLocaleString("en-IN")}`;

function UsedCars() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const currentUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  }, []);
  const isLoggedIn = Boolean(token && currentUser);

  const [dbCars, setDbCars] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchUsedCars = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        if (res.ok && data.cars) {
          setDbCars(data.cars);
        }
      } catch (err) {
        console.error("Failed to fetch used cars:", err);
      }
    };
    fetchUsedCars();
  }, []);

  const allCars = useMemo(() => [...dbCars, ...usedcarsdata], [dbCars]);

  const [search, setSearch] = useState("");
  const [fuel, setFuel] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxBudget, setMaxBudget] = useState("all");
  const [selectedCar, setSelectedCar] = useState(null);
  const [activeImage, setActiveImage] = useState("");

  const [sellModalOpen, setSellModalOpen] = useState(false);
  const [imageFiles, setImageFiles] = useState([]);
  const [sellData, setSellData] = useState({
    name: "",
    variant: "",
    year: "2022",
    km: "",
    fuel: "Petrol",
    transmission: "Manual",
    owners: "1",
    price: "",
    description: "",
  });

  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
    message: "",
  });
  const [formError, setFormError] = useState("");

  const filteredCars = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    let result = allCars.filter((car) => {
      const matchesSearch =
        car.name.toLowerCase().includes(searchText) ||
        (car.variant || "").toLowerCase().includes(searchText) ||
        String(car.year).includes(searchText);

      const matchesFuel = fuel === "All" || car.fuel === fuel;
      const matchesBudget =
        maxBudget === "all" || Number(car.price) <= Number(maxBudget);

      return matchesSearch && matchesFuel && matchesBudget;
    });

    if (sort === "low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sort === "high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sort === "newest") {
      result.sort((a, b) => Number(b.year) - Number(a.year));
    }

    return result;
  }, [allCars, search, fuel, sort, maxBudget]);

  function handleImageUpload(e) {
    const files = Array.from(e.target.files || []);
    setImageFiles(files);
  }

  async function handlePostCarSubmit(event) {
    event.preventDefault();
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    setSubmitting(true);
    try {
      const formPayload = new FormData();
      formPayload.append("name", sellData.name.trim());
      formPayload.append("variant", sellData.variant.trim() || "Standard");
      formPayload.append("year", sellData.year);
      formPayload.append("km", sellData.km);
      formPayload.append("fuel", sellData.fuel);
      formPayload.append("transmission", sellData.transmission);
      formPayload.append("owners", sellData.owners);
      formPayload.append("price", sellData.price);
      formPayload.append("description", sellData.description);

      if (imageFiles.length > 0) {
        imageFiles.forEach((file) => {
          formPayload.append("images", file);
        });
      }

      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formPayload,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to post car.");
      }

      setDbCars((prev) => [data.car, ...prev]);
      setSellModalOpen(false);
      setImageFiles([]);
      setSellData({
        name: "",
        variant: "",
        year: "2022",
        km: "",
        fuel: "Petrol",
        transmission: "Manual",
        owners: "1",
        price: "",
        description: "",
      });

      alert("Car posted successfully on Rahul Motors!");
    } catch (error) {
      alert(error.message || "Error posting car.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteUserCar(carId) {
    if (!window.confirm("Are you sure you want to delete this car listing?")) {
      return;
    }

    try {
      const res = await fetch(`${API_URL}/${carId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Delete failed.");
      }

      setDbCars((prev) => prev.filter((c) => (c._id || c.id) !== carId));
      if ((selectedCar?._id || selectedCar?.id) === carId) closeDetails();
    } catch (error) {
      alert(error.message || "Unable to delete car.");
    }
  }

  function openDetails(car) {
    setSelectedCar(car);
    setActiveImage(car.image);
    setCustomer({ name: "", mobile: "", message: "" });
    setFormError("");
  }

  function closeDetails() {
    setSelectedCar(null);
    setActiveImage("");
    setFormError("");
  }

   function handleCustomerChange(event) {
    const { name, value } = event.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
    setFormError("");
  }

  function handleEnquirySubmit(event) {
    event.preventDefault();
    setFormError("");

    if (!customer.name.trim()) {
      setFormError("Please enter your name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(customer.mobile)) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const phone = "919350877933";
    const message = `Hello Rahul Motors, I am interested in buying a Pre-Owned Car:

*Car:* ${selectedCar.name} ${selectedCar.variant} (${selectedCar.year})
*Asking Price:* ${formatPrice(selectedCar.price)}
*Details:* ${Number(selectedCar.km).toLocaleString("en-IN")} km • ${selectedCar.fuel} • ${selectedCar.transmission}

*Buyer Name:* ${customer.name}
*Mobile:* ${customer.mobile}
${customer.message ? `*Note:* ${customer.message}` : ""}

Please share availability & test drive details.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    closeDetails();
  }

  return (
    <>
      <main className="used-page">
        {/* Hero */}
        <section className="used-hero">
          <div className="used-hero-content">
            <span className="used-eyebrow">RAHUL MOTORS BY GLS GROUP</span>

            <h1>
              Buy or Sell Your
              <span> Pre-Owned Car.</span>
            </h1>

            <p>
              Explore workshop-inspected pre-owned cars or post your own car
              directly on Rahul Motors to reach genuine local buyers.
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="#used-inventory" className="used-hero-button">
                Explore Cars
              </a>
              <button
                type="button"
                className="used-hero-button"
                onClick={() => {
                  if (!isLoggedIn) {
                    alert("Please login first to post your car!");
                    navigate("/login");
                    return;
                  }
                  setSellModalOpen(true);
                }}
                style={{
                  background: "transparent",
                  border: "1px solid #d97706",
                  color: "#f9fafb",
                  cursor: "pointer",
                }}
              >
                + Post Your Car
              </button>
            </div>
          </div>

          <div className="used-hero-decoration" aria-hidden="true">
            <span>PRE-OWNED</span>
            <strong>YOUR NEXT DRIVE</strong>
          </div>
        </section>

        {/* Inventory */}
        <section className="used-inventory" id="used-inventory">
          <div className="used-section-heading">
            <div>
              <span className="used-eyebrow">OUR COLLECTION</span>
              <h2>Explore Used Cars</h2>
              <p>Search and compare vehicles before making an enquiry.</p>
            </div>

            <span className="used-results-count">
              {filteredCars.length} Cars
            </span>
          </div>

          {/* Search and filters */}
          <div className="used-filters">
            <label className="used-search">
              <span>Search Cars</span>
              <input
                type="search"
                placeholder="Search brand, model or year..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>

            <label>
              <span>Fuel Type</span>
              <select
                value={fuel}
                onChange={(event) => setFuel(event.target.value)}
              >
                <option value="All">All Fuel Types</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="CNG">CNG</option>
              </select>
            </label>

            <label>
              <span>Maximum Budget</span>
              <select
                value={maxBudget}
                onChange={(event) => setMaxBudget(event.target.value)}
              >
                <option value="all">Any Budget</option>
                <option value="500000">Up to ₹5 Lakh</option>
                <option value="750000">Up to ₹7.5 Lakh</option>
                <option value="1000000">Up to ₹10 Lakh</option>
                <option value="1500000">Up to ₹15 Lakh</option>
              </select>
            </label>

            <label>
              <span>Sort By</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </label>
          </div>

          {/* Car listing cards */}
          <div className="used-car-grid">
            {filteredCars.map((car) => {
              const carKey = car._id || car.id;
              const canDelete =
                car.isUserListed &&
                isLoggedIn &&
                (car.ownerId === currentUser?.id ||
                  currentUser?.role === "admin");

              return (
                <article className="used-car-card" key={carKey}>
                  <button
                    type="button"
                    className="used-image-button"
                    onClick={() => openDetails(car)}
                    aria-label={`View details of ${car.name}`}
                  >
                    <img
                      className="used-car-image"
                      src={car.image}
                      alt={car.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                        event.currentTarget.nextElementSibling.style.display =
                          "flex";
                      }}
                    />

                    <div className="used-image-fallback" aria-hidden="true">
                      <span>RAHUL MOTORS</span>
                      <strong>{car.name}</strong>
                      <small>CAR IMAGE</small>
                    </div>

                    <span className="used-year-badge">
                      {car.year} {car.isUserListed ? "• Owner Listed" : ""}
                      {car.images?.length > 1 ? ` • ${car.images.length} Photos` : ""}
                    </span>
                  </button>

                  <div className="used-card-content">
                    <div className="used-card-title">
                      <div>
                        <h3>{car.name}</h3>
                        <p>{car.variant}</p>
                      </div>
                    </div>

                    <div className="used-car-specs">
                      <span>{Number(car.km).toLocaleString("en-IN")} km</span>
                      <span>{car.fuel}</span>
                      <span>{car.transmission}</span>
                    </div>

                    <div className="used-card-bottom">
                      <div>
                        <span className="used-price-label">Asking Price</span>
                        <strong className="used-car-price">
                          {formatPrice(car.price)}
                        </strong>
                      </div>

                      <div style={{ display: "flex", gap: "8px" }}>
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => handleDeleteUserCar(car._id)}
                            style={{
                              background: "#dc2626",
                              color: "#fff",
                              border: "none",
                              borderRadius: "6px",
                              padding: "8px 10px",
                              cursor: "pointer",
                              fontSize: "12px",
                            }}
                          >
                            Delete
                          </button>
                        )}

                        <button
                          type="button"
                          className="used-details-button"
                          onClick={() => openDetails(car)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredCars.length === 0 && (
            <div className="used-empty">
              <h3>No matching cars found</h3>
              <p>Try changing your search, budget or fuel filters.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setFuel("All");
                  setMaxBudget("all");
                  setSort("featured");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
        {/* Details popup with Multiple Image Gallery */}
        {selectedCar && (
          <div
            className="used-modal-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeDetails();
            }}
          >
            <section
              className="used-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="used-modal-title"
            >
              <div className="used-modal-header">
                <div>
                  <span className="used-eyebrow">
                    {selectedCar.isUserListed
                      ? `LISTED BY ${selectedCar.ownerName?.toUpperCase()}`
                      : "VEHICLE DETAILS"}
                  </span>
                  <h2 id="used-modal-title">{selectedCar.name}</h2>
                </div>

                <button
                  type="button"
                  className="used-modal-close"
                  onClick={closeDetails}
                  aria-label="Close vehicle details"
                >
                  &times;
                </button>
              </div>

              <div className="used-modal-body">
                <div className="used-modal-car">
                  <div className="used-modal-image-wrap">
                    <img
                      src={activeImage || selectedCar.image}
                      alt={selectedCar.name}
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                        event.currentTarget.nextElementSibling.style.display =
                          "flex";
                      }}
                    />

                    <div className="used-image-fallback" aria-hidden="true">
                      <span>RAHUL MOTORS</span>
                      <strong>{selectedCar.name}</strong>
                      <small>CAR IMAGE</small>
                    </div>
                  </div>

                  {/* Multiple Photo Thumbnails */}
                  {selectedCar.images && selectedCar.images.length > 1 && (
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                        marginTop: "10px",
                        overflowX: "auto",
                        paddingBottom: "4px",
                      }}
                    >
                      {selectedCar.images.map((imgUrl, idx) => {
                        const isSelected =
                          (activeImage || selectedCar.image) === imgUrl;
                        return (
                          <img
                            key={idx}
                            src={imgUrl}
                            alt={`${selectedCar.name} view ${idx + 1}`}
                            onClick={() => setActiveImage(imgUrl)}
                            style={{
                              width: "68px",
                              height: "50px",
                              objectFit: "cover",
                              borderRadius: "6px",
                              cursor: "pointer",
                              flexShrink: 0,
                              border: isSelected
                                ? "2px solid #d97706"
                                : "2px solid rgba(255,255,255,0.15)",
                              opacity: isSelected ? 1 : 0.7,
                            }}
                          />
                        );
                      })}
                    </div>
                  )}

                  <div className="used-modal-price">
                    <span>Asking Price</span>
                    <strong>{formatPrice(selectedCar.price)}</strong>
                  </div>

                  <p className="used-modal-description">
                    {selectedCar.description}
                  </p>

                  <div className="used-detail-grid">
                    <div>
                      <span>Model Year</span>
                      <strong>{selectedCar.year}</strong>
                    </div>
                    <div>
                      <span>Kilometres Driven</span>
                      <strong>
                        {Number(selectedCar.km).toLocaleString("en-IN")} km
                      </strong>
                    </div>
                    <div>
                      <span>Fuel Type</span>
                      <strong>{selectedCar.fuel}</strong>
                    </div>
                    <div>
                      <span>Transmission</span>
                      <strong>{selectedCar.transmission}</strong>
                    </div>
                    <div>
                      <span>Previous Owners</span>
                      <strong>{selectedCar.owners}</strong>
                    </div>
                    <div>
                      <span>Variant</span>
                      <strong>{selectedCar.variant}</strong>
                    </div>
                  </div>
                </div>

                {/* Enquiry form */}
                <div className="used-enquiry-panel">
                  <span className="used-eyebrow">INTERESTED?</span>
                  <h3>Enquire About This Car</h3>
                  <p>
                    Share your details to send an instant WhatsApp enquiry to
                    Rahul Motors.
                  </p>

                  <form
                    className="used-enquiry-form"
                    onSubmit={handleEnquirySubmit}
                  >
                    <label>
                      Your Name
                      <input
                        type="text"
                        name="name"
                        value={customer.name}
                        onChange={handleCustomerChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </label>

                    <label>
                      Mobile Number
                      <input
                        type="tel"
                        name="mobile"
                        value={customer.mobile}
                        onChange={handleCustomerChange}
                        placeholder="10-digit mobile number"
                        inputMode="numeric"
                        maxLength={10}
                        required
                      />
                    </label>

                    <label>
                      Message (Optional)
                      <textarea
                        name="message"
                        value={customer.message}
                        onChange={handleCustomerChange}
                        placeholder="Ask about price, condition or a test drive..."
                        rows={4}
                      />
                    </label>

                    {formError && (
                      <p className="used-form-error" role="alert">
                        {formError}
                      </p>
                    )}

                    <button type="submit" className="used-submit-button">
                      Enquire on WhatsApp →
                    </button>
                  </form>
                </div>
              </div>
            </section>
          </div>
        )}

                {/* POST YOUR CAR MODAL (Logged-in Users Only - Multiple Photos) */}
        {sellModalOpen && (
          <div
            className="used-modal-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSellModalOpen(false);
            }}
          >
            <section className="used-modal" style={{ maxWidth: "520px" }}>
              <div className="used-modal-header">
                <div>
                  <span className="used-eyebrow">
                    POSTING AS {currentUser?.name?.toUpperCase()}
                  </span>
                  <h2>List Your Car on Rahul Motors</h2>
                </div>

                <button
                  type="button"
                  className="used-modal-close"
                  onClick={() => setSellModalOpen(false)}
                  aria-label="Close post car form"
                >
                  &times;
                </button>
              </div>

              <div className="used-enquiry-panel" style={{ padding: "20px" }}>
                <form
                  className="used-enquiry-form"
                  onSubmit={handlePostCarSubmit}
                >
                  <label>
                    Car Brand &amp; Model
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maruti Swift, Hyundai Creta"
                      value={sellData.name}
                      onChange={(e) =>
                        setSellData({ ...sellData, name: e.target.value })
                      }
                    />
                  </label>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "10px",
                    }}
                  >
                    <label>
                      Variant
                      <input
                        type="text"
                        placeholder="e.g. VXI, SX"
                        value={sellData.variant}
                        onChange={(e) =>
                          setSellData({ ...sellData, variant: e.target.value })
                        }
                      />
                    </label>

                    <label>
                      Model Year
                      <input
                        type="number"
                        required
                        min="2000"
                        max="2026"
                        value={sellData.year}
                        onChange={(e) =>
                          setSellData({ ...sellData, year: e.target.value })
                        }
                      />
                    </label>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "10px",
                    }}
                  >
                    <label>
                      Kilometres Driven
                      <input
                        type="number"
                        required
                        placeholder="e.g. 35000"
                        value={sellData.km}
                        onChange={(e) =>
                          setSellData({ ...sellData, km: e.target.value })
                        }
                      />
                    </label>

                    <label>
                      Asking Price (₹)
                      <input
                        type="number"
                        required
                        placeholder="e.g. 450000"
                        value={sellData.price}
                        onChange={(e) =>
                          setSellData({ ...sellData, price: e.target.value })
                        }
                      />
                    </label>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "10px",
                    }}
                  >
                    <label>
                      Fuel Type
                      <select
                        value={sellData.fuel}
                        onChange={(e) =>
                          setSellData({ ...sellData, fuel: e.target.value })
                        }
                      >
                        <option value="Petrol">Petrol</option>
                        <option value="Diesel">Diesel</option>
                        <option value="CNG">CNG</option>
                      </select>
                    </label>

                    <label>
                      Transmission
                      <select
                        value={sellData.transmission}
                        onChange={(e) =>
                          setSellData({
                            ...sellData,
                            transmission: e.target.value,
                          })
                        }
                      >
                        <option value="Manual">Manual</option>
                        <option value="Automatic">Automatic</option>
                      </select>
                    </label>
                  </div>

                  <label>
                    Upload Car Photos (Up to 6)
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                    />
                    {imageFiles.length > 0 && (
                      <small style={{ color: "#10b981", marginTop: "4px" }}>
                        {imageFiles.length} photos selected
                      </small>
                    )}
                  </label>

                  <button
                    type="submit"
                    className="used-submit-button"
                    disabled={submitting}
                  >
                    {submitting
                      ? "Uploading Photos & Posting..."
                      : "Post Car Live on Website →"}
                  </button>
                </form>
              </div>
            </section>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default UsedCars;
