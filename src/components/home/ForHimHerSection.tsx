import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import forHim from '@/assets/for-him.jpg';
import forHer from '@/assets/for-her.jpg';

const ForHimHerSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-secondary">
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
            Curated Selection
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
            Shop by Style
          </h2>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto" />
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
          {/* For Him */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden"
          >
            <Link to="/shop?gender=him" className="block">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={forHim}
                  alt="For Him Collection"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-dark-gradient opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <p className="font-elegant text-gold-light tracking-[0.3em] uppercase text-sm mb-3">
                  Bold & Refined
                </p>
                <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl text-background mb-6">
                  For Him
                </h3>
                <span className="inline-flex items-center gap-2 luxury-button border border-background/30 text-background group-hover:bg-background/10 transition-colors duration-300">
                  Explore
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          </motion.div>

          {/* For Her */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden"
          >
            <Link to="/shop?gender=her" className="block">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={forHer}
                  alt="For Her Collection"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-dark-gradient opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <p className="font-elegant text-gold-light tracking-[0.3em] uppercase text-sm mb-3">
                  Elegant & Graceful
                </p>
                <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl text-background mb-6">
                  For Her
                </h3>
                <span className="inline-flex items-center gap-2 luxury-button border border-background/30 text-background group-hover:bg-background/10 transition-colors duration-300">
                  Explore
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ForHimHerSection;
