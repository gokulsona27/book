export type BookCategory =
  | 'All Volumes'
  | 'Fiction'
  | 'Architecture'
  | 'Natural History'
  | 'Philosophy'
  | 'Essays';

export type SortOption = 'curated' | 'price-asc' | 'price-desc' | 'newest';

export type EditionFormat = 'Cloth Hardcover' | 'Signed Slipcase' | 'Collector Leather';

export type CoverMotif =
  | 'astrolabe'
  | 'arch'
  | 'botanical'
  | 'crescent'
  | 'compass'
  | 'sunburst'
  | 'column'
  | 'laurel'
  | 'lattice'
  | 'prism';

export interface EditionOption {
  format: EditionFormat;
  price: number;
  stock: number;
  note: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  category: Exclude<BookCategory, 'All Volumes'>;
  year: number;
  editionNote: string;
  featured: boolean;
  spotlight?: boolean;
  imageUrl?: string;
  coverColor: string;
  foilColor: string;
  motif: CoverMotif;
  spineRoman: string;
  isbn: string;
  pages: number;
  dimensions: string;
  paper: string;
  binding: string;
  language: string;
  origin: string;
  synopsis: string;
  excerpt: {
    chapter: string;
    paragraphs: string[];
  };
  tableOfContents: string[];
  editions: EditionOption[];
}

export interface CartItem {
  bookId: string;
  format: EditionFormat;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: Array<{
    bookId: string;
    title: string;
    author: string;
    format: EditionFormat;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  discount: number;
  giftWrapFee: number;
  shippingFee: number;
  total: number;
  giftNote?: string;
  promoApplied?: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    paymentMethod: 'Card' | 'Cash on Delivery';
  };
}

export interface ConsignmentSubmission {
  id: string;
  submittedAt: string;
  title: string;
  author: string;
  year: string;
  condition: 'Fine' | 'Near Fine' | 'Very Good' | 'Good';
  askingPrice: number;
  sellerName: string;
  sellerEmail: string;
  notes: string;
  status: 'Under Review';
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
}
