
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatIsAdvancedSeo from './components/WhatIsAdvancedSeo';
import WhoIsItFor from './components/WhoIsItFor';
import ServicesIncluded from './components/ServicesIncluded';
import HowItWorks from './components/HowItWorks';
import WhyChooseUs from './components/WhyChooseUs';
import Faq from './components/Faq';
import Cta from './components/Cta';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="antialiased">
      <Header />
      <main>
        <Hero />
        <WhatIsAdvancedSeo />
        <WhoIsItFor />
        <ServicesIncluded />
        <HowItWorks />
        <WhyChooseUs />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
};

export default App;
