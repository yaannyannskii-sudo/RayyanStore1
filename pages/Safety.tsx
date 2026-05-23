
import React from 'react';

const Safety: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-white mb-4">Panduan Keamanan <span className="gradient-text">RayyanStore</span></h1>
        <p className="text-slate-400 text-lg">Keamanan transaksi Anda adalah prioritas nomor satu kami.</p>
      </div>

      <div className="space-y-8">
        <div className="glass p-8 rounded-2xl border-l-4 border-l-blue-500">
          <div className="flex items-start space-x-6">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <i className="fas fa-shield-halved text-2xl text-blue-500"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Sistem Rekening Bersama (Escrow)</h2>
              <p className="text-slate-400 leading-relaxed">
                Setiap transaksi di RayyanStore menggunakan sistem penengah. Pembeli membayar ke pihak RayyanStore, dan dana baru akan diteruskan ke penjual setelah pembeli mengonfirmasi bahwa data akun telah diterima dan aman.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass p-6 rounded-2xl space-y-4">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <i className="fas fa-user-check text-green-500"></i>
            </div>
            <h3 className="text-lg font-bold text-white">Verifikasi Penjual</h3>
            <p className="text-slate-400 text-sm">
              Semua penjual dengan badge "Verified" telah melalui proses verifikasi identitas (KYC) yang ketat untuk mencegah penipuan.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl space-y-4">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <i className="fas fa-lock text-purple-500"></i>
            </div>
            <h3 className="text-lg font-bold text-white">Data Aman 100%</h3>
            <p className="text-slate-400 text-sm">
              Kami memastikan semua tautan pihak ketiga pada akun (Facebook, Google, dll) telah dilepas sebelum transaksi dianggap selesai.
            </p>
          </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center">
            <i className="fas fa-clipboard-list mr-3 text-blue-500"></i> Aturan Jual Beli
          </h2>
          <div className="space-y-4">
            {[
              "Dilarang melakukan transaksi di luar platform (Direct TF).",
              "Penjual wajib menyertakan bukti screenshot skin & rank terbaru.",
              "Akun yang dijual dilarang sedang dalam masa 'banned' atau 'shadow banned'.",
              "Pembeli wajib mengubah semua data keamanan akun setelah menerima data.",
              "Garansi hack-back berlaku selama 30 hari sejak transaksi selesai."
            ].map((rule, i) => (
              <div key={i} className="flex items-center space-x-3 text-slate-300">
                <div className="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center text-[10px] font-bold text-blue-500">
                  {i + 1}
                </div>
                <p className="text-sm">{rule}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Safety;
