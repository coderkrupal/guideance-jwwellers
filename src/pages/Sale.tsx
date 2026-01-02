import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Flame, Clock, Percent, Gift, Sparkles } from 'lucide-react';
import { products, categories } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';

// Sale ends in 3 days from now
const SALE_END_DATE = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

const CountdownTimer = ({ targetDate }: { targetDate: Date }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = targetDate.getTime() - Date.now();
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-3 md:gap-4">
      {timeUnits.map((unit, index) => (
        <div key={unit.label} className="text-center">
          <div className="bg-background/20 backdrop-blur-sm rounded-lg px-3 py-2 md:px-4 md:py-3 min-w-[60px] md:min-w-[80px]">
            <span className="font-display text-2xl md:text-4xl text-white">
              {unit.value.toString().padStart(2, '0')}
            </span>
          </div>
          <span className="text-xs md:text-sm text-white/80 mt-1 block">{unit.label}</span>
        </div>
      ))}
    </div>
  );
};

const Sale = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Get sale products
  const saleProducts = useMemo(() => {
    return products.filter((product) => product.isSale);
  }, []);

  // Filter by category
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return saleProducts;
    return saleProducts.filter((product) => product.category === selectedCategory);
  }, [saleProducts, selectedCategory]);

  // Get categories that have sale products
  const saleCategories = useMemo(() => {
    const categoryIds = [...new Set(saleProducts.map((p) => p.category))];
    return categories.filter((c) => categoryIds.includes(c.id));
  }, [saleProducts]);

  // Calculate total savings
  const totalSavings = useMemo(() => {
    return saleProducts.reduce((sum, product) => {
      if (product.originalPrice) {
        return sum + (product.originalPrice - product.price);
      }
      return sum;
    }, 0);
  }, [saleProducts]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <>
      <Helmet>
        <title>Sale & Offers | Up to 30% Off | Lumière Jewels</title>
        <meta name="description" content="Shop our exclusive sale collection. Get up to 30% off on premium 1-gram gold jewelry. Limited time offers on necklaces, earrings, bangles, and more." />
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-background pt-24">
        {/* Hero Banner with Countdown */}
        <section className="relative overflow-hidden bg-gradient-to-r from-rose-600 via-primary to-amber-500 py-16 lg:py-24">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>
          
          {/* Animated sparkles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Flame className="w-6 h-6 text-yellow-300" />
                <span className="text-yellow-300 font-elegant tracking-[0.3em] uppercase text-sm">
                  Limited Time Only
                </span>
                <Flame className="w-6 h-6 text-yellow-300" />
              </div>
              
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-4">
                Festival Sale
              </h1>
              
              <p className="text-white/90 text-xl md:text-2xl mb-8 font-elegant">
                Up to <span className="text-yellow-300 font-bold">30% OFF</span> on Selected Items
              </p>

              <div className="flex justify-center mb-8">
                <CountdownTimer targetDate={SALE_END_DATE} />
              </div>

              <p className="text-white/80 text-sm">
                Sale ends when the timer hits zero. Do not miss out!
              </p>
            </motion.div>
          </div>
        </section>

        {/* Promo Cards */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Percent,
                  title: 'Up to 30% Off',
                  description: 'On selected jewelry pieces',
                  color: 'from-rose-500 to-pink-500',
                },
                {
                  icon: Gift,
                  title: 'Free Gift Wrapping',
                  description: 'On all sale orders',
                  color: 'from-primary to-amber-500',
                },
                {
                  icon: Sparkles,
                  title: 'Extra 5% Off',
                  description: 'On orders above ₹5,000',
                  color: 'from-violet-500 to-purple-500',
                },
              ].map((promo, index) => (
                <motion.div
                  key={promo.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-gradient-to-r ${promo.color} rounded-xl p-6 text-white`}
                >
                  <promo.icon className="w-10 h-10 mb-4" />
                  <h3 className="font-display text-xl mb-2">{promo.title}</h3>
                  <p className="text-white/90">{promo.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
              <div className="text-center">
                <p className="font-display text-3xl md:text-4xl text-primary">{saleProducts.length}</p>
                <p className="text-muted-foreground text-sm">Products on Sale</p>
              </div>
              <div className="text-center">
                <p className="font-display text-3xl md:text-4xl text-primary">30%</p>
                <p className="text-muted-foreground text-sm">Max Discount</p>
              </div>
              <div className="text-center">
                <p className="font-display text-3xl md:text-4xl text-primary">{formatPrice(totalSavings)}</p>
                <p className="text-muted-foreground text-sm">Total Savings Available</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sale Products */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                Shop Sale Items
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Grab these stunning pieces at unbeatable prices before they are gone.
              </p>
            </motion.div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('all')}
              >
                All ({saleProducts.length})
              </Button>
              {saleCategories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name} ({saleProducts.filter((p) => p.category === category.id).length})
                </Button>
              ))}
            </div>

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
              <div className="text-center py-12">
                <p className="text-muted-foreground">No sale products in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="py-16 bg-gradient-to-r from-foreground to-foreground/90">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="font-display text-3xl md:text-4xl text-background mb-4">
                Do Not Miss Out!
              </h2>
              <p className="text-background/80 mb-8 max-w-xl mx-auto">
                These deals will not last forever. Shop now and save big on your favorite jewelry pieces.
              </p>
              <Button size="lg" variant="outline" className="bg-background text-foreground hover:bg-background/90" asChild>
                <a href="/shop?sale=true">View All Sale Items</a>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Sale;
