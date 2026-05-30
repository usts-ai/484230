import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import ThemesSection from '../components/ThemesSection';
import HowItWorksSection from '../components/HowItWorksSection';
import GallerySection from '../components/GallerySection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white antialiased">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ThemesSection />
        <HowItWorksSection />
        <GallerySection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
