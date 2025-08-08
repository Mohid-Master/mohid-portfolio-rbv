import React from 'react'
import { useRouteError,NavLink } from 'react-router-dom';

const ErrorPage = () => {
    const error = useRouteError();
  console.error(error);
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-red-400 to-red-600 text-white p-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-bounce">Oops!</h1>
      <p className="text-xl md:text-2xl mb-6 text-center">Something went wrong.</p>
      <p className="text-lg mb-8 text-center">{error.statusText || error.message}</p>
      <NavLink to="/" className="px-6 py-3 bg-white text-red-600 font-semibold rounded-full shadow-lg hover:bg-gray-200 transition duration-300 ease-in-out">
        Go back home
      </NavLink>
    </div>
  )
}

export default ErrorPage