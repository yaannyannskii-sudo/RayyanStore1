
import React, { useState } from 'react';
import { MLRank, SkinCounts } from '../types';
import { getAccountValuation } from '../services/geminiService';

const SellAccount: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [evaluation, setEvaluation] = useState<{ estimatedPrice: number; reasoning: string } | null>(null);
  const [formData, setFormData] = useState({
    rank: MLRank.LEGEND,
    level: 30,
    skins: { legends: 0, epic: 0, elite: 0, basic: 0 } as SkinCounts,
    description: ''
  });

  const handleEvaluate = async () => {
    setLoading(true);
    const result = await getAccountValuation(formData.rank, formData.skins, formData.level);
    setEvaluation(result);
    setLoading(false);
  };

  const formatIDR = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Jual Akun MLBB</h1>
        <p className="text-slate-400">Isi detail akunmu dan dapatkan estimasi harga AI secara gratis.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-2xl border border-slate-800 space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-400 uppercase mb-2">Rank Terakhir</label>
            <select 
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.rank}
              onChange={(e) => setFormData({...formData, rank: e.target.value as MLRank})}
            >
              {Object.values(MLRank).map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-400 uppercase mb-2">Level Akun</label>
            <input 
              type="number" 
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.level}
              onChange={(e) => setFormData({...formData, level: Number(e.target.value)})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Skin Legends</label>
              <input 
                type="number" 
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2 text-white outline-none"
                value={formData.skins.legends}
                onChange={(e) => setFormData({...formData, skins: {...formData.skins, legends: Number(e.target.value)}})}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Skin Epic</label>
              <input 
                type="number" 
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2 text-white outline-none"
                value={formData.skins.epic}
                onChange={(e) => setFormData({...formData, skins: {...formData.skins, epic: Number(e.target.value)}})}
              />
            </div>
          </div>

          <button 
            onClick={handleEvaluate}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-purple-500/20 transition-all flex items-center justify-center disabled:opacity-50"
          >
            {loading ? (
              <i className="fas fa-circle-notch fa-spin mr-2"></i>
            ) : (
              <i className="fas fa-brain mr-2"></i>
            )}
            Dapatkan Estimasi Harga AI
          </button>
        </div>

        <div className="space-y-6">
          {evaluation ? (
            <div className="bg-gradient-to-br from-slate-900 to-blue-900/20 p-8 rounded-2xl border border-blue-500/30 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-blue-400 font-bold uppercase text-xs mb-4">Hasil Analisis AI</h3>
              <div className="text-4xl font-extrabold text-white mb-6">
                {formatIDR(evaluation.estimatedPrice)}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-8">
                {evaluation.reasoning}
              </p>
              <button className="w-full bg-white text-blue-900 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                Lanjutkan Pasang Iklan
              </button>
            </div>
          ) : (
            <div className="h-full glass flex flex-col items-center justify-center p-12 text-center rounded-2xl border-dashed border-2 border-slate-700">
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-robot text-3xl text-slate-500"></i>
              </div>
              <h3 className="text-white font-bold mb-2">Belum ada estimasi</h3>
              <p className="text-slate-500 text-sm">Isi form di sebelah kiri dan tekan tombol "Estimasi Harga AI" untuk mendapatkan saran harga pasar.</p>
            </div>
          )}

          <div className="p-6 bg-yellow-900/10 border border-yellow-500/20 rounded-2xl">
             <h4 className="text-yellow-500 font-bold text-sm mb-2 flex items-center">
               <i className="fas fa-exclamation-triangle mr-2"></i> Ketentuan Penjual
             </h4>
             <ul className="text-xs text-slate-400 space-y-2 list-disc pl-4">
               <li>Akun wajib memiliki email login yang bisa dipindahkan.</li>
               <li>Dilarang menjual akun hasil curian (phishing).</li>
               <li>Sistem pembayaran menggunakan Rekber (Rekening Bersama).</li>
               <li>Data penjual akan diverifikasi KTP sebelum dana cair.</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellAccount;
