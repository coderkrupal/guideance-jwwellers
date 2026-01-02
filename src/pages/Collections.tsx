import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

import weddingCollection from '@/assets/wedding-collection.jpg';
import everydayCollection from '@/assets/everyday-collection.jpg';
import forHer from '@/assets/for-her.jpg';
import forHim from '@/assets/for-him.jpg';

const collections = [
  {
    id: 'wedding',
    name: 'Wedding Collection',
    subtitle: 'Begin Forever',
    description: 'Celebrate your special day with our exquisite bridal jewelry collection. Each piece is crafted to complement your beauty and create lasting memories.',
    image: weddingCollection,
    link: '/collections/wedding',
    featured: true,
  },
  {
    id: 'everyday',
    name: 'Everyday Elegance',
    subtitle: 'Timeless Simplicity',
    description: 'Discover minimalist pieces designed for daily sophistication. Subtle elegance that transitions seamlessly from day to night.',
    image: everydayCollection,
    link: '/collections/everyday',
    featured: true,
  },
  {
    id: 'for-her',
    name: 'For Her',
    subtitle: 'Elegant & Graceful',
    description: 'Curated pieces that celebrate femininity with delicate designs and timeless appeal.',
    image: forHer,
    link: '/shop?gender=her',
    featured: false,
  },
  {
    id: 'for-him',
    name: 'For Him',
    subtitle: 'Bold & Refined',
    description: 'Sophisticated jewelry for the modern gentleman. Bold statements, subtle elegance.',
    image: forHim,
    link: '/shop?gender=him',
    featured: false,
  },
];

const Collections = () => {
  const featuredCollections = collections.filter((c) => c.featured);
  const otherCollections = collections.filter((c) => !c.featured);

  return (
    <>
      <Helmet>
        <title>Jewelry Collections | Lumière - Wedding, Everyday & Special Occasions</title>
        <meta 
          name="description" 
          content="Explore our curated jewelry collections. From bridal elegance to everyday sophistication, find the perfect piece for every moment." 
        />
      </Helmet>

      <main className="min-h-screen">
        <AnnouncementBar />
        <Navbar />

        {/* Hero Section */}
        <section className="pt-32 pb-16 lg:pb-24 bg-secondary">
          <div className="luxury-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm mb-4">
                Curated for You
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
                Our Collections
              </h1>
              <div className="w-16 h-0.5 bg-gold-gradient mx-auto mb-6" />
              <p className="font-elegant text-lg text-muted-foreground leading-relaxed">
                Each collection tells a unique story of craftsmanship and elegance. 
                Discover pieces that resonate with your personal style and celebrate life's precious moments.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Featured Collections */}
        <section className="py-16 lg:py-24">
          <div className="luxury-container">
            <div className="space-y-24">
              {featuredCollections.map((collection, index) => (
                <motion.div
                  key={collection.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={`grid lg:grid-cols-2 gap-10 lg:gap-20 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Image */}
                  <div className={`relative overflow-hidden group ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={collection.image}
                        alt={collection.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Decorative Frame */}
                    <div className="absolute inset-4 border border-gold/30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Content */}
                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm mb-4">
                      {collection.subtitle}
                    </p>
                    <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
                      {collection.name}
                    </h2>
                    <p className="font-elegant text-lg text-muted-foreground leading-relaxed mb-8">
                      {collection.description}
                    </p>
                    <Link
                      to={collection.link}
                      className="inline-flex items-center gap-3 luxury-button-primary group"
                    >
                      Explore Collection
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Other Collections Grid */}
        <section className="py-16 lg:py-24 bg-secondary">
          <div className="luxury-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm mb-3">
                Shop by Style
              </p>
              <h2 className="font-serif text-3xl md:text-4xl">
                More Collections
              </h2>
              <div className="w-16 h-0.5 bg-gold-gradient mx-auto mt-4" />
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {otherCollections.map((collection, index) => (
                <motion.div
                  key={collection.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link to={collection.link} className="group block relative overflow-hidden">
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={collection.image}
                        alt={collection.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="absolute inset-0 bg-dark-gradient opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                      <p className="font-elegant text-gold-light tracking-[0.3em] uppercase text-sm mb-3">
                        {collection.subtitle}
                      </p>
                      <h3 className="font-serif text-3xl md:text-4xl text-background mb-4">
                        {collection.name}
                      </h3>
                      <p className="font-elegant text-background/80 mb-6 max-w-sm">
                        {collection.description}
                      </p>
                      <span className="inline-flex items-center gap-2 luxury-button border border-background/30 text-background group-hover:bg-background/10 transition-colors duration-300">
                        Shop Now
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold rounded-full blur-3xl" />
          </div>
          
          <div className="luxury-container relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto"
            >
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-background mb-6">
                Can't Find What You're Looking For?
              </h2>
              <p className="font-elegant text-xl text-background/70 mb-8">
                Browse our complete collection or contact us for personalized recommendations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/shop"
                  className="luxury-button bg-gold text-foreground hover:bg-gold-light transition-colors"
                >
                  View All Products
                </Link>
                <Link
                  to="/contact"
                  className="luxury-button border border-background/30 text-background hover:bg-background/10 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default Collections;
