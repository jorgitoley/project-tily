import React from 'react';
import { User } from '../types';
import { logoutUser } from '../services/storage';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onNavigate: (path: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onNavigate }) => {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('/')}>
            <span className="text-2xl font-bold text-indigo-600">Bity.pw</span>
            <span className="ml-2 text-xs bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full">BETA</span>
          </div>
          <div className="flex items-center space-x-4">
            {!user ? (
              <>
                <button 
                  onClick={() => onNavigate('/login')}
                  className="text-gray-600 hover:text-gray-900 font-medium px-3 py-2"
                >
                  Ingresar
                </button>
                <button 
                  onClick={() => onNavigate('/register')}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition"
                >
                  Registrarse
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500 hidden sm:block">
                  Hola, <span className="font-semibold text-gray-700">{user.name}</span>
                </span>
                
                {user.role === 'ADMIN' ? (
                   <button 
                   onClick={() => onNavigate('/admin')}
                   className="text-sm bg-gray-800 text-white px-3 py-1.5 rounded hover:bg-gray-700"
                 >
                   Admin Panel
                 </button>
                ) : (
                  <button 
                    onClick={() => onNavigate('/dashboard')}
                    className="text-sm bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded hover:bg-indigo-100 font-medium"
                  >
                    Mi Dashboard
                  </button>
                )}

                <button 
                  onClick={onLogout}
                  className="text-gray-400 hover:text-red-500 transition"
                  title="Cerrar Sesión"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
