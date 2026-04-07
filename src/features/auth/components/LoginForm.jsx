
export const LoginForm = ({ onForgot }) => {
  return (
    <form action="" className="space-y-5">
      <div>
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-800 mb-1.5"
        >
          Email o Usuario
        </label>

        <input
          id="emailOrUsername"
          type="text"
          placeholder="corero@ejemplo.com o usuario"
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-blue-500"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-800 mb-1.5"
        >
          Contraseña
        </label>

        <input
          id="password"
          type="password"
          placeholder="********"
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-main-blue hover:opacity-90 text-white font-medium py-2.5 rounded-lg
                    transition-colors duration-200 text-sm disabled:opacity-50"
      >
        Iniciar Sesión
      </button>

      <p className="text-center text-sm">
        <button 
          type="button"
          onClick={onForgot}
          className="text-main-blue hover:underline"
        >
          ¿Olvidaste tu Contraseña?
        </button>
      </p>
    </form>
  )
}


