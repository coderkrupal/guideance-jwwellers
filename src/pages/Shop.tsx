import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { SlidersHorizontal, X, ChevronDown, Grid3X3, LayoutGrid } from 'lucide-react';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { products, categories } from '@/data/products';
import { Slider } from '@/components/ui/slider';

const PRODUCTS_PER_PAGE = 8;

// Calculate min and max prices from products
const allPrices = products.map((p) => p.price);
const MIN_PRICE = Math.min(...allPrices);
const MAX_PRICE = Math.max(...allPrices);

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
];

const genderOptions = [
  { value: 'all', label: 'All' },
  { value: 'her', label: 'For Her' },
  { value: 'him', label: 'For Him' },
  { value: 'unisex', label: 'Unisex' },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [gridSize, setGridSize] = useState<'small' | 'large'>('large');
  
  // Get filter values from URL
  const categoryFilter = searchParams.get('category') || 'all';
  const genderFilter = searchParams.get('gender') || 'all';
  const minPriceParam = searchParams.get('minPrice');
  const maxPriceParam = searchParams.get('maxPrice');
  const sortBy = searchParams.get('sort') || 'newest';
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const showSale = searchParams.get('sale') === 'true';

  // Price range state
  const [priceRange, setPriceRange] = useState<[number, number]>([
    minPriceParam ? parseInt(minPriceParam, 10) : MIN_PRICE,
    maxPriceParam ? parseInt(maxPriceParam, 10) : MAX_PRICE,
  ]);

  // Sync price range with URL params
  useEffect(() => {
    setPriceRange([
      minPriceParam ? parseInt(minPriceParam, 10) : MIN_PRICE,
      maxPriceParam ? parseInt(maxPriceParam, 10) : MAX_PRICE,
    ]);
  }, [minPriceParam, maxPriceParam]);

  const hasPriceFilter = priceRange[0] > MIN_PRICE || priceRange[1] < MAX_PRICE;

  // Update URL params
  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'all' || value === '') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    newParams.set('page', '1'); // Reset to page 1 when filters change
    setSearchParams(newParams);
  };

  const updateSort = (value: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('sort', value);
    setSearchParams(newParams);
  };

  const goToPage = (page: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', page.toString());
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (categoryFilter !== 'all') {
      result = result.filter((p) => p.category === categoryFilter);
    }

    // Gender filter
    if (genderFilter !== 'all') {
      result = result.filter((p) => p.forGender === genderFilter);
    }

    // Sale filter
    if (showSale) {
      result = result.filter((p) => p.isSale);
    }

    // Price range filter
    if (hasPriceFilter) {
      result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'newest':
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [categoryFilter, genderFilter, priceRange, hasPriceFilter, sortBy, showSale]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const hasActiveFilters = categoryFilter !== 'all' || genderFilter !== 'all' || hasPriceFilter || showSale;

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  return (
    <>
      <Helmet>
        <title>Shop Premium Gold Jewelry | Lumière - Necklaces, Earrings, Bangles</title>
        <meta 
          name="description" 
          content="Browse our complete collection of 1-gram gold coated jewelry. Filter by category, price range, and style. Free shipping on orders above ₹1999." 
        />
      </Helmet>

      <main className="min-h-screen">
        <AnnouncementBar />
        <Navbar />

        {/* Page Header */}
        <section className="pt-32 pb-12 bg-secondary">
          <div className="luxury-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="font-elegant text-primary tracking-[0.3em] uppercase text-sm mb-3">
                {showSale ? 'Festival Sale' : 'Our Collection'}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-4">
                {showSale ? 'Sale Items' : 'Shop All Jewelry'}
              </h1>
              <div className="w-16 h-0.5 bg-gold-gradient mx-auto mb-6" />
              <p className="font-elegant text-muted-foreground text-lg">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
              </p>
            </motion.div>
          </div>
        </section>

        {/* Shop Content */}
        <section className="py-12 lg:py-16">
          <div className="luxury-container">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-border">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 border border-border hover:border-primary transition-colors font-elegant tracking-wider"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {hasActiveFilters && (
                  <span className="w-2 h-2 bg-primary rounded-full" />
                )}
              </button>

              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="hidden lg:flex items-center gap-2 flex-wrap">
                  {categoryFilter !== 'all' && (
                    <FilterTag 
                      label={categories.find(c => c.id === categoryFilter)?.name || categoryFilter}
                      onRemove={() => updateFilter('category', 'all')}
                    />
                  )}
                  {genderFilter !== 'all' && (
                    <FilterTag 
                      label={genderOptions.find(g => g.value === genderFilter)?.label || genderFilter}
                      onRemove={() => updateFilter('gender', 'all')}
                    />
                  )}
                  {hasPriceFilter && (
                    <FilterTag 
                      label={`₹${priceRange[0].toLocaleString()} - ₹${priceRange[1].toLocaleString()}`}
                      onRemove={() => {
                        const newParams = new URLSearchParams(searchParams);
                        newParams.delete('minPrice');
                        newParams.delete('maxPrice');
                        newParams.set('page', '1');
                        setSearchParams(newParams);
                      }}
                    />
                  )}
                  {showSale && (
                    <FilterTag 
                      label="On Sale"
                      onRemove={() => updateFilter('sale', '')}
                    />
                  )}
                  <button
                    onClick={clearFilters}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors font-elegant underline"
                  >
                    Clear all
                  </button>
                </div>
              )}

              <div className="flex items-center gap-4 ml-auto">
                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => updateSort(e.target.value)}
                    className="appearance-none bg-transparent border border-border px-4 py-2 pr-10 font-elegant tracking-wider text-sm focus:outline-none focus:border-primary cursor-pointer"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                </div>

                {/* Grid Toggle */}
                <div className="hidden md:flex items-center gap-1 border border-border">
                  <button
                    onClick={() => setGridSize('large')}
                    className={`p-2 transition-colors ${gridSize === 'large' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setGridSize('small')}
                    className={`p-2 transition-colors ${gridSize === 'small' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-8">
              {/* Desktop Sidebar Filters */}
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-32 space-y-8">
                  {/* Categories */}
                  <FilterSection title="Categories">
                    <div className="space-y-2">
                      <FilterOption
                        label="All Categories"
                        isActive={categoryFilter === 'all'}
                        onClick={() => updateFilter('category', 'all')}
                        count={products.length}
                      />
                      {categories.map((category) => (
                        <FilterOption
                          key={category.id}
                          label={category.name}
                          isActive={categoryFilter === category.id}
                          onClick={() => updateFilter('category', category.id)}
                          count={products.filter((p) => p.category === category.id).length}
                        />
                      ))}
                    </div>
                  </FilterSection>

                  {/* Gender */}
                  <FilterSection title="Shop For">
                    <div className="space-y-2">
                      {genderOptions.map((option) => (
                        <FilterOption
                          key={option.value}
                          label={option.label}
                          isActive={genderFilter === option.value}
                          onClick={() => updateFilter('gender', option.value)}
                        />
                      ))}
                    </div>
                  </FilterSection>

                  {/* Price Range Slider */}
                  <FilterSection title="Price Range">
                    <div className="space-y-4 px-1">
                      <Slider
                        value={priceRange}
                        onValueChange={(value) => setPriceRange(value as [number, number])}
                        onValueCommit={(value) => {
                          const newParams = new URLSearchParams(searchParams);
                          if (value[0] > MIN_PRICE) {
                            newParams.set('minPrice', value[0].toString());
                          } else {
                            newParams.delete('minPrice');
                          }
                          if (value[1] < MAX_PRICE) {
                            newParams.set('maxPrice', value[1].toString());
                          } else {
                            newParams.delete('maxPrice');
                          }
                          newParams.set('page', '1');
                          setSearchParams(newParams);
                        }}
                        min={MIN_PRICE}
                        max={MAX_PRICE}
                        step={100}
                        className="w-full"
                      />
                      <div className="flex items-center justify-between text-sm font-elegant">
                        <span className="text-foreground">₹{priceRange[0].toLocaleString()}</span>
                        <span className="text-foreground">₹{priceRange[1].toLocaleString()}</span>
                      </div>
                      {hasPriceFilter && (
                        <button
                          onClick={() => {
                            setPriceRange([MIN_PRICE, MAX_PRICE]);
                            const newParams = new URLSearchParams(searchParams);
                            newParams.delete('minPrice');
                            newParams.delete('maxPrice');
                            newParams.set('page', '1');
                            setSearchParams(newParams);
                          }}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          Reset price
                        </button>
                      )}
                    </div>
                  </FilterSection>
                </div>
              </aside>

              {/* Product Grid */}
              <div className="flex-1">
                {paginatedProducts.length > 0 ? (
                  <>
                    <div className={`grid gap-6 ${
                      gridSize === 'large' 
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                        : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
                    }`}>
                      <AnimatePresence mode="wait">
                        {paginatedProducts.map((product, index) => (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                          >
                            <ProductCard product={product} />
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="flex items-center justify-center gap-2 mt-12">
                        <button
                          onClick={() => goToPage(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="px-4 py-2 border border-border hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-elegant"
                        >
                          Previous
                        </button>
                        
                        <div className="flex items-center gap-1">
                          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                              key={page}
                              onClick={() => goToPage(page)}
                              className={`w-10 h-10 font-elegant transition-colors ${
                                page === currentPage
                                  ? 'bg-primary text-primary-foreground'
                                  : 'border border-border hover:border-primary'
                              }`}
                            >
                              {page}
                            </button>
                          ))}
                        </div>

                        <button
                          onClick={() => goToPage(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="px-4 py-2 border border-border hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-elegant"
                        >
                          Next
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-16">
                    <p className="font-serif text-2xl mb-4">No products found</p>
                    <p className="font-elegant text-muted-foreground mb-6">
                      Try adjusting your filters to find what you're looking for.
                    </p>
                    <button
                      onClick={clearFilters}
                      className="luxury-button-outline"
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Filter Drawer */}
        <AnimatePresence>
          {isFilterOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsFilterOpen(false)}
                className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50 lg:hidden"
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed top-0 left-0 h-full w-80 max-w-[90vw] bg-background z-50 overflow-y-auto lg:hidden"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="font-serif text-xl">Filters</h2>
                    <button
                      onClick={() => setIsFilterOpen(false)}
                      className="p-2 hover:text-primary transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-8">
                    {/* Categories */}
                    <FilterSection title="Categories">
                      <div className="space-y-2">
                        <FilterOption
                          label="All Categories"
                          isActive={categoryFilter === 'all'}
                          onClick={() => { updateFilter('category', 'all'); setIsFilterOpen(false); }}
                        />
                        {categories.map((category) => (
                          <FilterOption
                            key={category.id}
                            label={category.name}
                            isActive={categoryFilter === category.id}
                            onClick={() => { updateFilter('category', category.id); setIsFilterOpen(false); }}
                          />
                        ))}
                      </div>
                    </FilterSection>

                    {/* Gender */}
                    <FilterSection title="Shop For">
                      <div className="space-y-2">
                        {genderOptions.map((option) => (
                          <FilterOption
                            key={option.value}
                            label={option.label}
                            isActive={genderFilter === option.value}
                            onClick={() => { updateFilter('gender', option.value); setIsFilterOpen(false); }}
                          />
                        ))}
                      </div>
                    </FilterSection>

                    {/* Price Range Slider */}
                    <FilterSection title="Price Range">
                      <div className="space-y-4 px-1">
                        <Slider
                          value={priceRange}
                          onValueChange={(value) => setPriceRange(value as [number, number])}
                          onValueCommit={(value) => {
                            const newParams = new URLSearchParams(searchParams);
                            if (value[0] > MIN_PRICE) {
                              newParams.set('minPrice', value[0].toString());
                            } else {
                              newParams.delete('minPrice');
                            }
                            if (value[1] < MAX_PRICE) {
                              newParams.set('maxPrice', value[1].toString());
                            } else {
                              newParams.delete('maxPrice');
                            }
                            newParams.set('page', '1');
                            setSearchParams(newParams);
                            setIsFilterOpen(false);
                          }}
                          min={MIN_PRICE}
                          max={MAX_PRICE}
                          step={100}
                          className="w-full"
                        />
                        <div className="flex items-center justify-between text-sm font-elegant">
                          <span className="text-foreground">₹{priceRange[0].toLocaleString()}</span>
                          <span className="text-foreground">₹{priceRange[1].toLocaleString()}</span>
                        </div>
                      </div>
                    </FilterSection>
                  </div>

                  {hasActiveFilters && (
                    <button
                      onClick={() => { clearFilters(); setIsFilterOpen(false); }}
                      className="w-full mt-8 luxury-button-outline"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <Footer />
      </main>
    </>
  );
};

// Helper Components
const FilterSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h3 className="font-serif text-lg mb-4">{title}</h3>
    {children}
  </div>
);

const FilterOption = ({ 
  label, 
  isActive, 
  onClick, 
  count 
}: { 
  label: string; 
  isActive: boolean; 
  onClick: () => void;
  count?: number;
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between py-2 px-3 font-elegant text-sm tracking-wider transition-colors ${
      isActive 
        ? 'bg-primary/10 text-primary border-l-2 border-primary' 
        : 'hover:bg-secondary text-foreground'
    }`}
  >
    <span>{label}</span>
    {count !== undefined && (
      <span className="text-muted-foreground">({count})</span>
    )}
  </button>
);

const FilterTag = ({ label, onRemove }: { label: string; onRemove: () => void }) => (
  <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-sm font-elegant">
    {label}
    <button onClick={onRemove} className="hover:text-primary/70 transition-colors">
      <X className="w-3 h-3" />
    </button>
  </span>
);

export default Shop;
