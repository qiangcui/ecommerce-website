import React, { useState, useMemo, useEffect } from 'react';
import { Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

const DEFAULT_IMAGE = 'https://picsum.photos/400/300?random=shop';

function mapApiItem(item: { id: string; name?: string; price?: number }, index: number, categoryNames: string[]): Product {
  const priceCents = typeof item.price === 'number' ? item.price : 0;
  const rawId = item.id;
  return {
    id: parseInt(String(rawId), 10) || index + 1,
    slug: rawId,
    name: item.name || 'Product',
    category: categoryNames[0] || 'Uncategorized',
    price: priceCents / 100,
    image: DEFAULT_IMAGE,
    description: '',
    rating: 0,
    reviews: 0,
  };
}

const Shop = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categoryNames, setCategoryNames] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceSort, setPriceSort] = useState<'asc' | 'desc' | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [itemsRes, categoriesRes] = await Promise.all([
          fetch('/api/store/items'),
          fetch('/api/store/categories'),
        ]);
        if (cancelled) return;
        const itemsData = await itemsRes.json();
        const categoriesData = await categoriesRes.json();
        const cats = (categoriesData.categories || []).map((c: { name?: string }) => c.name).filter(Boolean);
        setCategoryNames(cats);
        const items = (itemsData.items || []).map((item: { id: string; name?: string; price?: number }, i: number) =>
          mapApiItem(item, i, cats)
        );
        setProducts(items);
      } catch (e) {
        if (!cancelled) setError('Failed to load products');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const categoriesForFilter = useMemo(() => ['All', ...categoryNames], [categoryNames]);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }
    if (priceSort === 'asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'desc') {
      result.sort((a, b) => b.price - a.price);
    }
    return result;
  }, [products, selectedCategory, priceSort]);

  if (loading) {
    return (
      <div className="bg-surface min-h-screen py-12 flex items-center justify-center">
        <p className="text-slate-500 font-medium">Loading products…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-surface min-h-screen py-12 flex items-center justify-center">
        <p className="text-red-500 font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-black text-primary font-display mb-2">Shop Collection</h1>
            <p className="text-slate-500">Premium nordic gear for every adventure.</p>
          </div>
          <button
            className="md:hidden flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm text-sm font-semibold"
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <aside className={`w-full md:w-64 shrink-0 ${mobileFiltersOpen ? 'block' : 'hidden md:block'}`}>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-28">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2 text-primary">
                  <Filter className="h-5 w-5" />
                  <h2 className="font-bold text-lg font-display">Refine</h2>
                </div>
              </div>
              <div className="mb-8">
                <h3 className="font-bold text-xs text-slate-400 mb-4 uppercase tracking-widest">Categories</h3>
                <div className="space-y-1">
                  {categoriesForFilter.map(category => (
                    <label key={category} className="flex items-center justify-between cursor-pointer group py-2 px-2 hover:bg-slate-50 rounded-lg transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedCategory === category ? 'border-accent' : 'border-gray-300'}`}>
                          {selectedCategory === category && <div className="w-2 h-2 rounded-full bg-accent" />}
                        </div>
                        <span className={`text-sm ${selectedCategory === category ? 'text-primary font-bold' : 'text-slate-600 group-hover:text-primary'}`}>
                          {category}
                        </span>
                      </div>
                      <input
                        type="radio"
                        name="category"
                        className="hidden"
                        checked={selectedCategory === category}
                        onChange={() => setSelectedCategory(category)}
                      />
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-bold text-xs text-slate-400 mb-4 uppercase tracking-widest">Sort</h3>
                <div className="relative">
                  <select
                    className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-700 font-medium focus:ring-2 focus:ring-accent focus:border-accent outline-none cursor-pointer hover:border-slate-300 transition-colors"
                    value={priceSort || ''}
                    onChange={(e) => setPriceSort((e.target.value as 'asc' | 'desc') || null)}
                  >
                    <option value="">Featured</option>
                    <option value="asc">Price: Low to High</option>
                    <option value="desc">Price: High to Low</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-slate-500 text-sm font-medium"><strong className="text-primary">{filteredProducts.length}</strong> items found</span>
              {selectedCategory !== 'All' && (
                <button onClick={() => setSelectedCategory('All')} className="text-xs font-bold text-accent hover:underline">Clear Filter</button>
              )}
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                  <Filter className="h-6 w-6 text-slate-300" />
                </div>
                <p className="text-slate-900 font-bold text-lg mb-2">No products found</p>
                <p className="text-slate-500 mb-6">Try adjusting your filters.</p>
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="px-6 py-2 bg-white border border-gray-200 rounded-full text-sm font-bold text-slate-700 hover:border-accent hover:text-accent transition-all"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
