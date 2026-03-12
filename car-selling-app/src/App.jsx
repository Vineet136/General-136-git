import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import FeaturedCars from './components/FeaturedCars';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WorldClock from './components/WorldClock';
import './App.css';

function App() {
  const [showClock, setShowClock] = useState(false);
  const [filters, setFilters] = useState(null);

  return (
    <div className="app">
      <Navbar showClock={showClock} setShowClock={setShowClock} />
      <Hero />
      <SearchBar onSearch={setFilters} />
      <FeaturedCars filters={filters} />
      <WhyChooseUs />
      {showClock && <WorldClock />}
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
