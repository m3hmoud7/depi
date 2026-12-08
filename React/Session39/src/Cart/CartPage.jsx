import { useEffect } from "react";
import Footer from "../Home/Footer";
import AllTemp from "../temp/AllTemp";
import CartDetails from "./CartDetails";

export default function CartPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <AllTemp />
      <CartDetails />
      <Footer />
    </div>
  );
}
