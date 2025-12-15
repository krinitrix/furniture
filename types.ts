export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  isNew?: boolean;
}

export interface DesignAdvice {
  colorPalette: string[];
  suggestedItems: string[];
  stylingTip: string;
  moodDescription: string;
}

export interface Review {
  id: number;
  name: string;
  text: string;
  rating: number;
}
