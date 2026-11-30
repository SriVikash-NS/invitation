import React, { useState, useEffect } from 'react';
import { weddingConfig } from './config/weddingConfig';
import InvitationCover from './components/InvitationCover';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CoupleSection from './components/CoupleSection';
import CountdownSection from './components/CountdownSection';
import EventsSection from './components/EventsSection';
import VenueSection from './components/VenueSection';
import GallerySection from './components/GallerySection';
import RsvpSection from './components/RsvpSection';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';

export default function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);

  useEffect(() => {
    document.title = weddingConfig.meta.siteTitle;
  }, []);

  useEffect(() => {
    if (!isInvitationOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => document.body.classList.remove('no-scroll');
  }, [isInvitationOpen]);

  return (
    <div className="wedding-app">
      <InvitationCover
        isOpen={isInvitationOpen}
        onOpen={() => setIsInvitationOpen(true)}
      />

      {isInvitationOpen && <Navbar />}

      <main>
        <HeroSection isVisible={isInvitationOpen} />
        <CoupleSection />
        <CountdownSection />
        <EventsSection />
        <VenueSection />
        <GallerySection />
        <RsvpSection />
      </main>

      <Footer />
      <MusicPlayer autoPlay={isInvitationOpen} />
    </div>
  );
}
