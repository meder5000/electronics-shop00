import { Link } from "react-router-dom";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  const featured = products.filter((p) => p.badge === "Хит" || p.badge === "Топ").slice(0, 10);
  const discounted = products.filter((p) => p.oldPrice).slice(0, 10);
  const newItems = products.filter((p) => p.badge === "Новинка" || p.badge === "Gaming").slice(0, 10);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 border-b border-gray-800">
        <div className="max-w-screen-xl mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-lg">
              <span className="inline-block px-3 py-1 bg-blue-500/20 border border-blue-500/40 rounded-full text-blue-400 text-sm font-medium mb-4">
                🔥 Горячие предложения 2025
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                Лучшая электроника
                <span className="text-blue-400"> по лучшим ценам</span>
              </h1>
              <p className="text-gray-400 text-lg mb-6">
                85+ товаров: телефоны, ноутбуки, наушники, камеры, умный дом и многое другое. Быстрая доставка по всему Кыргызстана.
              </p>
              <div className="flex gap-3 flex-wrap">
                <Link to="/catalog" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors">
                  Смотреть каталог
                </Link>
                <Link to="/catalog?cat=phones" className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-xl border border-gray-600 transition-colors">
                  📱 Телефоны
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 shrink-0">
              {[
                { icon: "📱", label: "Телефоны", num: "от 19 990 сом", cat: "phones" },
                { icon: "💻", label: "Ноутбуки", num: "от 64 990 сом", cat: "laptops" },
                { icon: "🎧", label: "Наушники", num: "от 9 990 сом", cat: "headphones" },
                { icon: "📺", label: "Телевизоры", num: "от 44 990 сом", cat: "tvs" },
                { icon: "📲", label: "Планшеты", num: "от 39 990 сом", cat: "tablets" },
                { icon: "⌚", label: "Умные часы", num: "от 29 990 сом", cat: "smartwatches" },
              ].map((item) => (
                <Link key={item.cat} to={`/catalog?cat=${item.cat}`}
                  className="bg-gray-800/60 border border-gray-700 hover:border-blue-500 rounded-xl p-3 text-center transition-colors">
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <div className="text-sm font-semibold">{item.label}</div>
                  <div className="text-xs text-gray-400">{item.num}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10">
        {/* Все категории */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-5">Категории товаров</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-3">
            {categories.filter(c => c.id !== "all").map((cat) => (
              <Link key={cat.id} to={`/catalog?cat=${cat.id}`}
                className="bg-gray-800 border border-gray-700 hover:border-blue-500 hover:bg-gray-750 rounded-xl p-3 flex flex-col items-center gap-1.5 transition-all group">
                <span className="text-2xl">{cat.icon}</span>
                <span className="text-xs text-center text-gray-300 group-hover:text-white font-medium leading-tight">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Хиты продаж */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold">🔥 Хиты продаж</h2>
            <Link to="/catalog" className="text-blue-400 hover:text-blue-300 text-sm">Все товары →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* Скидки */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold">🏷️ Специальные скидки</h2>
            <Link to="/catalog" className="text-blue-400 hover:text-blue-300 text-sm">Все скидки →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {discounted.slice(0, 10).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* Gaming / Новинки */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold">🎮 Gaming & Новинки</h2>
            <Link to="/catalog?badge=Gaming" className="text-blue-400 hover:text-blue-300 text-sm">Смотреть →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {newItems.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* Stats banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: "📦", val: "85+", label: "Товаров" },
            { icon: "🏷️", val: "18", label: "Категорий" },
            { icon: "⭐", val: "4.7", label: "Средний рейтинг" },
            { icon: "🚚", val: "1-3 дня", label: "Доставка" },
          ].map((s) => (
            <div key={s.label} className="bg-gray-800 border border-gray-700 rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-2xl font-extrabold text-blue-400">{s.val}</div>
              <div className="text-xs text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Banner CTA */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 border border-blue-700 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-2">Бесплатная доставка от 30 000 сом</h3>
          <p className="text-gray-300 mb-4">Доставляем по всe Кыргызстану. Гарантия 1 год на все товары.</p>
          <Link to="/catalog" className="inline-block px-8 py-3 bg-white text-blue-900 font-bold rounded-xl hover:bg-blue-50 transition-colors">
            Перейти в каталог
          </Link>
        </div>
      </div>
    </div>
  );
}
