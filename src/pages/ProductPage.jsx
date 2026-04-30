import { useParams, Link, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import ProductCard from "../components/ProductCard";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  if (!product) return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4">😕</div>
        <p className="text-xl">Товар не найден</p>
        <Link to="/catalog" className="mt-4 inline-block text-blue-400 hover:text-blue-300">← Каталог</Link>
      </div>
    </div>
  );

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : null;

  const handleCart = () => {
    if (!currentUser) return navigate("/login");
    addToCart(product);
  };

  const handleWishlist = () => {
    if (!currentUser) return navigate("/login");
    toggleWishlist(product);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-screen-xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-white">Главная</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-white">Каталог</Link>
          <span>/</span>
          <Link to={`/catalog?cat=${product.category}`} className="hover:text-white capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-300 truncate">{product.name}</span>
        </div>

        {/* Product */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden aspect-square">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = "https://placehold.co/600x600/1f2937/4b5563?text=No+Image"; }}
            />
          </div>

          {/* Details */}
          <div className="flex flex-col">
            {product.badge && (
              <span className="inline-block w-fit px-3 py-1 bg-blue-600/20 border border-blue-500/40 text-blue-400 text-xs font-bold rounded-full mb-3">
                {product.badge}
              </span>
            )}
            <h1 className="text-3xl font-bold mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-600"}`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <span className="text-yellow-400 font-bold">{product.rating}</span>
              <span className="text-gray-400">({product.reviews} отзывов)</span>
            </div>

            {/* Price */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 mb-4">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-3xl font-extrabold">{product.price.toLocaleString()} сом</span>
                {product.oldPrice && (
                  <span className="text-xl text-gray-500 line-through">{product.oldPrice.toLocaleString()} сом</span>
                )}
                {discount && (
                  <span className="bg-red-500 text-white text-sm font-bold px-2 py-0.5 rounded">-{discount}%</span>
                )}
              </div>
              {product.oldPrice && (
                <p className="text-green-400 text-sm">Экономия: {(product.oldPrice - product.price).toLocaleString()} сом</p>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-300 mb-4">{product.description}</p>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? "bg-green-500" : "bg-red-500"}`}></div>
              <span className={`text-sm ${product.stock > 0 ? "text-green-400" : "text-red-400"}`}>
                {product.stock > 0 ? `В наличии (${product.stock} шт.)` : "Нет в наличии"}
              </span>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleCart}
                disabled={product.stock === 0}
                className={`flex-1 py-3 rounded-xl font-bold text-lg transition-colors ${
                  isInCart(product.id)
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-blue-600 hover:bg-blue-700"
                } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isInCart(product.id) ? "✓ В корзине" : "🛒 В корзину"}
              </button>
              <button
                onClick={handleWishlist}
                className={`p-3 rounded-xl border transition-colors ${
                  isInWishlist(product.id)
                    ? "bg-red-600 border-red-600 text-white"
                    : "border-gray-600 text-gray-400 hover:border-red-500 hover:text-red-400"
                }`}
              >
                <svg className="w-6 h-6" fill={isInWishlist(product.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {/* Delivery */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { icon: "🚚", title: "Бесплатная доставка", sub: "от 30 000 сом" },
                { icon: "🔄", title: "Возврат 30 дней", sub: "Без вопросов" },
                { icon: "🛡️", title: "Гарантия 1 год", sub: "Официальная" },
                { icon: "💳", title: "Рассрочка 0%", sub: "До 12 месяцев" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-2 bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                  <span className="text-lg">{item.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-gray-400">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4">Похожие товары</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
