import React from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ModalitiesSection } from '@/components/ModalitiesSection';
import { ScheduleSection } from '@/components/ScheduleSection';
import { PlansSection } from '@/components/PlansSection';
import { InstructorsSection } from '@/components/InstructorsSection';
import { FaqSection } from '@/components/FaqSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#18181B] text-[#FAFAFA]">
      <Navbar />
      <main>
        <HeroSection />
        <ModalitiesSection />
        <ScheduleSection />
        <PlansSection />
        <InstructorsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
