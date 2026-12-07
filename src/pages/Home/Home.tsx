

import { useRef ,useState} from "react";



import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import "./Home.css"
import Header from "./Heading/Heading";



import MenuLayer from "./MenuOptions/MenuLayer/MenuLayer";
import HomeIntro from "../../components/HomeIntro/HomeIntro";
import SS from "./Second_Section/SS";
import IntroSection from "./Second_Section/IntroSection/IntroSection";

import TextScrollReveal from "./Second_Section/TextScrollReveal/TextScrollReveal";

import RouteScrollMap from "./Second_Section/BookJourney/RouteScrollMap";


gsap.registerPlugin(useGSAP);

export default function Home() {
    const homeRef = useRef<HTMLDivElement>(null);

  const  [isOpen, setIsOpen]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(false);

function handleMenuToggle() {
    setIsOpen(!isOpen);
  };


  return (
    <main className="home-page bg-[#f6f9ed] relative overflow-hidden" ref={homeRef}>


      <Header layer_handler={handleMenuToggle} menuOpen={isOpen} />
      <MenuLayer variant="overlay"  isOnePage={isOpen}  setisOnePage={setIsOpen} />

      <HomeIntro />

      <IntroSection />
      <TextScrollReveal />
      <RouteScrollMap />



        {/* <SS></SS> */}
     



    </main>
  );
}
