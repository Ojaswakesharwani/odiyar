import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ArchitecturalCraft from './components/ArchitecturalCraft';
import LivingSpaces from './components/LivingSpaces';
import PhotoJournal from './components/PhotoJournal';
import BirdingAndKitchen from './components/BirdingAndKitchen';
import ReservationDesk from './components/ReservationDesk';
import Footer from './components/Footer';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState('The Cedar Balcony Rooms');

  const handleOpenBooking = (roomName) => {
    if (roomName) setSelectedRoom(roomName);
    setDrawerOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#F6F2EA] text-[#1E241E]">
      {/* Global subtle lime-plaster SVG noise overlay */}
      <div className="lime-plaster-noise" aria-hidden="true" />

      <Header onOpenBooking={() => handleOpenBooking()} />

      <main>
        <Hero onOpenBooking={() => handleOpenBooking()} />
        <ArchitecturalCraft />
        <LivingSpaces onReserveSpace={(roomName) => handleOpenBooking(roomName)} />
        <PhotoJournal />
        <BirdingAndKitchen onOpenBooking={() => handleOpenBooking()} />
        <ReservationDesk
          drawerOpen={drawerOpen}
          initialRoom={selectedRoom}
          onCloseDrawer={() => setDrawerOpen(false)}
        />
      </main>

      <Footer />
    </div>
  );
}
