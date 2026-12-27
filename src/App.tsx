/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {CtaBanner} from './components/CtaBanner';
import {FeaturedInfoSection} from './components/FeaturedInfoSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSlider} from './components/HeroSlider';
import {MedicalCareSection} from './components/MedicalCareSection';
import {PatientFeedbackSection} from './components/PatientFeedbackSection';
import {WhyChooseSection} from './components/WhyChooseSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#161C29] animate-page-enter overflow-x-clip">
      <Header />
      <main>
        <HeroSlider />
        <AboutSection />
        <MedicalCareSection />
        <FeaturedInfoSection />
        <WhyChooseSection />
        <PatientFeedbackSection />
        <ContactSection />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
