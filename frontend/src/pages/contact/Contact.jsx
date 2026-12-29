const Contact = () => {
  const business = {
    name: "Rahul Motors",
    owner: "Govind Ram Saini",
    tagline: "Complete Car Care, All Under One Roof.",
    phone: "+919812679015",
    whatsappNumber: "917027286512", // Bina '+' ke country code ke saath
    instagramUrl: "https://www.instagram.com/sainihemant7211?knvt=aWI0OThpandodWEz", // Yahan apna exact Instagram profile URL dalein
    directReviewUrl:
  "https://search.google.com/local/writereview?placeid=ChIJlQgkfMDTDDkRMIRJyDIu0qQ",
  };

  const whatsappMessage = "Hi Rahul Motors, I visited your workshop.";
  const whatsappUrl = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  // 1-Click Save Contact (.vcf)
  const handleSaveContact = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${business.owner} (${business.name})
ORG:${business.name}
TEL;TYPE=CELL:${business.phone}
END:VCARD`;

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Rahul_Motors_Palwal.vcf";
    link.click();
    URL.revokeObjectURL(url);
  };

  const styles = {
    container: {
      height: "100dvh",
      width: "100%",
      overflow: "hidden",
      backgroundColor: "#cbe8ef",
      color: "#000000",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "20px",
      boxSizing: "border-box",
      fontFamily: "system-ui, -apple-system, sans-serif",
      userSelect: "none",
    },
    header: {
      textAlign: "center",
      paddingTop: "8px",
    },
    logoBox: {
        fontFamily:"ch",
      width: "100%",
      height: "80px",
      margin: "0 auto 12px auto",
      borderRadius: "6px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "24px",
      fontWeight: "800",
      color:"#f95858",
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
      backgroundColor:"black"
    },
    title: {
      fontSize: "30px",
      fontWeight: "700",
      margin: 0,
      letterSpacing: "-0.5px",
    },
    tagline: {
        fontFamily:"ch",
      color: "#000000",
      fontSize: "25px",
      marginTop: "4px",
    },
    buttonGroup: {
      display: "flex",
      flexDirection: "column",
      gap: "14px",
      margin: "auto",
      maxWidth: "380px",
      width: "100%",
    },
    btnBase: {
      width: "100%",
      padding: "16px 20px",
      borderRadius: "16px",
      fontSize: "16px",
      fontWeight: "600",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      textDecoration: "none",
      boxSizing: "border-box",
      cursor: "pointer",
      border: "none",
    },
    btnLeft: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    footer: {
        fontFamily:"ch",
      textAlign: "center",
      paddingBottom: "4px",
    },
    footerText: {
      fontSize: "20px",
      color: "#000000",
      margin: 0,
    },
  };

  return (
    <div style={styles.container}>
      {/* Top Header */}
      <div style={styles.header}>
        <div style={styles.logoBox}>ॐ 🔱 Rahul Motors 🔱 ॐ</div>
        {/* <h1 style={styles.title}>{business.name}</h1> */}
        <p style={styles.tagline}>{business.tagline}</p>
      </div>

      {/* Middle Action Buttons (No Scroll, Single Screen) */}
      <div style={styles.buttonGroup}>
        {/* 1. Direct Google Review Box Button */}
        <a
          href={business.directReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...styles.btnBase,
            backgroundColor: "#60d0e7",
            color: "#09090b",
            fontFamily:"ch",
            fontWeight: "700",
            boxShadow: "0 10px 25px rgba(255, 255, 255, 0.12)",
          }}
        >
          <span style={styles.btnLeft}>
            <span style={{ fontSize: "20px" }}>⭐</span>
            <span>Rate & Review on Google</span>
          </span>
          <span style={{ color: "#ef9312", fontSize: "18px" }}>→</span>
        </a>

        {/* 2. Save Contact Button */}
        <button
          onClick={handleSaveContact}
          style={{
            ...styles.btnBase,
            backgroundColor: "#3a3a3a",
            color: "#ffffff",
            fontFamily:"ch",
            border: "1px solid #27272a",
          }}
        >
          <span style={styles.btnLeft}>
            <span style={{ fontSize: "20px" }}>📇</span>
            <span>Save Contact</span>
          </span>
          <span style={{ color: "#71717a", fontSize: "13px" }}></span>
        </button>

        {/* 3. WhatsApp Direct Chat Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...styles.btnBase,
            backgroundColor: "#3a6718",
            color: "#ffffff",
            fontFamily:"ch",
            boxShadow: "0 10px 20px rgba(5, 150, 105, 0.25)",
          }}
        >
          <span style={styles.btnLeft}>
            <span style={{ fontSize: "20px" }}>💬</span>
            <span>Chat on WhatsApp</span>
          </span>
          <span style={{ color: "#a7f3d0", fontSize: "18px" }}>→</span>
        </a>

        {/* 4. Instagram Button */}
        <a
          href={business.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...styles.btnBase,
            background: "linear-gradient(90deg, #9333ea, #db2777, #f97316)",
            color: "#ffffff",
            fontFamily:"ch",
            boxShadow: "0 10px 20px rgba(219, 39, 119, 0.25)",
          }}
        >
          <span style={styles.btnLeft}>
            <span style={{ fontSize: "20px" }}>📸</span>
            <span>Follow on Instagram</span>
          </span>
          <span style={{ color: "#fbcfe8", fontSize: "18px" }}>→</span>
        </a>

      {/* 5. Website Button */}
      <a
        href="https://rahul-motors.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          ...styles.btnBase,
          backgroundColor: "#000000",
          color: "#ffffff",
          fontFamily:"ch",
          border: "1px solid #ffffff",
          boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)",
        }}
      >
        <span style={styles.btnLeft}>
          <span style={{ fontSize: "20px" }}>🌐</span>
          <span>Visit Our Website</span>
        </span>
        <span style={{ color: "#D97706", fontSize: "18px" }}>→</span>
      </a>
      </div>

      {/* Bottom Footer */}
      <div style={styles.footer}>
        <p style={styles.foote}>
          📍 ╰┈➤ Near Forest Office Camp, Palwal,HR
        </p>
      </div>
    </div>
  );
};

export default Contact;
