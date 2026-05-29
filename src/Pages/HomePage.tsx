import HeroSection from "../Herosection/HeroSection";
import Aboutsection from "../Aboutsection/Aboutsection";
import AppFeaturesSection from "../Appfeatures/AppFeatures";
import MainAppInterface from "../Appinterface/MainAppInterface";
import HowToUseApp from "../Howtousetheapp/HowToUseApp";
import OurRelativeTeam from "../OurRelativeTeam/OurRelativeTeam";
import HappyCustomer from "../HappyCustomer/HappyCustomer";
import OurRecentBlog from "../OurRecentBlog/OurRecentBlog";
import Footer from "../Footer/Footer";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Aboutsection />
      <AppFeaturesSection />
      <MainAppInterface />
      <HowToUseApp />
      <OurRelativeTeam />
      <HappyCustomer />
      <OurRecentBlog />
      <Footer />
    </>
  );
}