import React from "react";
import { Star, ShoppingCart, Heart } from "lucide-react";

function ProductCard({ product }) {
  return (
    <div className="w-[300px] rounded-xl border bg-white shadow-sm hover:shadow-lg transition overflow-hidden">
      
      {/* Image */}
      <div className="relative">
        <img
          src={product.thumbnail}
          alt={product.name}
          className="h-48 w-full object-cover"
        />

        {/* Wishlist */}
        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100">
          <Heart size={18} className="text-gray-600" />
        </button>

        {/* Discount Badge */}
        {product.discountPrice < product.price && (
          <span className="absolute top-3 left-3 bg-green-600 text-white text-xs px-2 py-1 rounded">
            {Math.round(
              ((product.price - product.discountPrice) / product.price) * 100
            )}
            % OFF
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        
        {/* Title */}
        <h3 className="text-sm font-semibold line-clamp-2">
          {product.name}
        </h3>

        {/* Brand */}
        <p className="text-xs text-gray-500">{product.brand}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-sm">
          <Star size={16} className="text-yellow-400 fill-yellow-400" />
          <span className="font-medium">{product.rating}</span>
          <span className="text-gray-500 text-xs">
            ({product.totalReviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold">
            ₹{product.discountPrice}
          </span>
          <span className="text-sm text-gray-500 line-through">
            ₹{product.price}
          </span>
        </div>

        {/* Stock */}
        <p
          className={`text-xs font-medium ${
            product.inStock ? "text-green-600" : "text-red-600"
          }`}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </p>

        {/* Button */}
        <button
          disabled={!product.inStock}
          className="mt-2 w-full flex items-center justify-center gap-2 bg-black text-white py-2 rounded-lg text-sm hover:bg-gray-800 disabled:bg-gray-400"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
