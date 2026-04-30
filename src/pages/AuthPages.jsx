import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = login(email, password);
    setLoading(false);
    if (result.success) navigate("/");
    else setError(result.error);
  };

  const demoLogin = (email, pass) => {
    setEmail(email);
    setPassword(pass);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="text-3xl">⚡</span>
            <span className="text-2xl font-bold">Electro<span className="text-blue-400">Shop</span></span>
          </Link>
          <h2 className="text-xl font-bold mt-4 mb-1">Добро пожаловать!</h2>
          <p className="text-gray-400 text-sm">Войдите в свой аккаунт</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          {/* Demo accounts */}
          <div className="mb-5 p-3 bg-blue-900/30 border border-blue-700/50 rounded-xl">
            <p className="text-xs text-blue-300 font-medium mb-2">🎮 Демо аккаунты:</p>
            <div className="space-y-1">
              {[
                { name: "Алибек", email: "alibek@mail.ru", pass: "alibek123" },
                { name: "Айгерим", email: "aigerim@mail.ru", pass: "aigerim123" },
                { name: "Бекзод (admin)", email: "bekzod@mail.ru", pass: "bekzod123" },
              ].map((u) => (
                <button
                  key={u.email}
                  onClick={() => demoLogin(u.email, u.pass)}
                  className="block w-full text-left text-xs text-blue-300 hover:text-white px-2 py-1 rounded hover:bg-blue-800/50 transition-colors"
                >
                  {u.name}: {u.email} / {u.pass}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="mb-4 p-3 bg-red-900/30 border border-red-700/50 rounded-lg text-red-400 text-sm">
                ⚠️ {error}
              </div>
            )}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Пароль</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors disabled:opacity-60"
            >
              {loading ? "Вход..." : "Войти"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-4">
            Нет аккаунта?{" "}
            <Link to="/register" className="text-blue-400 hover:text-blue-300 font-medium">
              Зарегистрироваться
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) return setError("Пароли не совпадают");
    if (password.length < 6) return setError("Пароль минимум 6 символов");
    setLoading(true);
    const result = register(name, email, password);
    setLoading(false);
    if (result.success) navigate("/");
    else setError(result.error);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="text-3xl">⚡</span>
            <span className="text-2xl font-bold">Electro<span className="text-blue-400">Shop</span></span>
          </Link>
          <h2 className="text-xl font-bold mt-4 mb-1">Создать аккаунт</h2>
          <p className="text-gray-400 text-sm">Присоединяйтесь к ElectroShop</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="mb-4 p-3 bg-red-900/30 border border-red-700/50 rounded-lg text-red-400 text-sm">
                ⚠️ {error}
              </div>
            )}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Имя</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Ваше имя"
                className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Пароль</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Минимум 6 символов"
                className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Подтвердите пароль</label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors disabled:opacity-60"
            >
              {loading ? "Регистрация..." : "Создать аккаунт"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-4">
            Уже есть аккаунт?{" "}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">
              Войти
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
