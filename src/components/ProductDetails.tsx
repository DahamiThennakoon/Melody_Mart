import { ArrowLeft, Heart, MapPin, ShoppingCart } from 'lucide-react';
import type { CartApi, CartProduct } from '../hooks/useCart';
import type { WishlistApi } from '../hooks/useWishlist';
import { useSoldKeys } from '../hooks/useOrders';

export interface Product extends CartProduct {
  from: string; // the page to go back to
  category?: string;
  oldPrice?: number | null;
  description?: string;
  condition?: string;
  location?: string;
}

interface ProductDetailsProps {
  product: Product | null;
  cartApi: CartApi;
  wishlistApi: WishlistApi;
  setActivePage: (page: string) => void;
}

const ProductDetails = ({ product, cartApi, wishlistApi, setActivePage }: ProductDetailsProps) => {
  const { addToCart, getQty } = cartApi;
  const { toggleWishlist, isLiked } = wishlistApi;
  const soldKeys = useSoldKeys();

  if (!product) return null;

  const { key, name, price, image, maxQty } = product;
  const qty = getQty(key);
  const isSold = soldKeys.includes(key);
  const isFull = qty >= maxQty;

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
      <div className="max-w-6xl mx-auto px-6 lg:px-16 py-8 space-y-6">
        <button
          onClick={() => setActivePage(product.from)}
          className="flex items-center gap-1 text-sm font-semibold text-purple-700 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Large photo */}
          <div className="flex items-center justify-center bg-gray-50 rounded-2xl p-6">
            <img src={image} alt={name} className="max-h-96 w-full object-contain" />
          </div>

          {/* Details */}
          <div className="space-y-4">
            {product.condition && (
              <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full">
                {product.condition}
              </span>
            )}
            <h1 className="text-3xl font-bold text-gray-900 break-words">{name}</h1>
            {product.category && <p className="text-sm text-gray-500">Category: {product.category}</p>}
            {product.location && (
              <p className="flex items-center gap-1 text-sm text-gray-500">
                <MapPin className="w-4 h-4 text-purple-600" /> {product.location}
              </p>
            )}

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-purple-700">Rs. {price.toLocaleString()}</span>
              {product.oldPrice && (
                <span className="text-base text-gray-400 line-through">Rs. {product.oldPrice.toLocaleString()}</span>
              )}
            </div>

            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line break-words">
              {product.description || 'No description added for this instrument.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => addToCart({ key, name, price, image, maxQty })}
                disabled={isSold || isFull}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-7 py-3 rounded-full cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-4 h-4" />
                {isSold ? 'Sold' : qty > 0 ? `In Cart (${qty})` : 'Add to Cart'}
              </button>
              <button
                onClick={() => toggleWishlist({ key, name, price, image })}
                className="flex items-center gap-2 border border-purple-600 text-purple-700 hover:bg-purple-50 text-sm font-semibold px-7 py-3 rounded-full cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${isLiked(key) ? 'fill-red-500 text-red-500' : ''}`} />
                {isLiked(key) ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
              {qty > 0 && (
                <button onClick={() => setActivePage('Cart')} className="text-sm font-semibold text-purple-700 underline cursor-pointer">
                  Go to Cart
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
