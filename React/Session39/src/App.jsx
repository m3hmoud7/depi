import Banner from "./Home/Banner";
import AllTemp from "./temp/AllTemp";
import Featured from "./Home/Featured";
import VideoSection from "./Home/VideoSection";
import VideoContent from "./Home/VideoContent";
import FunFacts from "./Home/FunFacts";
import BestDeal from "./Home/BestDeal";
import Properties from "./Home/Properties";
import ContactSection from "./Home/ContactSection";
import ContactContent from "./Home/ContactContent";
import Footer from "./Home/Footer";

export default function App() {
  return (
    <div>
      <AllTemp />
      <Banner />
      <Featured />
      <VideoSection />
      <VideoContent />
      <FunFacts />
      <BestDeal />
      <Properties />
      <ContactSection />
      <ContactContent />
      <Footer />
    </div>
  );
}
