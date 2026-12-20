import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WelcomeDiscovery from './components/WelcomeDiscovery';
import ElevatorLevels from './components/ElevatorLevels';
import WhatsHappening from './components/WhatsHappening';
import VenueAccordion from './components/VenueAccordion';
import CutawayExplorer from './components/CutawayExplorer';
import AppDownloadHub from './components/AppDownloadHub';
import FooterCTA from './components/FooterCTA';

export default function App() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <WelcomeDiscovery />
        <ElevatorLevels onSelectFeature={setSelectedFeature} />
        <WhatsHappening onSelectFeature={setSelectedFeature} />
        <VenueAccordion onSelectFeature={setSelectedFeature} />
        <CutawayExplorer />
        <AppDownloadHub />
      </main>
      <FooterCTA
        selectedFeature={selectedFeature}
        onCloseFeature={() => setSelectedFeature(null)}
      />
    </div>
  );
}
