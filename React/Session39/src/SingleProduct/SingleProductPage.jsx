import AllTemp from "../temp/AllTemp";
import Footer from "./../Home/Footer";
import SingleProductDetails from "./SingleProductDetails";
import { useEffect } from "react";

export default function SingleProductPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <AllTemp />
      <SingleProductDetails />
      <Footer />
    </div>
  );
}
