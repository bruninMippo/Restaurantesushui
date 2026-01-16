
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'sushi' | 'sashimi' | 'temaki' | 'entradas' | 'bebidas' | 'chef-special';
  image: string;
  tags?: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Reservation {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
}
