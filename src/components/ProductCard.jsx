import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleCart = (e) => {
    e.preventDefault();
    if (!currentUser) return navigate("/login");
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    if (!currentUser) return navigate("/login");
    toggleWishlist(product);
  };

  const badgeColors = {
    "Хит": "bg-orange-500",
    "Скидка": "bg-red-500",
    "Топ": "bg-purple-500",
    "Gaming": "bg-green-600",
    "Новинка": "bg-blue-500",
  };

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200 flex flex-col h-full">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-750">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.src = "https://placehold.co/400x400/1f2937/4b5563?text=No+Image"; }}
          />
          {product.badge && (
            <span className={`absolute top-2 left-2 ${badgeColors[product.badge] || "bg-gray-600"} text-white text-xs font-bold px-2 py-0.5 rounded-full`}>
              {product.badge}
            </span>
          )}
          <button
            onClick={handleWishlist}
            className={`absolute top-2 right-2 p-1.5 rounded-full transition-colors ${
              isInWishlist(product.id)
                ? "bg-red-500 text-white"
                : "bg-gray-900/70 text-gray-400 hover:text-red-400"
            }`}
          >
            <svg className="w-4 h-4" fill={isInWishlist(product.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {/* Info */}
        <div className="p-3 flex flex-col flex-1">
          <p className="text-xs text-gray-500 mb-1">{product.category}</p>
          <h3 className="text-sm font-semibold text-white mb-1 line-clamp-2 flex-1">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-600"}`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-400">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-white">
              {product.price.toLocaleString()} сом
            </span>
            {product.oldPrice && (
              <span className="text-sm text-gray-500 line-through">
                {product.oldPrice.toLocaleString()} сом
              </span>
            )}
          </div>

          {/* Button */}
          <button
            onClick={handleCart}
            className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
              isInCart(product.id)
                ? "bg-green-600 hover:bg-green-700 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {isInCart(product.id) ? "✓ В корзине" : "В корзину"}
          </button>
        </div>
      </div>
    </Link>
  );
}
