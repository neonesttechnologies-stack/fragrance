
export type ProductCategory = 'Men' | 'Women' | 'Unisex';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  isNew?: boolean;
  isSale?: boolean;
  category: ProductCategory;
}

export interface ProposalSection {
  title: string;
  content: string[];
}

export interface StrategicPlan {
  summary: string;
  sections: ProposalSection[];
  estimatedTimeline: string;
  budgetRange: string;
}

export enum ViewState {
  HOME = 'HOME',
  PROPOSAL = 'PROPOSAL'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}
