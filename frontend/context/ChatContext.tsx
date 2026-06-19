"use client";

// context/ChatContext.tsx
import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  type ReactNode,
} from "react";
import { generateId } from "@/lib/utils";
import type {
  AppState,
  AppAction,
  Message,
  Product,
  Language,
} from "@/types/state";

// ─────────────────────────────────────────────
// Initial state
// ─────────────────────────────────────────────
const initialState: AppState = {
  messages: [],
  cart: [],
  isTyping: false,
  detectedLanguage: "en",
  sessionId: generateId(),
  isCartOpen: false,
  userAddress: undefined,
};

// ─────────────────────────────────────────────
// Reducer
// ─────────────────────────────────────────────
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "ADD_MESSAGE":
      return { ...state, messages: [...state.messages, action.payload] };

    case "SET_TYPING":
      return { ...state, isTyping: action.payload };

    case "ADD_TO_CART": {
      const existing = state.cart.find(
        (ci) => ci.product.id === action.payload.product.id
      );
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((ci) =>
            ci.product.id === action.payload.product.id
              ? { ...ci, quantity: ci.quantity + action.payload.quantity }
              : ci
          ),
        };
      }
      return {
        ...state,
        cart: [
          ...state.cart,
          { product: action.payload.product, quantity: action.payload.quantity },
        ],
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(
          (ci) => ci.product.id !== action.payload.productId
        ),
      };

    case "UPDATE_QUANTITY":
      return {
        ...state,
        cart: state.cart.map((ci) =>
          ci.product.id === action.payload.productId
            ? { ...ci, quantity: action.payload.quantity }
            : ci
        ),
      };

    case "SET_LANGUAGE":
      return { ...state, detectedLanguage: action.payload };

    case "TOGGLE_CART":
      return { ...state, isCartOpen: !state.isCartOpen };

    case "SET_ADDRESS":
      return { ...state, userAddress: action.payload };

    case "CLEAR_CART":
      return { ...state, cart: [] };

    default:
      return state;
  }
}

// ─────────────────────────────────────────────
// Context type
// ─────────────────────────────────────────────
interface ChatContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addUserMessage: (text: string) => Message;
  addNainaMessage: (
    text: string,
    extra?: Partial<
      Pick<
        Message,
        "type" | "products" | "orderStatus" | "pastOrders" | "suggestedChips"
      >
    >
  ) => Message;
  addToCart: (product: Product) => void;
  cartTotal: number;
  cartItemCount: number;
  checkoutLabel: string;
}

// ─────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────
const ChatContext = createContext<ChatContextValue | undefined>(undefined);

// ─────────────────────────────────────────────
// Provider
// ─────────────────────────────────────────────
export function ChatProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addUserMessage = useCallback(
    (text: string): Message => {
      const msg: Message = {
        id: generateId(),
        sender: "user",
        type: "text",
        text,
        timestamp: new Date(),
        language: state.detectedLanguage,
      };
      dispatch({ type: "ADD_MESSAGE", payload: msg });
      return msg;
    },
    [state.detectedLanguage]
  );

  const addNainaMessage = useCallback(
    (
      text: string,
      extra?: Partial<
        Pick<
          Message,
          | "type"
          | "products"
          | "orderStatus"
          | "pastOrders"
          | "suggestedChips"
        >
      >
    ): Message => {
      const msg: Message = {
        id: generateId(),
        sender: "naina",
        type: extra?.type ?? "text",
        text,
        products: extra?.products,
        orderStatus: extra?.orderStatus,
        pastOrders: extra?.pastOrders,
        suggestedChips: extra?.suggestedChips,
        timestamp: new Date(),
        language: state.detectedLanguage,
      };
      dispatch({ type: "ADD_MESSAGE", payload: msg });
      return msg;
    },
    [state.detectedLanguage]
  );

  const addToCart = useCallback(
    (product: Product) => {
      dispatch({ type: "ADD_TO_CART", payload: { product, quantity: 1 } });
    },
    []
  );

  const cartTotal = state.cart.reduce(
    (sum, ci) => sum + ci.product.price * ci.quantity,
    0
  );

  const cartItemCount = state.cart.reduce((sum, ci) => sum + ci.quantity, 0);

  const checkoutLabelMap: Record<Language, string> = {
    en: "Get it Delivered →",
    si: "ලබා ගන්න →",
    ta: "பெறுங்கள் →",
    singlish: "Get it Delivered →",
  };
  const checkoutLabel = checkoutLabelMap[state.detectedLanguage];

  return (
    <ChatContext.Provider
      value={{
        state,
        dispatch,
        addUserMessage,
        addNainaMessage,
        addToCart,
        cartTotal,
        cartItemCount,
        checkoutLabel,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

// ─────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────
export function useChat(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return ctx;
}
