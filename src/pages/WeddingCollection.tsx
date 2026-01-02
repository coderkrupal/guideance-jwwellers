import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Heart, Sparkles } from 'lucide-react';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';

import weddingCollection from '@/assets/wedding-collection.jpg';
import hero2 from '@/assets/hero-2.jpg';

const WeddingCollection = () => {
  // Filter products suitable for wedding (for her, jewelry sets, necklaces)
  const weddingProducts = products.filter(
    (p) => p.forGender === 'her' || p.category === 'sets' || p.category === 'necklaces'
  );

  return (
    <>
      <Helmet>
        <title>Wedding Collection | Lumière - Bridal Jewelry & Wedding Sets</title>
        <meta 
          name="description" 
          content="Discover our exquisite bridal jewelry collection. From stunning necklaces to elegant earrings, find the perfect pieces for your special day." 
        />
      </Helmet>

      <main className="min-h-screen">
        <AnnouncementBar />
        <Navbar />

        {/* Hero Section */}
        <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${hero2})` }}
          />
          <div className="absolute inset-0 bg-dark-gradient" />
          
          <div className="relative z-10 h-full flex items-center">
            <div className="luxury-container">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-2xl"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Heart className="w-5 h-5 text-gold" />
                  <p className="font-elegant text-gold-light tracking-[0.3em] uppercase text-sm">
                    Bridal Collection
                  </p>
                </div>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl text-background mb-6">
                  Wedding Collection
                </h1>
                <p className="font-elegant text-xl text-background/80 mb-8 max-w-lg">
                  Celebrate your love story with our exquisite bridal jewelry. 
                  Each piece is crafted to make your special day unforgettable.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#products" className="luxury-button bg-gold text-foreground hover:bg-gold-light transition-colors">
                    Explore Collection
                  </a>
                  <Link
                    to="/contact"
                    className="luxury-button border border-background/30 text-background hover:bg-background/10 transition-colors"
                  >
                    Book Appointment
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Collection Story */}
        <section className="py-16 lg:py-24">
          <div className="luxury-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={weddingCollection}
                    alt="Wedding Collection"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm mb-4">
                  The Story
                </p>
                <h2 className="font-serif text-3xl md:text-4xl mb-6">
                  Crafted for Your Forever
                </h2>
                <div className="space-y-4 font-elegant text-lg text-muted-foreground leading-relaxed">
                  <p>
                    Every bride deserves to feel extraordinary on her special day. 
                    Our Wedding Collection brings together traditional craftsmanship 
                    and contemporary elegance.
                  </p>
                  <p>
                    Each piece is meticulously designed to complement bridal attire, 
                    from intricate necklaces that frame your face beautifully to 
                    delicate earrings that catch the light as you walk down the aisle.
                  </p>
                  <p>
                    Our 1-gram gold coating ensures you get the luxurious look 
                    without compromising on quality or budget.
                  </p>
                </div>
                
                <div className="grid grid-cols-3 gap-6 mt-10">
                  <div className="text-center">
                    <p className="font-serif text-3xl text-primary mb-2">100+</p>
                    <p className="font-elegant text-sm text-muted-foreground">Designs</p>
                  </div>
                  <div className="text-center">
                    <p className="font-serif text-3xl text-primary mb-2">5000+</p>
                    <p className="font-elegant text-sm text-muted-foreground">Happy Brides</p>
                  </div>
                  <div className="text-center">
                    <p className="font-serif text-3xl text-primary mb-2">4.9★</p>
                    <p className="font-elegant text-sm text-muted-foreground">Rating</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 bg-secondary">
          <div className="luxury-container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Sparkles, title: 'Premium Quality', desc: '1-gram gold coating' },
                { icon: Heart, title: 'Made with Love', desc: 'Handcrafted pieces' },
                { icon: Sparkles, title: 'Customization', desc: 'Personalized options' },
                { icon: Heart, title: 'Gift Ready', desc: 'Luxury packaging' },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-6"
                >
                  <feature.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-serif text-lg mb-1">{feature.title}</h3>
                  <p className="font-elegant text-sm text-muted-foreground">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="py-16 lg:py-24">
          <div className="luxury-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm mb-3">
                Shop the Collection
              </p>
              <h2 className="font-serif text-3xl md:text-4xl">
                Bridal Jewelry
              </h2>
              <div className="w-16 h-0.5 bg-gold-gradient mx-auto mt-4" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {weddingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/shop" className="luxury-button-outline">
                View All Products
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default WeddingCollection;
