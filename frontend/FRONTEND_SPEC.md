# Kapruka "Naina" AI Shopping Agent — Frontend Specification

> **Purpose of this document:** Hand this file directly to an AI code generator (Cursor, GitHub Copilot, v0, Claude, etc.) to produce production-ready frontend code. Every section is written as a precise instruction, not a suggestion.

---

## 1. Project Identity

| Field | Value |
|---|---|
| App Name | Naina — Kapruka Shopping Agent |
| Platform | Web (Next.js 14 App Router + TypeScript) |
| Styling | Tailwind CSS v3 + CSS custom properties |
| Animation | Framer Motion v11 |
| Icons | Lucide React |
| Fonts | `Sora` (display/headings) + `Inter` (body/chat) — both via Google Fonts |
| Layout | Full-screen, no scroll, single-page app shell |
| Primary Language | English UI shell; chat content is multilingual |

---

## 2. Design Tokens

Define these as CSS custom properties in `globals.css`. Every color, radius, and shadow in the app must reference these variables — never use raw hex values in component files.

```css
:root {
  /* Brand Palette */
  --color-brand-primary: #E63946;      /* Kapruka red — CTAs, active states */
  --color-brand-secondary: #F4A261;    /* Warm amber — highlights, badges */
  --color-brand-accent: #2EC4B6;       /* Teal — success states, confirmed tags */

  /* Surface Colors */
  --color-bg-base: #0F0F12;            /* Near-black app background */
  --color-bg-surface: #1A1A22;         /* Card / panel background */
  --color-bg-elevated: #242430;        /* Hover states, dropdowns */
  --color-bg-user-bubble: #E63946;     /* User chat bubble */
  --color-bg-naina-bubble: #242430;    /* Naina chat bubble */

  /* Text Colors */
  --color-text-primary: #F0EFF4;       /* Main text on dark bg */
  --color-text-secondary: #9998A8;     /* Muted labels, timestamps */
  --color-text-inverse: #FFFFFF;       /* Text on colored backgrounds */
  --color-text-link: #F4A261;          /* Inline links */

  /* Border & Divider */
  --color-border-subtle: #2A2A38;
  --color-border-active: #E63946;

  /* Status Colors */
  --color-success: #2EC4B6;
  --color-warning: #F4A261;
  --color-error: #E63946;

  /* Shadows */
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.4);
  --shadow-elevated: 0 8px 40px rgba(0, 0, 0, 0.6);

  /* Radii */
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-pill: 999px;

  /* Spacing scale (use as multiples of 4px) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
}
```

---

## 3. App Shell Layout

The entire app is one full-screen layout with **no page scrolling**. All scrolling happens only inside the chat message area.

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER BAR (fixed, 64px tall)                                  │
│  [Naina avatar + name + status dot]        [Cart icon] [Menu]   │
├──────────────────────────────────┬──────────────────────────────┤
│                                  │                              │
│   CHAT TIMELINE                  │   CART SIDEBAR               │
│   (scrollable, fills height)     │   (320px wide, fixed)        │
│                                  │   Hidden on mobile           │
│                                  │   Slide-in drawer on mobile  │
│                                  │                              │
├──────────────────────────────────┴──────────────────────────────┤
│  INPUT BAR (fixed bottom, 72px tall)                            │
│  [Mic] [Text field — full width]              [Send button]     │
└─────────────────────────────────────────────────────────────────┘
```

### Layout Implementation Rules

- Root element: `height: 100dvh; overflow: hidden; display: flex; flex-direction: column`
- Header: `position: fixed; top: 0; width: 100%; z-index: 50; height: 64px`
- Chat timeline: `flex: 1; overflow-y: auto; padding-top: 64px; padding-bottom: 72px`
- Input bar: `position: fixed; bottom: 0; width: 100%; height: 72px; z-index: 50`
- Cart sidebar: `position: fixed; right: 0; top: 64px; bottom: 72px; width: 320px` (desktop only)
- On desktop (≥1024px): chat timeline has `padding-right: 320px` to avoid overlap with cart sidebar
- On mobile (<1024px): cart sidebar becomes a bottom drawer triggered by cart icon tap

---

## 4. Component Specifications

### 4.1 Header Bar (`<HeaderBar />`)

**Layout:** Flex row, `justify-between`, `align-center`, `px-6`, height 64px, background `var(--color-bg-surface)`, border-bottom `1px solid var(--color-border-subtle)`.

**Left section:**
- Circular avatar image (36px × 36px), rounded-full, border `2px solid var(--color-brand-primary)`
- Agent name "Naina" in `Sora` font, 16px, semibold, `var(--color-text-primary)`
- Below name: status indicator — green pulsing dot (8px) + text "Online" in 11px, `var(--color-success)`
- The green dot should have a CSS `pulse` animation (scale 1 → 1.4 → 1, repeat infinite, 2s)

**Right section:**
- Cart icon button (Lucide `ShoppingCart`): 24px icon, `var(--color-text-secondary)`, shows red badge with item count when cart has items. Badge: 18px circle, `var(--color-brand-primary)`, white text, 10px font, positioned top-right of icon
- Menu icon button (Lucide `MoreVertical`): 24px, `var(--color-text-secondary)` (reserved for future settings)

---

### 4.2 Chat Timeline (`<ChatTimeline />`)

**Container:** Full-height scrollable div. `overflow-y: auto`. Custom scrollbar: 4px wide, track `transparent`, thumb `var(--color-border-subtle)`, thumb hover `var(--color-text-secondary)`.

**Auto-scroll behavior:** Whenever a new message is added, smoothly scroll to the bottom. Use `useEffect` with `scrollIntoView({ behavior: 'smooth' })` on a ref attached to a sentinel div at the bottom of the message list.

**Date separator:** When messages span multiple days (or at session start), show a centered pill: `var(--color-bg-elevated)`, `var(--color-text-secondary)` 11px text, `var(--radius-pill)`, `px-3 py-1`. Example text: "Today" or "Yesterday".

**Empty state (first load):** Show a centered welcome card (see Section 4.6).

**Message spacing:** `gap: 12px` between all message blocks. Group consecutive messages from the same sender with reduced gap (4px between consecutive bubbles).

---

### 4.3 Chat Bubble (`<ChatBubble />`)

Two variants: `sender: "user"` and `sender: "naina"`.

**User bubble:**
- Aligned right (`justify-end`)
- Background: `var(--color-bg-user-bubble)`
- Text: `var(--color-text-inverse)`, 14px, `Inter`
- Border radius: `var(--radius-md) var(--radius-md) 4px var(--radius-md)` (sharp bottom-right corner)
- Max width: 72% of timeline width
- Padding: 12px 16px

**Naina bubble:**
- Aligned left (`justify-start`)
- Background: `var(--color-bg-naina-bubble)`
- Text: `var(--color-text-primary)`, 14px, `Inter`
- Border radius: `var(--radius-md) var(--radius-md) var(--radius-md) 4px` (sharp bottom-left corner)
- Max width: 80% of timeline width
- Padding: 12px 16px
- Naina's messages include a small 28px avatar to the left of the bubble

**Timestamp:** Below each bubble, right-aligned for user, left-aligned for Naina. 11px, `var(--color-text-secondary)`. Format: "2:34 PM". Hidden until bubble is hovered.

**Framer Motion entrance animation:**
- User bubble: `initial: { opacity: 0, x: 20 }` → `animate: { opacity: 1, x: 0 }`, duration 0.2s, ease "easeOut"
- Naina bubble: `initial: { opacity: 0, x: -20 }` → `animate: { opacity: 1, x: 0 }`, duration 0.2s, ease "easeOut"

---

### 4.4 Typing Indicator (`<TypingIndicator />`)

Shown as a Naina bubble while agent is processing. Contains three dots animating in sequence (staggered bounce up/down). Use Framer Motion stagger: each dot has `y: [0, -6, 0]`, duration 0.5s, repeat infinite, delays of 0s, 0.15s, 0.3s. Dot size: 6px circle, `var(--color-text-secondary)`.

---

### 4.5 Product Card (`<ProductCard />`)

This is rendered **inside the chat timeline** as a special message type, not in a sidebar. When Naina returns product results, she renders a horizontal scrollable row of ProductCards inside her message bubble area.

**Card dimensions:** 200px wide × 280px tall. Fixed size — do not stretch.

**Card structure (top to bottom):**
1. **Image area** (120px tall): `object-fit: cover`, `border-radius: var(--radius-md) var(--radius-md) 0 0`, background `var(--color-bg-elevated)` as placeholder. Lazy-load images.
2. **Content area** (padding 12px):
   - Product name: 13px, semibold, `var(--color-text-primary)`, max 2 lines, `overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2`
   - Price: 15px, bold, `var(--color-brand-secondary)`. Format: "LKR 1,450"
   - Star rating: If available — row of 5 stars (Lucide `Star`), filled stars in `var(--color-brand-secondary)`, 12px each, + count "(24)" in 11px `var(--color-text-secondary)`
3. **Action row** (padding 0 12px 12px):
   - "Add to Cart" button: full width, 32px tall, `var(--color-brand-primary)` background, white text, 12px, `var(--radius-sm)`, `font-weight: 600`. On click: optimistic update — button text changes to "Added ✓" and turns `var(--color-success)` for 1.5s then resets
   - "View" link: below button, centered, 11px, `var(--color-text-link)`, no underline, underline on hover

**Card container (horizontal scroll row):**
- Wrapping div: `display: flex; gap: 12px; overflow-x: auto; padding: 4px 4px 8px 4px`
- Custom scrollbar: 3px, same style as chat timeline
- Max 6 cards in one result set. If more, show a "See all X results →" text link at the end

**Framer Motion:** Cards stagger in from bottom: `initial: { opacity: 0, y: 16 }` → `animate: { opacity: 1, y: 0 }`, stagger delay 0.08s per card.

---

### 4.6 Welcome Card (`<WelcomeCard />`)

Shown centered in the chat timeline when no messages exist yet.

**Layout:** Centered column, `max-width: 360px`, auto margins.

**Content:**
- Large Naina avatar (72px), centered, with pulsing ring animation
- Heading: "Hey, I'm Naina! 👋" — `Sora` font, 22px, bold, `var(--color-text-primary)`, centered
- Subtext: "Your Kapruka shopping buddy. Tell me what you're looking for — in English, Sinhala, or Singlish!" — 14px, `var(--color-text-secondary)`, centered, line-height 1.6
- Suggestion chips row (see Section 4.7) — pre-populated with 4 default options

---

### 4.7 Suggestion Chips (`<SuggestionChip />`)

Horizontally scrollable row of tappable chips. Shown:
- On the Welcome Card (static suggestions)
- After certain Naina responses as contextual follow-ups

**Chip style:** `height: 34px`, `padding: 0 14px`, `border-radius: var(--radius-pill)`, `border: 1px solid var(--color-border-subtle)`, background `var(--color-bg-elevated)`, text `var(--color-text-primary)`, 13px, `Inter`. On hover: border `var(--color-brand-primary)`, text `var(--color-brand-primary)`. On click: chip sends its text as a user message automatically.

**Default suggestion chip labels:**
- "🛒 Shop Groceries"
- "🎁 Find a Gift"
- "📦 Track my Order"
- "🔁 Reorder Last Items"

---

### 4.8 Order Tracking Timeline (`<OrderTimeline />`)

Rendered inside a Naina bubble as a special message type.

**Layout:** Vertical stepper, full-width of bubble, padding 16px.

**Stages (always 5, in order):**
1. Order Confirmed
2. Being Packed
3. Dispatched
4. Out for Delivery
5. Delivered

**Stage item layout:**
- Left column: 28px circle icon — filled `var(--color-brand-primary)` for completed stages, filled `var(--color-brand-secondary)` with pulse animation for current stage, outline `var(--color-border-subtle)` for future stages
- Connecting vertical line between circles: 2px, `var(--color-brand-primary)` for completed segments, `var(--color-border-subtle)` for future segments
- Right column: stage name (14px, semibold) + optional sub-label (12px, `var(--color-text-secondary)`, e.g., "June 18, 2:30 PM")

**Header above stepper:** Order number in 13px `var(--color-text-secondary)` + estimated delivery date in 14px bold `var(--color-brand-accent)`.

---

### 4.9 Cart Sidebar (`<CartSidebar />`)

**Desktop:** Fixed right panel, 320px wide, `top: 64px`, `bottom: 72px`, background `var(--color-bg-surface)`, `border-left: 1px solid var(--color-border-subtle)`, `overflow-y: auto`.

**Mobile:** Bottom drawer, slides up from bottom, full width, max-height 75dvh, `border-radius: var(--radius-lg) var(--radius-lg) 0 0`, backdrop overlay `rgba(0,0,0,0.6)`. Triggered by cart icon in header.

**Sidebar header:** "My Cart" in 16px Sora bold + item count badge. Close button (mobile only) top-right.

**Cart item row:**
- Thumbnail 48px × 48px, `border-radius: var(--radius-sm)`, `object-fit: cover`
- Product name: 13px, 2 lines max
- Price: 13px bold `var(--color-brand-secondary)`
- Quantity controls: Minus button (−) | count | Plus button (+), each 28px, `var(--color-bg-elevated)`, `var(--radius-sm)`. Minus button turns to trash icon (Lucide `Trash2`) when quantity is 1 — tapping it removes the item with a slide-out animation
- Framer Motion `AnimatePresence` on cart items: items slide in from right on add, slide out to right on remove

**Cart summary (pinned to bottom of sidebar):**
- Subtotal row: label + LKR amount, 14px
- Divider line
- Delivery info: 13px `var(--color-text-secondary)` "Calculated at checkout"
- Checkout CTA button: Full width, 48px, `var(--color-brand-primary)`, rounded `var(--radius-md)`, text "Get it Delivered →", 15px bold white. Disabled + grayed out when cart is empty.

---

### 4.10 Input Bar (`<InputBar />`)

Fixed to bottom of screen. Background `var(--color-bg-surface)`, `border-top: 1px solid var(--color-border-subtle)`, height 72px, `padding: 0 16px`, flex row, `align-items: center`, `gap: 10px`.

**Mic button (left):** 40px circle, `var(--color-bg-elevated)`, Lucide `Mic` icon 18px `var(--color-text-secondary)`. On active recording: background `var(--color-brand-primary)`, icon white, pulsing ring animation.

**Text input (center, flex: 1):**
- Height 44px, `border-radius: var(--radius-pill)`, background `var(--color-bg-elevated)`, `border: 1px solid var(--color-border-subtle)`
- Focus: border `var(--color-brand-primary)`, no box-shadow
- Placeholder text: `"Type or say something... (English, Sinhala, Singlish)"`, 13px, `var(--color-text-secondary)`
- Text: 14px, `var(--color-text-primary)`, `font-family: Inter`
- Padding: `0 16px`
- On input with content: show a small "×" clear button inside the input on the right (absolute positioned)
- `onKeyDown`: Enter key (without Shift) triggers send

**Send button (right):** 44px circle, `var(--color-brand-primary)`, Lucide `Send` icon 18px white, rotated 45°. Disabled (opacity 0.4) when input is empty. On hover: scale 1.05. On click: scale 0.95 (tap feedback).

**URL detection notice:** If user pastes a URL starting with `amazon.` or `ebay.`, show a pill notification that animates in above the input bar: background `var(--color-brand-secondary)` with opacity 0.15, border `var(--color-brand-secondary)`, text "🌍 Amazon link detected — I'll calculate the Sri Lanka price!", 12px, `var(--radius-pill)`, `padding: 6px 14px`. Auto-dismiss after 3 seconds.

---

## 5. State Management

Use React Context + `useReducer`. Define a single `AppState` type and a `ChatContext` provider wrapping the entire app.

```typescript
// types/state.ts

export type Language = "en" | "si" | "ta" | "singlish";

export type MessageType =
  | "text"
  | "product_results"
  | "order_status"
  | "quick_reorder"
  | "typing";

export interface Message {
  id: string;                        // uuid
  sender: "user" | "naina";
  type: MessageType;
  text?: string;                     // for type: "text"
  products?: Product[];              // for type: "product_results"
  orderStatus?: OrderStatus;         // for type: "order_status"
  pastOrders?: PastOrder[];          // for type: "quick_reorder"
  timestamp: Date;
  language?: Language;
}

export interface Product {
  id: string;
  name: string;
  price: number;                     // in LKR
  imageUrl: string;
  rating?: number;                   // 0–5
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

export interface AppState {
  messages: Message[];
  cart: CartItem[];
  isTyping: boolean;                 // controls TypingIndicator visibility
  detectedLanguage: Language;
  sessionId: string;
  isCartOpen: boolean;               // mobile cart drawer state
  userAddress?: string;              // partial address collected conversationally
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
```

---

## 6. API Integration Layer

Create a `lib/api.ts` file. The frontend sends all messages to one backend endpoint.

```typescript
// lib/api.ts

export interface ChatRequest {
  message: string;
  sessionId: string;
  history: { role: "user" | "assistant"; content: string }[];
  language?: string;
}

export interface ChatResponse {
  message: string;
  messageType: "text" | "product_results" | "order_status" | "quick_reorder";
  products?: Product[];
  orderStatus?: OrderStatus;
  pastOrders?: PastOrder[];
  detectedLanguage: "en" | "si" | "ta" | "singlish";
  suggestedChips?: string[];         // contextual suggestion chips for this response
}

export async function sendMessage(req: ChatRequest): Promise<ChatResponse> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!res.ok) throw new Error("Chat API error");
  return res.json();
}
```

**Loading / error handling rules:**
- On send: immediately add user message to state, set `isTyping: true`, show TypingIndicator
- On response: set `isTyping: false`, add Naina's message to state
- On error: set `isTyping: false`, add a Naina text message: "Aiyo, something went wrong! Try again machan 😅"
- Never show raw error messages or stack traces to the user

---

## 7. Routing & File Structure

```
/app
  layout.tsx              ← Root layout: fonts, global CSS, ChatProvider
  page.tsx                ← Renders <AppShell />

/components
  /layout
    AppShell.tsx          ← Header + ChatTimeline + InputBar + CartSidebar
    HeaderBar.tsx
    CartSidebar.tsx
    InputBar.tsx

  /chat
    ChatTimeline.tsx
    ChatBubble.tsx
    TypingIndicator.tsx
    WelcomeCard.tsx
    SuggestionChip.tsx

  /product
    ProductCard.tsx
    ProductCardRow.tsx    ← Wraps horizontal scroll row of ProductCards

  /order
    OrderTimeline.tsx

/context
  ChatContext.tsx         ← AppState, AppAction, reducer, provider, useChat hook

/types
  state.ts                ← All TypeScript types (as defined in Section 5)

/lib
  api.ts                  ← sendMessage function (as defined in Section 6)
  utils.ts                ← formatPrice(n), formatTime(date), generateId()

/app/api/chat
  route.ts                ← Next.js API route (backend handler placeholder)

/public
  naina-avatar.png        ← Agent avatar image
```

---

## 8. Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| < 640px (mobile) | Cart sidebar hidden. Cart icon opens bottom drawer. Suggestion chips scroll horizontally. Product card row scrolls horizontally. Input bar full width. |
| 640px–1023px (tablet) | Same as mobile for cart sidebar. Chat timeline uses full width. |
| ≥ 1024px (desktop) | Cart sidebar visible as fixed right panel. Chat timeline has right padding of 320px. |

---

## 9. Accessibility Requirements

- All interactive elements must have `aria-label` attributes
- `role="log"` and `aria-live="polite"` on the chat timeline container so screen readers announce new messages
- Cart item remove/quantity buttons need descriptive `aria-label` e.g., `"Remove Parippu from cart"`
- Focus trap inside mobile cart drawer when open
- All color contrast ratios must meet WCAG AA (4.5:1 for text)
- Respect `prefers-reduced-motion`: disable Framer Motion animations when this media query is true. Use `useReducedMotion()` from Framer Motion

---

## 10. Performance Rules

- Lazy-load product images with `loading="lazy"` and explicit `width`/`height`
- Memoize `ProductCard` with `React.memo` to prevent re-renders on cart state changes
- Virtualize the chat timeline if message count exceeds 100 (use `react-virtual` or `@tanstack/react-virtual`)
- Debounce input field changes by 150ms before triggering any preview logic
- Keep `ChatContext` state updates atomic — never batch unrelated state into one dispatch

---

## 11. Animations Summary

| Element | Animation | Library |
|---|---|---|
| Chat bubbles | Slide in from sender side, fade | Framer Motion |
| Typing indicator dots | Staggered bounce | Framer Motion |
| Product cards | Staggered slide up | Framer Motion |
| Cart item add | Slide in from right | Framer Motion AnimatePresence |
| Cart item remove | Slide out to right | Framer Motion AnimatePresence |
| Mobile cart drawer | Slide up from bottom | Framer Motion |
| URL detection notice | Fade + slide up, auto-dismiss | Framer Motion |
| Header status dot | CSS pulse (scale keyframe) | CSS |
| Mic recording | CSS pulsing ring | CSS |
| Send button | Scale tap feedback | Framer Motion whileTap |

---

## 12. Localization & Language Display

- Store `detectedLanguage` in AppState
- The UI chrome (header, cart labels, CTA button text) stays in English at all times
- Only chat bubble content changes language based on what Naina returns from the API
- The checkout CTA button text changes based on language: `en` → "Get it Delivered →" | `si` → "ලබා ගන්න →" | `ta` → "பெறுங்கள் →"
- Format all prices as: `LKR ${number.toLocaleString('en-LK')}` — example: "LKR 1,450"
- Format timestamps using `toLocaleTimeString('en-LK', { hour: '2-digit', minute: '2-digit' })`
