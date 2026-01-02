import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { products, categories } from '@/data/products';
import { Input } from '@/components/ui/input';

const SearchAutocomplete = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    if (query.trim().length < 2) return { products: [], categories: [] };

    const searchTerm = query.toLowerCase().trim();

    return {
      products: products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm)
        )
        .slice(0, 5),
      categories: categories.filter((c) =>
        c.name.toLowerCase().includes(searchTerm)
      ),
    };
  }, [query]);

  const totalResults = results.products.length + results.categories.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <div ref={containerRef}>
      {/* Search Icon */}
      <button
        onClick={() => {
          setIsOpen(true);
          setTimeout(() => inputRef.current?.focus(), 100);
        }}
        className="p-2 hover:text-primary transition-colors"
        aria-label="Search"
      >
        <Search className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Search Panel */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="
  fixed z-50
  top-16
  left-4 right-2
  md:left-1/2 md:-translate-x-1/2
  w-auto md:w-full
  max-w-xl
"

            >
              <div className="bg-card border border-border rounded-xl shadow-xl overflow-hidden">
                {/* Input */}
                <div className="flex items-center gap-3 p-4 border-b">
                  <Search className="w-5 h-5 text-muted-foreground" />
                  <Input
                    ref={inputRef}
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setSelectedIndex(-1);
                    }}
                    placeholder="Search products, categories..."
                    className="border-0 p-0 h-auto focus-visible:ring-0 bg-transparent text-base"
                  />
                  <button onClick={() => setIsOpen(false)}>
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Results */}
                {query.length >= 2 && (
                  <div className="max-h-72 overflow-y-auto">
                    {results.categories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/shop?category=${cat.id}`}
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-2 hover:bg-muted"
                      >
                        {cat.name}
                      </Link>
                    ))}

                    {results.products.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 hover:bg-muted"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 rounded object-cover"
                        />
                        <div className="flex-1">
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Popular */}
                {query.length < 2 && (
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground mb-2">
                      Popular Searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Necklaces', 'Earrings', 'Wedding'].map((term) => (
                        <button
                          key={term}
                          onClick={() => setQuery(term)}
                          className="px-3 py-1.5 rounded-full bg-muted text-sm"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchAutocomplete;
