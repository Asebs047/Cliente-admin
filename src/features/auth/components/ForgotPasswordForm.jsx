import React from 'react'

export const ForgotPasswordForm = ({ onSwitch }) => {
    return (
        <form className="space-y-5 ">
            <div>
                <label className='block text-sm font-medium text-gray-800 mb-1.5'>
                    Email
                </label>
                <input
                    type="email"
                    placeholder="corero@ejemplo.com"
                    className="w-full px-3 py-2 text-sm border rounded-lg"
                />
            </div>

            <button 
                type='submit'
                className='w-full bg-main-blue text-white py-2 rounded-lg disabled:opacity-50 hover:opacity-90'
            >
                Enviar Correro
            </button>

            <p className='text-center text-sm text-gray-600'>
                ¿Recordar tu contraseña?{" "}
                <button
                    type='button'
                    className='text-main-blue font-medium hover:opacity-80'
                    onClick={onSwitch}
                >
                    Iniciar Sesión
                </button>
            </p>
        </form>
    )
}
