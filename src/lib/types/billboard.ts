export interface Billboard {
  id: string;
  title: string;
  description: string;
  city: string;
  location: string;
  size: string;
  type: 'static' | 'digital' | 'LED';
  price: number;
  available: boolean;
  image: string;
}

