import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';

const NewArrivalsSection = () => {
  const newProducts = products.filter((p) => p.isNew).slice(0, 4);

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
            Just Arrived
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
            New Arrivals
          </h2>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto mb-6" />
          <p className="font-elegant text-muted-foreground max-w-xl mx-auto text-lg">
            Discover our latest additions, crafted with precision and designed to make you shine
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link to="/new-arrivals" className="luxury-button-outline">
            View All New Arrivals
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default NewArrivalsSection;
