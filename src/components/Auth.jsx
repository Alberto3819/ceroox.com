import React, { useState } from 'react';
import Logo from './Logo';

const Auth = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, we would handle auth logic here
    onLogin({ username: username || 'User', email });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-orange-vibrant p-4">
      <Logo className="mb-8 animate-bounce" />

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 transform transition-all duration-300 hover:scale-[1.01]">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {isLogin ? '¡Bienvenido de nuevo!' : 'Únete a Ceroox'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Nombre de usuario</label>
              <input
                type="text"
                required
                className="mt-1 block w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-vibrant focus:ring-0 outline-none transition-colors"
                placeholder="tu_usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
            <input
              type="email"
              required
              className="mt-1 block w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-vibrant focus:ring-0 outline-none transition-colors"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input
              type="password"
              required
              className="mt-1 block w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-vibrant focus:ring-0 outline-none transition-colors"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-vibrant hover:bg-orange-deep text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-orange-200 transition-all duration-200"
          >
            {isLogin ? 'Entrar' : 'Registrarse'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-orange-deep font-semibold hover:underline"
          >
            {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
