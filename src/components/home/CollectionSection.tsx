import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

import weddingCollection from '@/assets/wedding-collection.jpg';
import everydayCollection from '@/assets/everyday-collection.jpg';

const collections = [
  {
    id: 'wedding',
    name: 'Wedding Collection',
    subtitle: 'Begin Forever',
    description: 'Exquisite bridal jewelry for your special day',
    image: weddingCollection,
    link: '/collections/wedding',
  },
  {
    id: 'everyday',
    name: 'Everyday Elegance',
    subtitle: 'Timeless Simplicity',
    description: 'Minimalist pieces for daily sophistication',
    image: everydayCollection,
    link: '/collections/everyday',
  },
];

const CollectionSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % collections.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + collections.length) % collections.length);
  };

  return (
    <section className="py-20 lg:py-28">
      <div className="luxury-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm mb-3">
            Curated for You
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
            Our Collections
          </h2>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto" />
        </motion.div>

        {/* Collection Display */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={collections[currentIndex].image}
                alt={collections[currentIndex].name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
          </motion.div>

          {/* Content */}
          <motion.div
            key={`content-${currentIndex}`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center lg:text-left"
          >
            <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm mb-4">
              {collections[currentIndex].subtitle}
            </p>
            <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
              {collections[currentIndex].name}
            </h3>
            <p className="font-elegant text-lg text-muted-foreground mb-8 max-w-md mx-auto lg:mx-0">
              {collections[currentIndex].description}
            </p>
            <Link
              to={collections[currentIndex].link}
              className="inline-flex items-center gap-3 luxury-button-primary"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Navigation */}
            <div className="flex items-center justify-center lg:justify-start gap-4 mt-10">
              <button
                onClick={prevSlide}
                className="p-3 border border-border hover:border-primary hover:text-primary transition-colors duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-elegant text-sm text-muted-foreground">
                {currentIndex + 1} / {collections.length}
              </span>
              <button
                onClick={nextSlide}
                className="p-3 border border-border hover:border-primary hover:text-primary transition-colors duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;
