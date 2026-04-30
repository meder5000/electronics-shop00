import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export function ProfilePage() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Войдите, чтобы просматривать профиль</p>
          <Link to="/login" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium">Войти</Link>
        </div>
      </div>
    );
  }

  const orders = JSON.parse(localStorage.getItem("orders") || "[]").filter(o => o.userId === currentUser.id);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold mb-6">Профиль</h1>
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-16 h-16 rounded-full bg-gray-700" />
            <div>
              <h2 className="text-xl font-bold">{currentUser.name}</h2>
              <p className="text-gray-400">{currentUser.email}</p>
              {currentUser.role === "admin" && (
                <span className="inline-block mt-1 px-2 py-0.5 bg-purple-600/30 border border-purple-500/50 text-purple-400 text-xs rounded-full">Admin</span>
              )}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-700">
            {[
              { label: "Заказов", value: orders.length },
              { label: "Потрачено", value: `${orders.reduce((s, o) => s + o.total, 0).toLocaleString()} сом` },
              { label: "Роль", value: currentUser.role === "admin" ? "Admin" : "User" },
            ].map((stat) => (
              <div key={stat.label} className="text-center bg-gray-700/50 rounded-xl p-3">
                <p className="text-lg font-bold text-blue-400">{stat.value}</p>
                <p className="text-xs text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {[
            { to: "/orders", icon: "📦", label: "Мои заказы" },
            { to: "/wishlist", icon: "❤️", label: "Избранное" },
            { to: "/cart", icon: "🛒", label: "Корзина" },
            { to: "/catalog", icon: "🛍️", label: "Каталог" },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="flex items-center gap-3 bg-gray-800 border border-gray-700 hover:border-blue-500 rounded-xl p-4 transition-colors">
              <span className="text-2xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </div>

        <button
          onClick={() => { logout(); navigate("/"); }}
          className="w-full py-3 bg-red-900/30 border border-red-700/50 text-red-400 hover:bg-red-900/50 rounded-xl font-medium transition-colors"
        >
          Выйти из аккаунта
        </button>
      </div>
    </div>
  );
}

export function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, isInCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleCart = (product) => {
    if (!currentUser) return navigate("/login");
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-screen-xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">❤️ Избранное ({wishlist.length})</h1>
        {wishlist.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">💔</div>
            <p className="text-lg text-gray-400 mb-4">Список избранного пуст</p>
            <Link to="/catalog" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold">Перейти в каталог</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {wishlist.map((product) => (
              <div key={product.id} className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} className="w-full aspect-square object-cover"
                    onError={(e) => { e.target.src = "https://placehold.co/400x400/1f2937/4b5563?text=No+Image"; }} />
                </Link>
                <div className="p-3">
                  <Link to={`/product/${product.id}`} className="text-sm font-semibold hover:text-blue-400 line-clamp-2">{product.name}</Link>
                  <p className="text-blue-400 font-bold mt-1">{product.price.toLocaleString()} сом</p>
                  <div className="flex gap-2 mt-2">
                    <button onClick={() => handleCart(product)} className={`flex-1 py-1.5 rounded-lg text-xs font-medium ${isInCart(product.id) ? "bg-green-600 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"}`}>
                      {isInCart(product.id) ? "✓ В корзине" : "В корзину"}
                    </button>
                    <button onClick={() => toggleWishlist(product)} className="p-1.5 bg-red-600/20 border border-red-500/40 text-red-400 hover:bg-red-600/30 rounded-lg transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function OrdersPage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Войдите, чтобы просматривать заказы</p>
          <Link to="/login" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium">Войти</Link>
        </div>
      </div>
    );
  }

  const orders = JSON.parse(localStorage.getItem("orders") || "[]")
    .filter(o => o.userId === currentUser.id)
    .reverse();

  const statusColors = {
    "Обрабатывается": "bg-yellow-600/20 border-yellow-500/40 text-yellow-400",
    "В доставке": "bg-blue-600/20 border-blue-500/40 text-blue-400",
    "Доставлен": "bg-green-600/20 border-green-500/40 text-green-400",
    "Отменён": "bg-red-600/20 border-red-500/40 text-red-400",
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">📦 Мои заказы</h1>
        {orders.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-lg text-gray-400 mb-4">У вас пока нет заказов</p>
            <Link to="/catalog" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold">Перейти в каталог</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-gray-800 border border-gray-700 rounded-xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs text-gray-500">Заказ #{order.id.toString().slice(-6)}</p>
                    <p className="text-xs text-gray-500">{order.date}</p>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full border ${statusColors[order.status] || "bg-gray-700 text-gray-300"}`}>
                    {order.status}
                  </span>
                </div>
                <div className="space-y-2 mb-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg bg-gray-700"
                        onError={(e) => { e.target.src = "https://placehold.co/48x48/1f2937/4b5563?text="; }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.qty} шт. × {item.price.toLocaleString()} сом</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-gray-700">
                  <span className="text-sm text-gray-400">Итого:</span>
                  <span className="font-bold text-blue-400">{order.total.toLocaleString()} сом</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
