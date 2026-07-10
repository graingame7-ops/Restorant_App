export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'restaurant' | 'kasap';
  subCategory: string;
  imagePlaceholder: string;
  weightOptions?: { label: string; ratio: number }[];
  removableIngredients?: string[];
};

export const products: Product[] = [
  // Restaurant Products
  {
    id: 'burger-1',
    name: 'Antigravity Özel Burger',
    description: '150g sulu wagyu köftesi, karamelize soğan, cheddar peyniri ve özel trüf mayonez ile.',
    price: 350,
    category: 'restaurant',
    subCategory: 'EKMEK ARASI YİYECEKLER',
    imagePlaceholder: '🍔',
    removableIngredients: ['Karamelize Soğan', 'Cheddar Peyniri', 'Trüf Mayonez']
  },
  {
    id: 'burger-2',
    name: 'Klasik Double Cheeseburger',
    description: 'İki adet 100g köfte, çifte cheddar, taze marul, domates ve turşu.',
    price: 380,
    category: 'restaurant',
    subCategory: 'EKMEK ARASI YİYECEKLER',
    imagePlaceholder: '🍔',
    removableIngredients: ['Marul', 'Domates', 'Turşu', 'Cheddar']
  },
  {
    id: 'burger-3',
    name: 'Acılı BBQ Burger',
    description: '150g köfte, jalapeño biberi, barbekü sos, çıtır soğan halkaları.',
    price: 360,
    category: 'restaurant',
    subCategory: 'EKMEK ARASI YİYECEKLER',
    imagePlaceholder: '🌶️',
    removableIngredients: ['Jalapeño', 'Çıtır Soğan', 'Barbekü Sos']
  },
  {
    id: 'side-1',
    name: 'Parmesanlı Çıtır Patates',
    description: 'İnce kesim çıtır patates kızartması, taze parmesan rendesi ve frenk soğanı ile.',
    price: 120,
    category: 'restaurant',
    subCategory: 'ÇITIR VE SOĞUK ÜRÜNLER',
    imagePlaceholder: '🍟',
    removableIngredients: ['Parmesan', 'Frenk Soğanı']
  },

  // Kasap Products
  {
    id: 'kasap-1',
    name: 'Dana Antrikot',
    description: '28 gün dry-aged dinlendirilmiş, mermer dokulu birinci sınıf dana antrikot.',
    price: 1250,
    category: 'kasap',
    subCategory: 'ÇİĞ ÜRÜNLER',
    imagePlaceholder: '🥩',
    weightOptions: [
      { label: '250g', ratio: 0.25 },
      { label: '500g', ratio: 0.5 },
      { label: '1 Kg', ratio: 1 }
    ]
  },
  {
    id: 'kasap-2',
    name: 'Kasap Sucuk',
    description: 'Yüzde yüz dana etinden, özel baharat karışımıyla hazırlanmış ev yapımı kasap sucuk.',
    price: 900, // Price for 1 kg
    category: 'kasap',
    subCategory: 'ÇORBA-KAHVALTI VE ŞARKÜTERİ',
    imagePlaceholder: '🌭',
    weightOptions: [
      { label: '250g', ratio: 0.25 },
      { label: '500g', ratio: 0.5 },
      { label: '1 Kg', ratio: 1 }
    ]
  },
  {
    id: 'kasap-3',
    name: 'Kuzu Pirzola',
    description: 'Balıkesir yöresi taze kuzu pirzola.',
    price: 1400,
    category: 'kasap',
    subCategory: 'ÇİĞ ÜRÜNLER',
    imagePlaceholder: '🍖',
    weightOptions: [
      { label: '250g', ratio: 0.25 },
      { label: '500g', ratio: 0.5 },
      { label: '1 Kg', ratio: 1 }
    ]
  },
  {
    id: 'kasap-4',
    name: 'Kasap Köfte',
    description: 'Günlük taze çekilmiş, az baharatlı klasik kasap köftesi.',
    price: 850,
    category: 'kasap',
    subCategory: 'ÇİĞ ÜRÜNLER',
    imagePlaceholder: '🧆',
    weightOptions: [
      { label: '250g', ratio: 0.25 },
      { label: '500g', ratio: 0.5 },
      { label: '1 Kg', ratio: 1 }
    ]
  },
];
