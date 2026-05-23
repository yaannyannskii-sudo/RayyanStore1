
import React from 'react';
import { Link } from 'react-router-dom';
import { APP_CREATOR } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <nav className="sticky top-0 z-50 glass border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <i className="fas fa-gamepad text-white"></i>
              </div>
              <span className="text-xl font-bold gradient-text">RayyanStore</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-sm font-medium hover:text-blue-400 transition-colors">Beli Akun</Link>
              <Link to="/sell" className="text-sm font-medium hover:text-blue-400 transition-colors">Jual Akun</Link>
              <Link to="/safety" className="text-sm font-medium hover:text-blue-400 transition-colors">Keamanan</Link>
            </div>

            <div className="flex items-center space-x-4">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all">
                Mulai Berdagang
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center md:text-left">
            <div>
              <h3 className="text-xl font-bold gradient-text mb-4">RayyanStore</h3>
              <p className="text-slate-400 text-sm">
                Marketplace terpercaya untuk jual beli akun game online. Keamanan dan kenyamanan pengguna adalah prioritas utama kami.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Akses Cepat</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/" className="hover:text-blue-400">Daftar Akun</Link></li>
                <li><Link to="/sell" className="hover:text-blue-400">Pasang Iklan</Link></li>
                <li><Link to="/safety" className="hover:text-blue-400">Tips Keamanan</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Dibuat Oleh</h4>
              <p className="text-sm text-slate-400">{APP_CREATOR.name}</p>
              <p className="text-sm text-slate-400">{APP_CREATOR.class}</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>© 2023 Rayyan Game Store. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white"><i className="fab fa-instagram"></i></a>
              <a href="#" className="hover:text-white"><i className="fab fa-twitter"></i></a>
              <a href="#" className="hover:text-white"><i className="fab fa-discord"></i></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
