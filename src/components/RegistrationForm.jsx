import React from 'react';

const RegistrationForm = () => {
  return (
    <div className="min-h-screen bg-orange-600 flex flex-col items-center justify-center p-4">
      <div className="mb-8 transform transition-transform hover:scale-110">
        {/* Placeholder Logo */}
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl">
          <span className="text-orange-600 font-bold text-4xl">C</span>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Únete a Ceroox</h2>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nombre de usuario</label>
            <input
              type="text"
              className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
              placeholder="Tu nombre"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
            <input
              type="email"
              className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input
              type="password"
              className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors transform hover:active:scale-95 shadow-lg"
          >
            Registrarse
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          ¿Ya tienes una cuenta? <a href="#" className="text-orange-600 font-semibold hover:underline">Inicia sesión</a>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
