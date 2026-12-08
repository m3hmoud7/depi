import Footer from "../Home/Footer";
import AllTemp from "../temp/AllTemp";
import { useEffect } from "react";

import ProHead from "./ProHead";
import PropertiesSection from "./PropertiesSection";

export default function PropertiesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <AllTemp />
      <ProHead />
      <PropertiesSection />
      <Footer />
    </div>
  );
}
