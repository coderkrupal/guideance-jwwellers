import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Sparkles, Filter, X } from 'lucide-react';
import { products, categories } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';

const NewArrivals = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Filter only new products
  const newProducts = useMemo(() => {
    return products.filter((product) => product.isNew);
  }, []);

  // Apply filters
  const filteredProducts = useMemo(() => {
    return newProducts.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesGender = selectedGender === 'all' || product.forGender === selectedGender || product.forGender === 'unisex';
      return matchesCategory && matchesGender;
    });
  }, [newProducts, selectedCategory, selectedGender]);

  // Featured product (first new product)
  const featuredProduct = newProducts[0];

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedGender('all');
  };

  const hasActiveFilters = selectedCategory !== 'all' || selectedGender !== 'all';

  return (
    <>
      <Helmet>
        <title>New Arrivals | Lumière Jewels</title>
        <meta name="description" content="Discover our latest jewelry arrivals. Fresh designs in 1-gram gold jewelry, including necklaces, earrings, bangles, and more." />
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-background pt-24">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-16 lg:py-24">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-10 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="flex items-center justify-center gap-3 mb-6">
                <Sparkles className="w-8 h-8 text-primary" />
                <span className="text-primary font-elegant tracking-[0.3em] uppercase text-sm">Fresh Designs</span>
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground mb-6">
                New Arrivals
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
                Be the first to explore our latest collection. Each piece is thoughtfully crafted 
                to bring elegance and sophistication to your jewelry collection.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Featured Highlight */}
        {featuredProduct && (
          <section className="py-12 lg:py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
              >
                <div className="relative aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden">
                  <img
                    src={featuredProduct.image}
                    alt={featuredProduct.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Featured
                  </div>
                </div>
                
                <div className="lg:pl-8">
                  <span className="text-primary font-elegant tracking-[0.2em] uppercase text-sm mb-3 block">
                    Spotlight
                  </span>
                  <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
                    {featuredProduct.name}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                    {featuredProduct.description || 'A stunning new addition to our collection, crafted with exceptional attention to detail.'}
                  </p>
                  <div className="flex items-center gap-4 mb-8">
                    <span className="font-display text-3xl text-foreground">
                      ₹{featuredProduct.price.toLocaleString('en-IN')}
                    </span>
                    {featuredProduct.originalPrice && (
                      <span className="text-xl text-muted-foreground line-through">
                        ₹{featuredProduct.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <Button size="lg" asChild>
                    <a href={`/product/${featuredProduct.id}`}>View Details</a>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Filters & Products */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4">
            {/* Filter Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl text-foreground">
                  All New Arrivals
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                </p>
              </div>
              
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2 sm:hidden"
              >
                <Filter className="w-4 h-4" />
                Filters
              </Button>
            </div>

            {/* Filter Bar */}
            <motion.div
              initial={false}
              animate={{ height: showFilters || window.innerWidth >= 640 ? 'auto' : 0 }}
              className="overflow-hidden sm:overflow-visible"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 border-b border-border mb-8">
                {/* Category Filter */}
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedCategory === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory('all')}
                  >
                    All Categories
                  </Button>
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      {category.name}
                    </Button>
                  ))}
                </div>

                <div className="hidden sm:block w-px h-8 bg-border" />

                {/* Gender Filter */}
                <div className="flex gap-2">
                  <Button
                    variant={selectedGender === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedGender('all')}
                  >
                    All
                  </Button>
                  <Button
                    variant={selectedGender === 'her' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedGender('her')}
                  >
                    For Her
                  </Button>
                  <Button
                    variant={selectedGender === 'him' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedGender('him')}
                  >
                    For Him
                  </Button>
                </div>

                {/* Clear Filters */}
                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="gap-1 text-muted-foreground ml-auto"
                  >
                    <X className="w-4 h-4" />
                    Clear
                  </Button>
                )}
              </div>
            </motion.div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-muted-foreground text-lg mb-4">
                  No products found with the selected filters.
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </motion.div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto"
            >
              <Sparkles className="w-10 h-10 text-primary mx-auto mb-4" />
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                Never Miss a New Arrival
              </h2>
              <p className="text-muted-foreground mb-8">
                Subscribe to get notified when we release new designs and exclusive pieces.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <Button size="lg">Subscribe</Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default NewArrivals;
