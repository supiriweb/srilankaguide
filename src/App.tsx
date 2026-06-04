import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Highlights from './components/Highlights';
import Itinerary from './components/Itinerary';
import WhyChooseUs from './components/WhyChooseUs';
import Included from './components/Included';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-ocean-500 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Highlights />
        <Itinerary />
        <WhyChooseUs />
        <Included />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
