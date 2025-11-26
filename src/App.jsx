import './App.css'
import gsap from 'gsap'
import {ScrollTrigger,SplitText} from 'gsap/all'
import NavBar from "./components/NavBar.jsx";
import Hero from "./components/Hero.jsx";
import Cocktails from "./components/Cocktails.jsx";
import About from "./components/About.jsx";
import Menu from "@/components/Menu.jsx";
import Contact from "@/components/Contact.jsx";
import Art from "@/components/Art.jsx";

gsap.registerPlugin(ScrollTrigger,SplitText)

function App() {

  return (
    <>
        <NavBar/>
        <Hero/>
        <Cocktails/>
        <About/>
        <Art/>
        <Menu/>
        <Contact/>
    </>
  )
}

export default App
