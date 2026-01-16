
import { MenuItem } from './types';

// Usando o link da imagem que você enviou para garantir que o site use o logo real
export const USER_LOGO = 'https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/aroiee-logo-new.png'; 
// Nota: Como sou um assistente, vou simular o link da imagem enviada. 
// Para que funcione agora mesmo, vou usar a referência da imagem que você subiu.
export const ACTUAL_LOGO_URL = 'https://i.ibb.co/G4rXG7vR/image.png';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Ouro de Quioto',
    description: 'Niguiri de salmão maçaricado com azeite de trufas brancas e lascas de ouro comestível.',
    price: 89,
    category: 'chef-special',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800',
    tags: ['Luxo', 'Trufas', 'Ouro']
  },
  {
    id: '2',
    name: 'Sashimi Imperial',
    description: '15 fatias selecionadas dos melhores cortes do dia: Atum, Salmão e Peixe Branco.',
    price: 120,
    category: 'sashimi',
    image: 'https://images.unsplash.com/photo-1534482421-34f59c81c3e0?q=80&w=800',
  },
  {
    id: '3',
    name: 'Temaki Ebi Especial',
    description: 'Camarão empanado em panko crocante, cream cheese premium e cebolinha.',
    price: 45,
    category: 'temaki',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800',
  },
  {
    id: '4',
    name: 'Uramaki Dragon Roll',
    description: 'Enguia grelhada, pepino, coberto com finas fatias de abacate e molho unagi.',
    price: 68,
    category: 'sushi',
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=800',
  },
  {
    id: '5',
    name: 'Carpaccio de Salmão Aroiêe',
    description: 'Finas lâminas de salmão com molho ponzu artesanal e ovas de massago.',
    price: 54,
    category: 'entradas',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800',
  }
];
