// types/state.ts

export type Language = "en" | "si" | "ta" | "singlish";

export type MessageType =
  | "text"
  | "product_results"
  | "order_status"
  | "quick_reorder"
  | "typing";

export interface Product {
  id: string;
  name: string;
  price: number; // in LKR
  imageUrl: string;
  rating?: number; // 0–5
  reviewCount?: number;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderStatus {
  orderId: string;
  currentStage: 0 | 1 | 2 | 3 | 4; // index into 5-stage array
  estimatedDelivery: string;
  stages: {
    label: string;
    completedAt?: string;
  }[];
}

export interface PastOrder {
  orderId: string;
  items: CartItem[];
  date: string;
  total: number;
}

export interface Message {
  id: string; // uuid
  sender: "user" | "naina";
  type: MessageType;
  text?: string; // for type: "text"
  products?: Product[]; // for type: "product_results"
  orderStatus?: OrderStatus; // for type: "order_status"
  pastOrders?: PastOrder[]; // for type: "quick_reorder"
  suggestedChips?: string[]; // contextual chips after Naina response
  timestamp: Date;
  language?: Language;
}

export interface AppState {
  messages: Message[];
  cart: CartItem[];
  isTyping: boolean; // controls TypingIndicator visibility
  detectedLanguage: Language;
  sessionId: string;
  isCartOpen: boolean; // mobile cart drawer state
  userAddress?: string; // partial address collected conversationally
}

export type AppAction =
  | { type: "ADD_MESSAGE"; payload: Message }
  | { type: "SET_TYPING"; payload: boolean }
  | { type: "ADD_TO_CART"; payload: { product: Product; quantity: number } }
  | { type: "REMOVE_FROM_CART"; payload: { productId: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; quantity: number } }
  | { type: "SET_LANGUAGE"; payload: Language }
  | { type: "TOGGLE_CART" }
  | { type: "SET_ADDRESS"; payload: string }
  | { type: "CLEAR_CART" };
