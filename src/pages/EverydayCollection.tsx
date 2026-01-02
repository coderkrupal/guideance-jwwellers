import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Star, Gem } from 'lucide-react';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';

import everydayCollection from '@/assets/everyday-collection.jpg';
import hero3 from '@/assets/hero-3.jpg';

const EverydayCollection = () => {
  // Filter minimalist everyday products
  const everydayProducts = products.filter(
    (p) => p.category === 'pendants' || p.category === 'earrings' || p.category === 'rings'
  );

  return (
    <>
      <Helmet>
        <title>Everyday Elegance Collection | Lumière - Minimalist Gold Jewelry</title>
        <meta 
          name="description" 
          content="Discover our Everyday Elegance collection. Minimalist jewelry pieces designed for daily sophistication and timeless style." 
        />
      </Helmet>

      <main className="min-h-screen">
        <AnnouncementBar />
        <Navbar />

        {/* Hero Section */}
        <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${hero3})` }}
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
                  <Star className="w-5 h-5 text-gold" />
                  <p className="font-elegant text-gold-light tracking-[0.3em] uppercase text-sm">
                    Daily Essentials
                  </p>
                </div>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl text-background mb-6">
                  Everyday Elegance
                </h1>
                <p className="font-elegant text-xl text-background/80 mb-8 max-w-lg">
                  Minimalist pieces designed for daily sophistication. 
                  Subtle elegance that transitions seamlessly from day to night.
                </p>
                <a href="#products" className="luxury-button bg-gold text-foreground hover:bg-gold-light transition-colors">
                  Shop Collection
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-16 lg:py-24 bg-secondary">
          <div className="luxury-container">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Gem className="w-12 h-12 text-primary mx-auto mb-6" />
                <h2 className="font-serif text-3xl md:text-4xl mb-6">
                  Less is More
                </h2>
                <p className="font-elegant text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Our Everyday Elegance collection embodies the philosophy that true luxury 
                  lies in simplicity. Each piece is thoughtfully designed to complement 
                  your natural beauty without overwhelming it—perfect for the modern woman 
                  who appreciates understated sophistication.
                </p>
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
                className="order-2 lg:order-1"
              >
                <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm mb-4">
                  Timeless Design
                </p>
                <h2 className="font-serif text-3xl md:text-4xl mb-6">
                  From Desk to Dinner
                </h2>
                <div className="space-y-4 font-elegant text-lg text-muted-foreground leading-relaxed">
                  <p>
                    Designed for the woman on the go, these pieces effortlessly 
                    transition from a morning meeting to an evening out. 
                    The clean lines and delicate forms make them perfect for layering 
                    or wearing solo.
                  </p>
                  <p>
                    Each piece features our signature 1-gram gold coating, 
                    ensuring durability and a lasting shine that withstands daily wear.
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-3 mt-8">
                  {['Minimalist', 'Versatile', 'Comfortable', 'Durable'].map((tag) => (
                    <span 
                      key={tag}
                      className="px-4 py-2 bg-secondary font-elegant text-sm tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 lg:order-2"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={everydayCollection}
                    alt="Everyday Collection"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Style Tips */}
        <section className="py-16 lg:py-24 bg-foreground text-background">
          <div className="luxury-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="font-elegant text-gold-light tracking-[0.3em] uppercase text-sm mb-3">
                Style Guide
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-background">
                How to Wear
              </h2>
              <div className="w-16 h-0.5 bg-gold-gradient mx-auto mt-4" />
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Layer It',
                  description: 'Stack delicate chains of varying lengths for a curated look that\'s uniquely yours.',
                },
                {
                  title: 'Mix Metals',
                  description: 'Don\'t be afraid to combine gold with rose gold for a modern, eclectic style.',
                },
                {
                  title: 'Keep It Simple',
                  description: 'Let one statement piece shine, or wear multiple minimalist pieces for subtle elegance.',
                },
              ].map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-8 border border-charcoal-light/20"
                >
                  <span className="inline-block w-10 h-10 border border-gold text-gold font-serif text-lg mb-4 flex items-center justify-center">
                    {index + 1}
                  </span>
                  <h3 className="font-serif text-xl mb-3">{tip.title}</h3>
                  <p className="font-elegant text-background/70">{tip.description}</p>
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
                Everyday Pieces
              </h2>
              <div className="w-16 h-0.5 bg-gold-gradient mx-auto mt-4" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {everydayProducts.map((product) => (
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

export default EverydayCollection;
