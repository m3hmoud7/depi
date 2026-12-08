import AllTemp from "../temp/AllTemp";
import Footer from "../Home/Footer";
import ContactHead from "./ContactHead";
import ContactDetails from "./ContactDetails";
import { useEffect } from "react";

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <AllTemp />
      <ContactHead />
      <ContactDetails />
      <Footer />
    </div>
  );
}
