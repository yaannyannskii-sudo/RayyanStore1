
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AccountCard from '../components/AccountCard';
import { MOCK_ACCOUNTS } from '../constants';
import { FilterState, MLRank } from '../types';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    minPrice: 0,
    maxPrice: 10000000,
    rank: 'All'
  });

  const filteredAccounts = useMemo(() => {
    return MOCK_ACCOUNTS.filter(acc => {
      const matchesSearch = acc.description.toLowerCase().includes(filters.searchQuery.toLowerCase()) || 
                            acc.sellerName.toLowerCase().includes(filters.searchQuery.toLowerCase());
      const matchesRank = filters.rank === 'All' || acc.rank === filters.rank;
      const matchesPrice = acc.price >= filters.minPrice && acc.price <= filters.maxPrice;
      return matchesSearch && matchesRank && matchesPrice;
    });
  }, [filters]);

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-slate-950 z-10"></div>
        <img 
          src="https://picsum.photos/seed/mlbb/1600/900" 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          alt="Banner"
        />
        <div className="relative z-20 text-center px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Marketplace Akun <span className="gradient-text">MLBB</span> Terpercaya
          </h1>
          <p className="text-slate-400 text-lg md:text-xl mb-8">
            Temukan akun impianmu dengan skin Legends dan Rank Mythic Immortal secara aman dan instan.
          </p>
          
          <div className="max-w-2xl mx-auto glass p-2 rounded-2xl flex items-center shadow-2xl">
            <i className="fas fa-search ml-4 text-slate-500"></i>
            <input 
              type="text" 
              placeholder="Cari akun berdasarkan skin, rank, atau penjual..." 
              className="bg-transparent border-none outline-none flex-grow p-3 text-white placeholder-slate-500"
              value={filters.searchQuery}
              onChange={(e) => setFilters({...filters, searchQuery: e.target.value})}
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-500 transition-colors hidden sm:block">
              Cari Sekarang
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-30">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 space-y-6">
            <div className="glass p-6 rounded-2xl border border-slate-800">
              <h2 className="text-lg font-bold text-white mb-4">Filter</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Rank</label>
                  <select 
                    className="w-full bg-slate-800 border-none rounded-lg p-2 text-sm text-white outline-none focus:ring-2 focus:ring-blue-500"
                    value={filters.rank}
                    onChange={(e) => setFilters({...filters, rank: e.target.value})}
                  >
                    <option value="All">Semua Rank</option>
                    {Object.values(MLRank).map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Rentang Harga</label>
                  <div className="grid grid-cols-1 gap-2">
                    <input 
                      type="number" 
                      placeholder="Min (Rp)" 
                      className="w-full bg-slate-800 border-none rounded-lg p-2 text-sm text-white outline-none"
                      onChange={(e) => setFilters({...filters, minPrice: Number(e.target.value) || 0})}
                    />
                    <input 
                      type="number" 
                      placeholder="Max (Rp)" 
                      className="w-full bg-slate-800 border-none rounded-lg p-2 text-sm text-white outline-none"
                      onChange={(e) => setFilters({...filters, maxPrice: Number(e.target.value) || 10000000})}
                    />
                  </div>
                </div>

                <button 
                  onClick={() => setFilters({searchQuery: '', minPrice: 0, maxPrice: 10000000, rank: 'All'})}
                  className="w-full py-2 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  Reset Filter
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-purple-700 p-6 rounded-2xl shadow-xl">
              <h3 className="text-white font-bold mb-2">Jual Akunmu!</h3>
              <p className="text-blue-100 text-sm mb-4">Ingin pensiun atau ganti akun? Jual di sini dengan biaya admin rendah.</p>
              <button 
                onClick={() => navigate('/sell')}
                className="w-full bg-white text-blue-700 py-2 rounded-lg font-bold text-sm hover:bg-blue-50"
              >
                Mulai Berjualan
              </button>
            </div>
          </aside>

          {/* Listings Grid */}
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Akun Terbaru</h2>
              <span className="text-sm text-slate-400">{filteredAccounts.length} akun ditemukan</span>
            </div>

            {filteredAccounts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAccounts.map(account => (
                  <AccountCard 
                    key={account.id} 
                    account={account} 
                    onClick={(id) => navigate(`/account/${id}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 glass rounded-2xl border border-dashed border-slate-700">
                <i className="fas fa-search text-4xl text-slate-700 mb-4"></i>
                <p className="text-slate-500">Tidak ada akun yang sesuai dengan filter pencarianmu.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
