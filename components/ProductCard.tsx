import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden h-full flex flex-col">
      <Link to={`/product/${product.slug ?? product.id}`} className="relative block overflow-hidden aspect-[4/3] bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        {/* Floating Add Button for Quick Access */}
        <button
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
          className="absolute bottom-3 right-3 bg-white text-slate-800 p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-accent hover:text-white"
          title="Add to Cart"
        >
          <Plus className="h-5 w-5" />
        </button>
      </Link>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
           <div className="text-xs font-bold text-accent uppercase tracking-wider bg-accent/5 px-2 py-1 rounded inline-block">
             {product.category}
           </div>
           <div className="flex items-center gap-1">
             <Star className="h-3.5 w-3.5 text-yellow-400 fill-current" />
             <span className="text-xs font-medium text-slate-400">{product.rating}</span>
           </div>
        </div>
        
        <Link to={`/product/${product.slug ?? product.id}`} className="block mt-1 mb-2">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-accent transition-colors font-display leading-tight">
            {product.name}
          </h3>
        </Link>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50">
           <span className="text-xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
           <button 
             onClick={() => addToCart(product)}
             className="text-sm font-semibold text-slate-500 hover:text-accent transition-colors"
           >
             View Details
           </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;