import Product from "./Product";
// import { dataContext } from "../Store/AllData";
import AllTemp from "./../temp/AllTemp";
import Footer from "./../Home/Footer";
import ProductHead from "./ProductHead";
import { useEffect } from "react";

export default function Products() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  // const items = useContext(dataContext);

  return (
    <div>
      <AllTemp />
      <ProductHead />
      <Product />
      <Footer />
    </div>
  );
}
