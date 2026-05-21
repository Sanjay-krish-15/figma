import HeroSection from "./Herosection/HeroSection"
import Aboutsection from "./Aboutsection/Aboutsection"
import AppFeaturesSection from "./Appfeatures/AppFeatures"
import MainAppInterface from "./Appinterface/MainAppInterface"
import HowToUseApp from "./Howtousetheapp/HowToUseApp"
import OurRelativeTeam from "./OurRelativeTeam/OurRelativeTeam";
import HappyCustomer from "./HappyCustomer/HappyCustomer";
import OurRecentBlog from "./OurRecentBlog/OurRecentBlog";
import Footer from "./Footer/Footer";

function App() {
  return (
    <>
      <div><HeroSection/></div>
      <div><Aboutsection/></div>
      <div><AppFeaturesSection/></div>
      <div><MainAppInterface/></div>
      <div><HowToUseApp/></div>
      <div><OurRelativeTeam/></div>
      <div><HappyCustomer/></div>
      <div><OurRecentBlog/></div>
      <div><Footer/></div>
    </>
  )
}

export default App