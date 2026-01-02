import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  Heart, 
  ShoppingBag, 
  Minus, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Truck,
  Shield,
  RotateCcw,
  Share2,
  ZoomIn,
  X,
  Check
} from 'lucide-react';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { useCart } from '@/contexts/CartContext';
import { products } from '@/data/products';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, isInWishlist } = useCart();
  
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl mb-4">Product Not Found</h1>
          <Link to="/shop" className="luxury-button-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // Create multiple images for gallery (using same image for demo)
  const productImages = [product.image, product.image, product.image];

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <>
      <Helmet>
        <title>{product.name} | Lumière - Premium Gold Jewelry</title>
        <meta 
          name="description" 
          content={product.description || `Shop ${product.name} - Premium 1-gram gold coated jewelry from Lumière. Free shipping on orders above ₹1999.`} 
        />
      </Helmet>

      <main className="min-h-screen">
        <AnnouncementBar />
        <Navbar />

        {/* Breadcrumb */}
        <section className="pt-28 pb-4 bg-secondary">
          <div className="luxury-container">
            <nav className="flex items-center gap-2 text-sm font-elegant">
              <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <span className="text-muted-foreground">/</span>
              <Link to="/shop" className="text-muted-foreground hover:text-primary transition-colors">
                Shop
              </Link>
              <span className="text-muted-foreground">/</span>
              <Link 
                to={`/shop?category=${product.category}`} 
                className="text-muted-foreground hover:text-primary transition-colors capitalize"
              >
                {product.category}
              </Link>
              <span className="text-muted-foreground">/</span>
              <span className="text-foreground">{product.name}</span>
            </nav>
          </div>
        </section>

        {/* Product Section */}
        <section className="py-12 lg:py-16">
          <div className="luxury-container">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
              {/* Image Gallery */}
              <div className="space-y-4">
                {/* Main Image */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative aspect-square bg-secondary overflow-hidden cursor-zoom-in group"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setIsZoomed(true)}
                  onMouseLeave={() => setIsZoomed(false)}
                  onClick={() => setIsZoomed(true)}
                >
                  <img
                    src={productImages[selectedImageIndex]}
                    alt={product.name}
                    className={`w-full h-full object-cover transition-transform duration-300 ${
                      isZoomed ? 'scale-150' : ''
                    }`}
                    style={isZoomed ? {
                      transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`
                    } : {}}
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-elegant tracking-wider uppercase">
                        New
                      </span>
                    )}
                    {product.isSale && discount > 0 && (
                      <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-elegant tracking-wider uppercase">
                        {discount}% Off
                      </span>
                    )}
                  </div>

                  {/* Zoom Icon */}
                  <div className="absolute bottom-4 right-4 p-2 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-5 h-5" />
                  </div>

                  {/* Navigation Arrows */}
                  {productImages.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImageIndex((prev) => 
                            (prev - 1 + productImages.length) % productImages.length
                          );
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImageIndex((prev) => 
                            (prev + 1) % productImages.length
                          );
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </motion.div>

                {/* Thumbnail Gallery */}
                <div className="flex gap-3">
                  {productImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`w-20 h-20 overflow-hidden border-2 transition-colors ${
                        selectedImageIndex === index 
                          ? 'border-primary' 
                          : 'border-transparent hover:border-border'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="lg:sticky lg:top-32 lg:self-start">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  {/* Category */}
                  <p className="font-elegant text-primary tracking-[0.2em] uppercase text-sm">
                    {product.category}
                  </p>

                  {/* Title */}
                  <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl">
                    {product.name}
                  </h1>

                  {/* Price */}
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-3xl text-primary">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <>
                        <span className="font-elegant text-xl text-muted-foreground line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                        <span className="px-2 py-1 bg-accent/10 text-accent text-sm font-elegant">
                          Save {formatPrice(product.originalPrice - product.price)}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Description */}
                  <p className="font-elegant text-lg text-muted-foreground leading-relaxed">
                    {product.description || 'Exquisite 1-gram gold coated jewelry piece, crafted with precision and designed to make you shine. Perfect for special occasions or everyday elegance.'}
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-border" />

                  {/* Quantity Selector */}
                  <div className="space-y-3">
                    <label className="font-elegant text-sm tracking-wider uppercase">
                      Quantity
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="p-3 hover:bg-secondary transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-elegant text-lg">
                          {quantity}
                        </span>
                        <button
                          onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                          className="p-3 hover:bg-secondary transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-sm text-muted-foreground font-elegant">
                        In Stock
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={handleAddToCart}
                      className="flex-1 flex items-center justify-center gap-3 luxury-button-primary"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      Add to Cart
                    </button>
                    <button
                      onClick={handleBuyNow}
                      className="flex-1 luxury-button-outline"
                    >
                      Buy Now
                    </button>
                    <button
                      onClick={() => addToWishlist(product)}
                      className={`p-4 border transition-colors ${
                        isInWishlist(product.id)
                          ? 'border-accent bg-accent/10 text-accent'
                          : 'border-border hover:border-primary'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button className="p-4 border border-border hover:border-primary transition-colors">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                    <div className="flex items-center gap-3 p-4 bg-secondary">
                      <Truck className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-elegant text-sm font-medium">Free Shipping</p>
                        <p className="text-xs text-muted-foreground">On orders above ₹1999</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-secondary">
                      <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-elegant text-sm font-medium">Secure Payment</p>
                        <p className="text-xs text-muted-foreground">100% secure checkout</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-secondary">
                      <RotateCcw className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-elegant text-sm font-medium">Easy Returns</p>
                        <p className="text-xs text-muted-foreground">7-day return policy</p>
                      </div>
                    </div>
                  </div>

                  {/* Product Details Accordion */}
                  <div className="space-y-4 pt-4">
                    <ProductDetailAccordion title="Product Details">
                      <ul className="space-y-2 font-elegant text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-primary" />
                          Premium 1-gram gold coating
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-primary" />
                          Tarnish-resistant finish
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-primary" />
                          Hypoallergenic material
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-primary" />
                          Handcrafted with precision
                        </li>
                      </ul>
                    </ProductDetailAccordion>
                    
                    <ProductDetailAccordion title="Care Instructions">
                      <ul className="space-y-2 font-elegant text-muted-foreground">
                        <li>• Store in a cool, dry place</li>
                        <li>• Avoid contact with perfumes and lotions</li>
                        <li>• Clean with a soft, dry cloth</li>
                        <li>• Remove before swimming or showering</li>
                      </ul>
                    </ProductDetailAccordion>

                    <ProductDetailAccordion title="Shipping & Returns">
                      <div className="space-y-2 font-elegant text-muted-foreground">
                        <p>Free shipping on orders above ₹1999. Standard delivery takes 5-7 business days.</p>
                        <p>Easy returns within 7 days of delivery. Item must be unused and in original packaging.</p>
                      </div>
                    </ProductDetailAccordion>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-16 lg:py-20 bg-secondary">
            <div className="luxury-container">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm mb-3">
                  You May Also Like
                </p>
                <h2 className="font-serif text-3xl md:text-4xl">
                  Related Products
                </h2>
                <div className="w-16 h-0.5 bg-gold-gradient mx-auto mt-4" />
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </div>
          </section>
        )}

        <Footer />
      </main>

      {/* Fullscreen Zoom Modal */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/95 z-50 flex items-center justify-center p-4"
            onClick={() => setIsZoomed(false)}
          >
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute top-6 right-6 p-3 bg-secondary hover:bg-muted transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={productImages[selectedImageIndex]}
              alt={product.name}
              className="max-w-full max-h-[90vh] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Accordion Component
const ProductDetailAccordion = ({ 
  title, 
  children 
}: { 
  title: string; 
  children: React.ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 font-elegant tracking-wider text-left"
      >
        <span>{title}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronLeft className="w-4 h-4 -rotate-90" />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductDetail;
