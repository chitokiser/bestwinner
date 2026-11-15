import React from 'react';
import Hero from '../components/Hero';
import AboutGroup from '../components/AboutGroup';
import BusinessCardsSection from '../components/BusinessCardsSection';
import BestMarioBanner from '../components/BestMarioBanner';
import ElevatorCalculator from '../components/BusinessUnits/ElevatorCalculator';
import ContactUs from '../components/ContactUs';
import BestClubHub from '../components/BestClubHub';

export default function HomePage({ t, onOpenCalculator }) {
  return (
    <div>
      {/* Hero Banner (Simplified Copy) */}
      <Hero 
        t={t} 
        onOpenCalculator={onOpenCalculator}
      />

      {/* BestClub 바로가기 · 공지 · 리워드 · 이벤트 (공용 위젯) */}
      <BestClubHub t={t} />

      {/* About Group Section */}
      <AboutGroup t={t} />

      {/* 5 Business Unit Cards Section */}
      <BusinessCardsSection t={t} />

      {/* BestMario 홍보 배너 */}
      <BestMarioBanner t={t} />

      {/* Interactive Elevator Calculator */}
      <ElevatorCalculator 
        t={t} 
        isModalOpen={false}
        setIsModalOpen={onOpenCalculator}
      />

      {/* Contact & Showroom */}
      <ContactUs t={t} />
    </div>
  );
}
