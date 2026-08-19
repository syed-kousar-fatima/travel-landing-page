
import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Destinations from './components/sections/Destinations';
import Packages from './components/sections/Packages';
import WhyChooseUs from './components/sections/WhyChooseUs';
import About from './components/sections/About';
import Testimonials from './components/sections/Testimonial';
import Newsletter from './components/sections/Newsletter';
import Footer from './components/layout/Footer';
import FloatingActions from './components/common/FloatingActions';
import Auth from './components/sections/Auth';
import DestinationDetails from './components/sections/DestinationDetails';
import PackageDetails from './components/sections/PackageDetails';
import Contact from './components/sections/Contact';
import Wishlist from './components/sections/Wishlist'; 
import ImageCarousel from './components/sections/ImageCarousel';
function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedItem, setSelectedItem] = useState(null);

  const handleExploreDestination = (destination) => {
    setSelectedItem(destination);
    setCurrentPage('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handleViewPackage = (pkg) => {
    setSelectedItem(pkg);
    setCurrentPage('package-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handleNavigation = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden">
        <Navbar onNavigate={handleNavigation} />

        <main>
          {currentPage === 'home' && (
            <>
              <Hero />
              <ImageCarousel />
              <section id="destinations">
                <Destinations onExplore={handleExploreDestination} />
              </section>
              <WhyChooseUs />
              <section id="packages">
                <Packages onViewPackage={handleViewPackage} />
              </section>
              <section id="about">
                <About />
              </section>
              <Testimonials />
              <Newsletter />
            </>
          )}
          {currentPage === 'contact' && (
            <Contact onBack={() => handleNavigation('home')} />
          )}
          {currentPage === 'wishlist' && (
            <Wishlist 
              onBack={() => handleNavigation('home')} 
              onExplore={handleExploreDestination} 
            />
          )}
          {currentPage === 'auth' && (
            <Auth onBack={() => handleNavigation('home')} />
          )}
          {currentPage === 'details' && (
            <DestinationDetails 
              destination={selectedItem} 
              onBack={() => handleNavigation('home')} 
            />
          )}
          {currentPage === 'package-details' && (
            <PackageDetails 
              packageData={selectedItem} 
              onBack={() => handleNavigation('home')} 
            />
          )}
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </ThemeProvider>
  );
}

export default App;
