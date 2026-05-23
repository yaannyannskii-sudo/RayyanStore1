
import React from 'react';
import { GameAccount } from '../types';

interface AccountCardProps {
  account: GameAccount;
  onClick: (id: string) => void;
}

const AccountCard: React.FC<AccountCardProps> = ({ account, onClick }) => {
  const formatIDR = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div 
      onClick={() => onClick(account.id)}
      className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all cursor-pointer shadow-lg hover:shadow-blue-500/10"
    >
      <div className="relative aspect-video">
        <img 
          src={account.imageUrl} 
          alt={account.description} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex space-x-2">
          {account.isVerified && (
            <span className="bg-blue-600/90 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center shadow-lg">
              <i className="fas fa-check-circle mr-1"></i> VERIFIED
            </span>
          )}
          <span className="bg-slate-900/90 text-yellow-400 text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
            LVL {account.level}
          </span>
        </div>
        <div className="absolute bottom-3 right-3">
           <span className="bg-purple-600/90 text-white text-xs font-bold px-3 py-1 rounded-lg">
            {account.rank}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{account.description}</h3>
        <p className="text-slate-400 text-sm mb-4 flex items-center">
          <i className="fas fa-user-circle mr-2 text-slate-500"></i> {account.sellerName}
        </p>
        
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-slate-800/50 p-2 rounded-lg text-center">
            <span className="block text-[10px] text-slate-500 uppercase font-bold">Legend</span>
            <span className="text-white font-bold">{account.skins.legends}</span>
          </div>
          <div className="bg-slate-800/50 p-2 rounded-lg text-center">
            <span className="block text-[10px] text-slate-500 uppercase font-bold">Epic</span>
            <span className="text-white font-bold">{account.skins.epic}</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-slate-800">
          <span className="text-blue-400 font-bold text-lg">{formatIDR(account.price)}</span>
          <button className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1 rounded-md transition-colors">
            Detail
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;
