import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState("default");
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [inStockOnly, setInStockOnly] = useState(false);

  const activeCat = searchParams.get("cat") || "all";
  const searchQuery = searchParams.get("search") || "";
  const badge = searchParams.get("badge") || "";

  const filtered = useMemo(() => {
    let result = [...products];
    if (activeCat !== "all") result = result.filter((p) => p.category === activeCat);
    if (searchQuery) result = result.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    if (badge) result = result.filter((p) => p.badge === badge);
    if (inStockOnly) result = result.filter((p) => p.stock > 0);
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "popular") result.sort((a, b) => b.reviews - a.reviews);
    return result;
  }, [activeCat, searchQuery, badge, inStockOnly, priceRange, sortBy]);

  const setCategory = (cat) => {
    const params = new URLSearchParams();
    if (cat !== "all") params.set("cat", cat);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-screen-xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">
            {searchQuery ? `Поиск: "${searchQuery}"` : categories.find(c => c.id === activeCat)?.name || "Каталог"}
          </h1>
          <p className="text-gray-400 text-sm">{filtered.length} товаров</p>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="w-56 shrink-0 hidden md:block">
            {/* Categories */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 mb-4">
              <h3 className="font-semibold text-sm text-gray-400 uppercase tracking-wider mb-3">Категории</h3>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors mb-0.5 ${
                    activeCat === cat.id
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>

            {/* Filters */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
              <h3 className="font-semibold text-sm text-gray-400 uppercase tracking-wider mb-3">Фильтры</h3>
              <div className="mb-4">
                <label className="text-sm text-gray-300 mb-2 block">Цена до: {priceRange[1].toLocaleString()} сом</label>
                <input
                  type="range"
                  min={0}
                  max={200000}
                  step={1000}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, +e.target.value])}
                  className="w-full accent-blue-500"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>0 сом</span>
                  <span>200 000 сом</span>
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded accent-blue-500"
                />
                <span className="text-sm text-gray-300">Только в наличии</span>
              </label>
            </div>
          </aside>

          {/* Main */}
          <main className="flex-1 min-w-0">
            {/* Sort bar */}
            <div className="flex items-center justify-between mb-4 bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5">
              <span className="text-sm text-gray-400">{filtered.length} товаров</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="default">По умолчанию</option>
                <option value="price-asc">Цена: по возрастанию</option>
                <option value="price-desc">Цена: по убыванию</option>
                <option value="rating">По рейтингу</option>
                <option value="popular">По популярности</option>
              </select>
            </div>

            {/* Mobile categories */}
            <div className="md:hidden flex gap-2 mb-4 overflow-x-auto pb-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-colors ${
                    activeCat === cat.id
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-gray-800 border-gray-600 text-gray-300 hover:border-blue-500"
                  }`}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20 text-gray-500">
                <div className="text-5xl mb-4">😕</div>
                <p className="text-lg">Товары не найдены</p>
                <p className="text-sm mt-1">Попробуйте изменить фильтры</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
