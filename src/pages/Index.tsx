import { Helmet } from 'react-helmet-async';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/home/HeroSection';
import CategorySection from '@/components/home/CategorySection';
import NewArrivalsSection from '@/components/home/NewArrivalsSection';
import ForHimHerSection from '@/components/home/ForHimHerSection';
import FestivalSaleSection from '@/components/home/FestivalSaleSection';
import CollectionSection from '@/components/home/CollectionSection';
import InstagramSection from '@/components/home/InstagramSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import Footer from '@/components/layout/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Lumière | Premium 1-Gram Gold Jewelry - Luxury Necklaces, Earrings & Bangles</title>
        <meta 
          name="description" 
          content="Discover exquisite 1-gram gold coated jewelry at Lumière. Shop luxury necklaces, earrings, bangles, and bridal sets with free shipping. Premium quality, timeless elegance." 
        />
        <meta name="keywords" content="1 gram gold jewelry, gold necklaces, gold earrings, bridal jewelry, gold bangles, luxury jewelry India" />
        <link rel="canonical" href="https://lumiere.com" />
      </Helmet>

      <main>
        <AnnouncementBar />
        <Navbar />
        <HeroSection />
        <CategorySection />
        <NewArrivalsSection />
        <ForHimHerSection />
        <FestivalSaleSection />
        <CollectionSection />
        <InstagramSection />
        <TestimonialsSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
