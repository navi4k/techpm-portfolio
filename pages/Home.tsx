
import React from 'react';
import Hero from '../components/Hero.tsx';
import CardsSection from '../components/CardsSection.tsx';
import Timeline from '../components/Timeline.tsx';
import Testimonials from '../components/Testimonials.tsx';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <CardsSection />
      <Timeline />
      <Testimonials />
    </>
  );
};

export default Home;
