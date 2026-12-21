import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollBehavior } from "../utils/scroll";

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: scrollBehavior() });
        }, 0);
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
    }
  }, [location]);

  return null;
}
export default ScrollToHash;
