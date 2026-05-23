
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_ACCOUNTS } from '../constants';

const AccountDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const account = MOCK_ACCOUNTS.find(a => a.id === id);

  if (!account) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl text-white font-bold">Akun tidak ditemukan!</h2>
        <button onClick={() => navigate('/')} className="mt-4 text-blue-500 hover:underline">Kembali ke Beranda</button>
      </div>
    );
  }

  const formatIDR = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate(-1)} className="mb-6 flex items-center text-slate-400 hover:text-white transition-colors">
        <i className="fas fa-arrow-left mr-2"></i> Kembali
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Images & Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
            <img src={account.imageUrl} alt="Account" className="w-full object-cover" />
          </div>

          <div className="glass p-8 rounded-2xl space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{account.description}</h1>
              <div className="flex flex-wrap gap-4">
                <span className="flex items-center text-slate-400 bg-slate-800 px-3 py-1 rounded-full text-sm">
                  <i className="fas fa-gamepad mr-2 text-blue-500"></i> Mobile Legends
                </span>
                <span className="flex items-center text-slate-400 bg-slate-800 px-3 py-1 rounded-full text-sm">
                  <i className="fas fa-shield-alt mr-2 text-green-500"></i> Verifikasi Aman
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-800/50 rounded-xl text-center">
                <span className="block text-slate-500 text-xs font-bold uppercase mb-1">Rank</span>
                <span className="text-white font-bold">{account.rank}</span>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-xl text-center">
                <span className="block text-slate-500 text-xs font-bold uppercase mb-1">Level</span>
                <span className="text-white font-bold">{account.level}</span>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-xl text-center">
                <span className="block text-slate-500 text-xs font-bold uppercase mb-1">Skin Total</span>
                <span className="text-white font-bold">{Object.values(account.skins).reduce((a, b) => a + b, 0)}</span>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-xl text-center">
                <span className="block text-slate-500 text-xs font-bold uppercase mb-1">Win Rate</span>
                <span className="text-white font-bold">60%+</span>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-4">Detail Skin</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 bg-yellow-900/20 border border-yellow-500/30 rounded-xl text-center">
                  <span className="block text-yellow-500 text-[10px] font-bold uppercase">Legends</span>
                  <span className="text-xl font-bold text-yellow-500">{account.skins.legends}</span>
                </div>
                <div className="p-4 bg-purple-900/20 border border-purple-500/30 rounded-xl text-center">
                  <span className="block text-purple-400 text-[10px] font-bold uppercase">Epic</span>
                  <span className="text-xl font-bold text-purple-400">{account.skins.epic}</span>
                </div>
                <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl text-center">
                  <span className="block text-blue-400 text-[10px] font-bold uppercase">Elite</span>
                  <span className="text-xl font-bold text-blue-400">{account.skins.elite}</span>
                </div>
                <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl text-center">
                  <span className="block text-slate-400 text-[10px] font-bold uppercase">Basic</span>
                  <span className="text-xl font-bold text-slate-200">{account.skins.basic}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Checkout Sidebar */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl border border-slate-800 sticky top-24">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 font-bold">
                {account.sellerName.charAt(0)}
              </div>
              <div>
                <h4 className="text-white font-bold">{account.sellerName}</h4>
                <p className="text-xs text-slate-500 flex items-center">
                  <i className="fas fa-circle text-green-500 mr-1 text-[6px]"></i> Online
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Harga Akun</span>
                <span className="text-2xl font-bold text-blue-400">{formatIDR(account.price)}</span>
              </div>
              <p className="text-xs text-slate-500 bg-slate-800/50 p-3 rounded-lg">
                <i className="fas fa-info-circle mr-2"></i> Transaksi akan menggunakan sistem Escrow (Rekber) untuk menjamin keamanan dana pembeli.
              </p>
            </div>

            <div className="space-y-3">
              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-all transform active:scale-95 shadow-lg shadow-blue-600/20">
                Beli Sekarang
              </button>
              <button className="w-full border border-slate-700 hover:border-slate-500 text-slate-300 py-3 rounded-xl font-bold transition-all flex items-center justify-center">
                <i className="fab fa-whatsapp mr-2"></i> Chat Penjual
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
              <h5 className="text-white text-sm font-bold mb-4">Jaminan Keamanan</h5>
              <ul className="space-y-3">
                <li className="flex items-start text-xs text-slate-400">
                  <i className="fas fa-check-circle text-green-500 mr-3 mt-0.5"></i>
                  <span>Login Moonton Berupa Email Sepaket</span>
                </li>
                <li className="flex items-start text-xs text-slate-400">
                  <i className="fas fa-check-circle text-green-500 mr-3 mt-0.5"></i>
                  <span>Anti-Hackback Guarantee</span>
                </li>
                <li className="flex items-start text-xs text-slate-400">
                  <i className="fas fa-check-circle text-green-500 mr-3 mt-0.5"></i>
                  <span>Verifikasi Identitas Penjual Terverifikasi</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountDetail;
