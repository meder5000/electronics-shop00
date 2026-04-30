import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-12">
      <div className="max-w-screen-xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-3">
              <span className="text-2xl">⚡</span>
              <span className="text-lg font-bold text-white">Electro<span className="text-blue-400">Shop</span></span>
            </Link>
            <p className="text-xs text-gray-500">Лучшая электроника по лучшим ценам. Доставка по всему Кыргызстана.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Каталог</h4>
            <ul className="space-y-2 text-xs text-gray-500">
              {["Телефоны", "Ноутбуки", "Наушники", "Телевизоры", "Камеры"].map((item) => (
                <li key={item}><Link to={`/catalog?cat=${item.toLowerCase()}`} className="hover:text-blue-400 transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Покупателям</h4>
            <ul className="space-y-2 text-xs text-gray-500">
              {[
                { label: "Корзина", to: "/cart" },
                { label: "Избранное", to: "/wishlist" },
                { label: "Мои заказы", to: "/orders" },
                { label: "Профиль", to: "/profile" },
              ].map((item) => (
                <li key={item.to}><Link to={item.to} className="hover:text-blue-400 transition-colors">{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Контакты</h4>
            <ul className="space-y-2 text-xs text-gray-500">
              <li>📞 +996705492004</li>
              <li>📧 info@electroshop.kz</li>
              <li>🏙️ г. Бишкек ул. Арабаева 1</li>
              <li>🕒 Пн-Вс: 9:00 - 21:00</li>
            </ul>
          </div>
        </div>
        <div className="pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-600">
          <p>© 2025 ElectroShop. Все права защищены.</p>
          <div className="flex gap-4">
            <span>Visa / Mastercard / Kaspi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
