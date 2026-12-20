import Footer from "../components/layout/footer/main";
import Navbar from "../components/layout/navbar/main";
import '../App.css';
import Hero from "../components/homepage/hero";
import Featured from "../components/homepage/featured";
import Faq from "../components/homepage/faq";
import Contact from "../components/homepage/contact";

export default function App(){
    return (
        <>
        <div className="flex flex-col justify-center">
  <Navbar/>
            <Hero/>
            <Featured/>
            <Faq/>
            <Contact/>
            <Footer/>  
        </div>
          
        
        </>
    )
}