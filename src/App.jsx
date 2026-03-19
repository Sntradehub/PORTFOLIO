import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Ventures from './components/Ventures';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * Main App Component
 * 
 * This is the root component of the application.
 * It imports and renders all the individual sections (components)
 * in the correct order to build the full portfolio page.
 * 
 * Each section is separated into its own file in the /src/components folder
 * to make the project easier to manage and understand.
 */
export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold-500/30">
      {/* Navigation Bar */}
      <Navbar />
      
      {/* Main Content Area */}
      <main>
        {/* Hero Section: Introduction and CTA */}
        <Hero />
        
        {/* About Section: Biography and Roles */}
        <About />
        
        {/* Services Section: Core Expertise and Ecommerce Link */}
        <Services />
        
        {/* Gallery Section: Visual Showcase */}
        <Gallery />
        
        {/* Ventures Section: Key Business Units */}
        <Ventures />
        
        {/* Stats Section: Performance Metrics */}
        <Stats />
        
        {/* Testimonials Section: Client Feedback */}
        <Testimonials />
        
        {/* Contact Section: Form and Social Links */}
        <Contact />
      </main>
      
      {/* Footer Section: Logo and Links */}
      <Footer />
    </div>
  );
}
