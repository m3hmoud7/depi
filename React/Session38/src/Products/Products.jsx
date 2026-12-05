import Product from "./Product";
// import { dataContext } from "../Store/AllData";
import AllTemp from "./../temp/AllTemp";
import Footer from "./../Home/Footer";
import ProductHead from "./ProductHead";
export default function Products() {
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
