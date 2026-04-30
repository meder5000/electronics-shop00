import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [ordered, setOrdered] = useState(false);

  const handleOrder = () => {
    if (!currentUser) return navigate("/login");
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.push({
      id: Date.now(),
      userId: currentUser.id,
      items: cart,
      total: cartTotal,
      date: new Date().toLocaleString("ru"),
      status: "Обрабатывается",
    });
    localStorage.setItem("orders", JSON.stringify(orders));
    clearCart();
    setOrdered(true);
  };

  if (ordered) return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold mb-2">Заказ оформлен!</h2>
        <p className="text-gray-400 mb-6">Ваш заказ принят и будет доставлен в ближайшее время.</p>
        <div className="flex gap-3 justify-center">
          <Link to="/orders" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium">Мои заказы</Link>
          <Link to="/" className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 rounded-xl font-medium">На главную</Link>
        </div>
      </div>
    </div>
  );

  if (cart.length === 0) return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold mb-2">Корзина пуста</h2>
        <p className="text-gray-400 mb-6">Добавьте товары из каталога</p>
        <Link to="/catalog" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold">Перейти в каталог</Link>
      </div>
    </div>
  );

  const delivery = cartTotal >= 30000 ? 0 : 1500;
  const total = cartTotal + delivery;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-screen-xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">🛒 Корзина ({cart.length})</h1>
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Items */}
          <div className="flex-1">
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="bg-gray-800 border border-gray-700 rounded-xl p-4 flex gap-4">
                  <Link to={`/product/${item.id}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg bg-gray-700 shrink-0"
                      onError={(e) => { e.target.src = "https://placehold.co/80x80/1f2937/4b5563?text=No+Image"; }}
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.id}`} className="font-semibold text-white hover:text-blue-400 line-clamp-2">{item.name}</Link>
                    <p className="text-sm text-blue-400 font-bold mt-1">{(item.price * item.qty).toLocaleString()} сом</p>
                    <p className="text-xs text-gray-400">{item.price.toLocaleString()} сом × {item.qty}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-400 transition-colors">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                    <div className="flex items-center gap-2 bg-gray-700 rounded-lg p-1">
                      <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-6 h-6 flex items-center justify-center text-white hover:text-blue-400 text-lg font-bold">-</button>
                      <span className="w-6 text-center text-sm font-semibold">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-6 h-6 flex items-center justify-center text-white hover:text-blue-400 text-lg font-bold">+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={clearCart} className="mt-4 text-sm text-gray-500 hover:text-red-400 transition-colors">
              🗑️ Очистить корзину
            </button>
          </div>

          {/* Summary */}
          <div className="lg:w-80 shrink-0">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 sticky top-20">
              <h2 className="font-bold text-lg mb-4">Итого</h2>
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Товары ({cart.reduce((s, i) => s + i.qty, 0)} шт.)</span>
                  <span className="text-white">{cartTotal.toLocaleString()} сом</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Доставка</span>
                  <span className={delivery === 0 ? "text-green-400" : "text-white"}>
                    {delivery === 0 ? "Бесплатно" : `${delivery.toLocaleString()} сом`}
                  </span>
                </div>
                {delivery > 0 && (
                  <p className="text-xs text-gray-500">Бесплатно от 30 000 сом</p>
                )}
                <hr className="border-gray-600" />
                <div className="flex justify-between font-bold text-base">
                  <span>К оплате</span>
                  <span className="text-blue-400">{total.toLocaleString()} сом</span>
                </div>
              </div>
              {currentUser ? (
                <button
                  onClick={handleOrder}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors"
                >
                  Оформить заказ
                </button>
              ) : (
                <div>
                  <p className="text-sm text-gray-400 mb-3 text-center">Войдите, чтобы оформить заказ</p>
                  <Link to="/login" className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center transition-colors">
                    Войти
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
