
import { GameAccount, MLRank } from './types';

export const MOCK_ACCOUNTS: GameAccount[] = [
  {
    id: '1',
    sellerName: 'ProPlayer99',
    gameName: 'Mobile Legends',
    level: 75,
    rank: MLRank.MYTHIC_GLORY,
    skins: { legends: 2, epic: 15, elite: 40, basic: 100 },
    price: 1500000,
    isVerified: true,
    imageUrl: 'https://picsum.photos/seed/acc1/800/450',
    description: 'Akun pribadi, Skin Legend Gusion & Alucard. Winrate 65%. Aman 100%.',
    createdAt: '2023-10-25'
  },
  {
    id: '2',
    sellerName: 'SkinHunter',
    gameName: 'Mobile Legends',
    level: 60,
    rank: MLRank.MYTHIC_HONOR,
    skins: { legends: 0, epic: 8, elite: 25, basic: 80 },
    price: 750000,
    isVerified: true,
    imageUrl: 'https://picsum.photos/seed/acc2/800/450',
    description: 'Banyak skin epic limited. Login Moonton sepaket dengan email.',
    createdAt: '2023-10-24'
  },
  {
    id: '3',
    sellerName: 'EpicSlayer',
    gameName: 'Mobile Legends',
    level: 45,
    rank: MLRank.LEGEND,
    skins: { legends: 0, epic: 2, elite: 10, basic: 40 },
    price: 250000,
    isVerified: false,
    imageUrl: 'https://picsum.photos/seed/acc3/800/450',
    description: 'Akun smurf, rank Legend. Cocok untuk push rank.',
    createdAt: '2023-10-23'
  },
  {
    id: '4',
    sellerName: 'ImmortalKing',
    gameName: 'Mobile Legends',
    level: 120,
    rank: MLRank.MYTHIC_IMMORTAL,
    skins: { legends: 5, epic: 50, elite: 100, basic: 200 },
    price: 5500000,
    isVerified: true,
    imageUrl: 'https://picsum.photos/seed/acc4/800/450',
    description: 'Top Global Hero. Full skin collector dan legends. Sultan Only.',
    createdAt: '2023-10-26'
  }
];

export const APP_CREATOR = {
  name: 'Ahmad Rayyan Hafizh',
  class: 'XI TKJ 3'
};
