import { motion } from 'framer-motion';
import { Instagram, Play } from 'lucide-react';

import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import product4 from '@/assets/product-4.jpg';
import product5 from '@/assets/product-5.jpg';
import product6 from '@/assets/product-6.jpg';

const instagramPosts = [
  { id: 1, image: product1, type: 'image' },
  { id: 2, image: product2, type: 'image' },
  { id: 3, image: product3, type: 'reel' },
  { id: 4, image: product4, type: 'image' },
  { id: 5, image: product5, type: 'image' },
  { id: 6, image: product6, type: 'image' },
];

const InstagramSection = () => {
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
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-6 h-6 text-primary" />
            <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm">
              @lumiere_jewelry
            </p>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
            Follow Us on Instagram
          </h2>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto mb-6" />
          <p className="font-elegant text-muted-foreground max-w-xl mx-auto text-lg">
            Join our community and get inspired by our latest designs and customer stories
          </p>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-square overflow-hidden"
            >
              <img
                src={post.image}
                alt="Instagram post"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-center justify-center">
                {post.type === 'reel' ? (
                  <Play className="w-8 h-8 text-background opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                ) : (
                  <Instagram className="w-8 h-8 text-background opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
