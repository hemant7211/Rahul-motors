import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  // useLocation se current page ka URL path milta hai
  const { pathname } = useLocation();

  // Jab bhi pathname (URL) badlega, yeh useEffect chalega
  useEffect(() => {
    window.scrollTo(0, 0); // Screen ko bilkul top (x=0, y=0) par le aayega
  }, [pathname]);

  return null; // Yeh screen par kuch dikhata nahi, sirf background mein kaam karta hai
}

export default ScrollToTop;
