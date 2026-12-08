import BestDeal from "../Home/BestDeal";
import Footer from "../Home/Footer";
import AllTemp from "../temp/AllTemp";
import PropertyDetails from "./PropertyDetails";
import PropertyHead from "./PropertyHead";

export default function PropertyPage() {
  return (
    <div>
      <AllTemp />
      <PropertyHead />
      <PropertyDetails />
      <BestDeal />
      <Footer />
    </div>
  );
}
