
export enum MLRank {
  LEGEND = 'Legend',
  MYTHIC = 'Mythic',
  MYTHIC_HONOR = 'Mythic Honor',
  MYTHIC_GLORY = 'Mythic Glory',
  MYTHIC_IMMORTAL = 'Mythic Immortal'
}

export interface SkinCounts {
  legends: number;
  epic: number;
  elite: number;
  basic: number;
}

export interface GameAccount {
  id: string;
  sellerName: string;
  gameName: string;
  level: number;
  rank: MLRank;
  skins: SkinCounts;
  price: number;
  isVerified: boolean;
  imageUrl: string;
  description: string;
  createdAt: string;
}

export interface FilterState {
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  rank: string;
}
