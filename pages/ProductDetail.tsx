import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, ShieldCheck, ArrowLeft, ShoppingCart, Check } from 'lucide-react';
import { PRODUCTS } from '../data';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

const DEFAULT_IMAGE = 'https://picsum.photos/400/300?random=shop';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    const numId = Number(id);
    const fromData = PRODUCTS.find(p => p.id === numId || p.slug === id);
    if (fromData) {
      setProduct(fromData);
      setLoading(false);
      return;
    }
    let cancelled = false;
    fetch('/api/store/items')
      .then(res => res.json())
      .then((data: { items?: { id: string; name?: string; price?: number }[] }) => {
        if (cancelled) return;
        const items = data.items || [];
        const raw = items.find((i: { id: string }) => String(i.id) === String(id));
        if (raw) {
          const priceCents = typeof raw.price === 'number' ? raw.price : 0;
          setProduct({
            id: parseInt(String(raw.id), 10) || 0,
            slug: raw.id,
            name: raw.name || 'Product',
            category: 'Uncategorized',
            price: priceCents / 100,
            image: DEFAULT_IMAGE,
            description: '',
            rating: 0,
            reviews: 0,
          });
        }
      })
      .catch(() => { if (!cancelled) setProduct(null); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface">
        <p className="text-slate-500 font-medium">Loading…</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Product not found</h2>
        <Link to="/shop" className="text-accent hover:underline flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="bg-surface border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Catalog
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="sticky top-24">
            <div className="rounded-3xl overflow-hidden bg-gray-50 aspect-square shadow-sm border border-gray-100 relative group">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {product.rating > 0 && (
                <div className="absolute top-4 right-4">
                  <div className="bg-white/90 backdrop-blur shadow-sm px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-bold text-slate-800">{product.rating}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col pt-4">
            <div className="mb-4">
              <span className="text-accent font-bold text-xs tracking-widest uppercase bg-accent/10 px-3 py-1 rounded-full">{product.category}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-display leading-tight">{product.name}</h1>
            <div className="flex items-end gap-4 mb-8 border-b border-gray-100 pb-8">
              <p className="text-4xl font-bold text-slate-900">${product.price.toFixed(2)}</p>
              <div className="mb-2 text-green-600 text-sm font-medium flex items-center gap-1">
                <Check className="h-4 w-4" /> In Stock & Ready to Ship
              </div>
            </div>
            {product.description && (
              <div className="prose prose-slate prose-lg mb-10 text-slate-600">
                <p>{product.description}</p>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 bg-primary text-white py-4 px-8 rounded-full font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-3 shadow-lg"
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-surface p-6 rounded-2xl border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-full shadow-sm text-accent">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Free Express Shipping</h4>
                  <p className="text-xs text-slate-500 mt-1">On all orders over $150. Global delivery.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-full shadow-sm text-accent">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Lifetime Warranty</h4>
                  <p className="text-xs text-slate-500 mt-1">We stand behind our gear 100%.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
