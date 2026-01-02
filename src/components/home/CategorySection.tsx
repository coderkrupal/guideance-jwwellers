import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import categoryNecklaces from '@/assets/category-necklaces.jpg';
import categoryEarrings from '@/assets/category-earrings.jpg';
import categoryBangles from '@/assets/category-bangles.jpg';
import categoryRings from '@/assets/category-rings.jpg';
import categoryPendants from '@/assets/category-pendants.jpg';
import categorySets from '@/assets/category-sets.jpg';

const categories = [
  { id: 'necklaces', name: 'Necklaces', image: categoryNecklaces },
  { id: 'earrings', name: 'Earrings', image: categoryEarrings },
  { id: 'bangles', name: 'Bangles', image: categoryBangles },
  { id: 'rings', name: 'Rings', image: categoryRings },
  { id: 'pendants', name: 'Pendants', image: categoryPendants },
  { id: 'sets', name: 'Jewelry Sets', image: categorySets },
];

const CategorySection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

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
            Browse
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
            Shop by Category
          </h2>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto" />
        </motion.div>

        {/* Categories Slider */}
        <div className="relative">
          <button
            onClick={() => scroll('left')}
            className="absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 z-10 p-3 bg-background shadow-soft hover:shadow-gold transition-shadow duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0"
              >
                <Link
                  to={`/shop?category=${category.id}`}
                  className="group block"
                >
                  <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-2 border-border group-hover:border-primary transition-all duration-500 group-hover:shadow-gold">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/10 transition-colors duration-500" />
                  </div>
                  <p className="text-center mt-4 font-elegant text-lg tracking-wider group-hover:text-primary transition-colors duration-300">
                    {category.name}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => scroll('right')}
            className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 z-10 p-3 bg-background shadow-soft hover:shadow-gold transition-shadow duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
