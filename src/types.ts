export type GenZStyle = 'Streetwear' | 'Y2K' | 'Thrift/Vintage' | 'Gorpcore' | 'Minimalist' | 'Coquette' | 'Indie/Grunge';

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  outfitSize?: string;
  stylePurchased?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  numReviews: number;
  style: GenZStyle;
  origin: 'Lokal' | 'Luar Negeri';
  image: string;
  categories: string[];
  isFlashSale: boolean;
  originalPrice?: number;
  stock: number;
  seller: string;
  sellerRating: number;
  reviews: Review[];
  colors: string[];
  sizes: string[];
  fashionStatus?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface FeedComment {
  id: string;
  username: string;
  text: string;
  time: string;
}

export interface FeedPost {
  id: string;
  username: string;
  userAvatar: string;
  image: string;
  caption: string;
  likes: number;
  likedByUser: boolean;
  comments: FeedComment[];
  products: Product[];
  style: GenZStyle;
  time: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'Dikemas' | 'Dikirim' | 'Selesai';
  shippingAddress: string;
  paymentMethod: string;
  resiNumber: string;
  selectedBank?: string;
  accountNo?: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'stylist';
  text: string;
  time: string;
  recommendedProductIds?: string[];
}

export interface StyleQuizResult {
  primaryStyle: GenZStyle;
  matchPercentage: number;
  description: string;
  vibes: string[];
}

export interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  discountType: 'fixed' | 'percentage' | 'free_shipping';
  discountValue: number;
  minSpend: number;
  applicableStyle?: GenZStyle;
  isClaimed: boolean;
}
