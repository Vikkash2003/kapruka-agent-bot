"use client";

// components/layout/CartSidebar.tsx
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { X, Trash2, Plus, Minus } from "lucide-react";
import { useChat } from "@/context/ChatContext";
import { formatPrice } from "@/lib/utils";

interface CartSidebarProps {
  isMobile: boolean;
}

export default function CartSidebar({ isMobile }: CartSidebarProps) {
  const { state, dispatch, cartTotal, cartItemCount, checkoutLabel } =
    useChat();
  const shouldReduceMotion = useReducedMotion();

  const handleClose = () => dispatch({ type: "TOGGLE_CART" });

  const drawerVariants: Variants = {
    hidden: { y: "100%" },
    visible: { y: 0, transition: { type: "spring" as const, damping: 30, stiffness: 300 } },
    exit: { y: "100%", transition: { duration: 0.2 } },
  };

  const cartItemVariants: Variants = {
    hidden: { x: 60, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: "spring" as const, damping: 25 } },
    exit: { x: 60, opacity: 0, transition: { duration: 0.2 } },
  };

  const sidebarContent = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 20px",
          borderBottom: "1px solid var(--color-border-subtle)",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "16px",
              fontWeight: 700,
              color: "var(--color-text-primary)",
            }}
          >
            My Cart
          </span>
          {cartItemCount > 0 && (
            <span
              style={{
                background: "var(--color-brand-primary)",
                color: "#fff",
                fontSize: "11px",
                fontWeight: 700,
                padding: "2px 7px",
                borderRadius: "var(--radius-pill)",
              }}
            >
              {cartItemCount}
            </span>
          )}
        </div>
        {isMobile && (
          <button
            onClick={handleClose}
            aria-label="Close cart"
            style={{
              background: "var(--color-bg-elevated)",
              border: "none",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-text-secondary)",
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Items list */}
      <div
        style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}
        role="list"
        aria-label="Cart items"
      >
        {state.cart.length === 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              gap: "12px",
              color: "var(--color-text-secondary)",
              padding: "32px 16px",
            }}
          >
            <span style={{ fontSize: "40px" }}>🛒</span>
            <p style={{ fontSize: "14px", textAlign: "center" }}>
              Your cart is empty. Ask Naina to find something!
            </p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {state.cart.map((ci) => (
              <motion.div
                key={ci.product.id}
                role="listitem"
                variants={shouldReduceMotion ? {} : cartItemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                  padding: "12px 0",
                  borderBottom: "1px solid var(--color-border-subtle)",
                }}
              >
                {/* Thumbnail */}
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "var(--radius-sm)",
                    overflow: "hidden",
                    flexShrink: 0,
                    background: "var(--color-bg-elevated)",
                  }}
                >
                  <Image
                    src={ci.product.imageUrl}
                    alt={ci.product.name}
                    width={48}
                    height={48}
                    style={{ objectFit: "cover", width: "100%", height: "100%" }}
                    loading="lazy"
                  />
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "var(--color-text-primary)",
                      lineHeight: 1.4,
                      marginBottom: "4px",
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {ci.product.name}
                  </p>
                  <p
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "var(--color-brand-secondary)",
                    }}
                  >
                    {formatPrice(ci.product.price * ci.quantity)}
                  </p>
                </div>

                {/* Quantity controls */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    flexShrink: 0,
                  }}
                >
                  <button
                    onClick={() => {
                      if (ci.quantity <= 1) {
                        dispatch({
                          type: "REMOVE_FROM_CART",
                          payload: { productId: ci.product.id },
                        });
                      } else {
                        dispatch({
                          type: "UPDATE_QUANTITY",
                          payload: {
                            productId: ci.product.id,
                            quantity: ci.quantity - 1,
                          },
                        });
                      }
                    }}
                    aria-label={
                      ci.quantity <= 1
                        ? `Remove ${ci.product.name} from cart`
                        : `Decrease quantity of ${ci.product.name}`
                    }
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--color-bg-elevated)",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color:
                        ci.quantity <= 1
                          ? "var(--color-error)"
                          : "var(--color-text-primary)",
                      transition: "background 0.15s",
                    }}
                  >
                    {ci.quantity <= 1 ? <Trash2 size={12} /> : <Minus size={12} />}
                  </button>
                  <span
                    style={{
                      minWidth: "20px",
                      textAlign: "center",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {ci.quantity}
                  </span>
                  <button
                    onClick={() =>
                      dispatch({
                        type: "UPDATE_QUANTITY",
                        payload: {
                          productId: ci.product.id,
                          quantity: ci.quantity + 1,
                        },
                      })
                    }
                    aria-label={`Increase quantity of ${ci.product.name}`}
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--color-bg-elevated)",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--color-text-primary)",
                      transition: "background 0.15s",
                    }}
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Summary */}
      <div
        style={{
          borderTop: "1px solid var(--color-border-subtle)",
          padding: "16px",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
          }}
        >
          <span style={{ fontSize: "14px", color: "var(--color-text-primary)" }}>
            Subtotal
          </span>
          <span
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--color-text-primary)",
            }}
          >
            {formatPrice(cartTotal)}
          </span>
        </div>
        <p
          style={{
            fontSize: "13px",
            color: "var(--color-text-secondary)",
            marginBottom: "12px",
          }}
        >
          Delivery calculated at checkout
        </p>
        <button
          disabled={state.cart.length === 0}
          aria-label="Proceed to checkout"
          style={{
            width: "100%",
            height: "48px",
            background:
              state.cart.length === 0
                ? "var(--color-bg-elevated)"
                : "var(--color-brand-primary)",
            color:
              state.cart.length === 0
                ? "var(--color-text-secondary)"
                : "#fff",
            border: "none",
            borderRadius: "var(--radius-md)",
            fontSize: "15px",
            fontWeight: 700,
            cursor: state.cart.length === 0 ? "not-allowed" : "pointer",
            opacity: state.cart.length === 0 ? 0.5 : 1,
            transition: "opacity 0.15s, background 0.15s",
          }}
        >
          {checkoutLabel}
        </button>
      </div>
    </div>
  );

  // Desktop: fixed sidebar
  if (!isMobile) {
    return (
      <aside
        aria-label="Shopping cart"
        style={{
          position: "fixed",
          right: 0,
          top: "64px",
          bottom: "72px",
          width: "320px",
          background: "var(--color-bg-surface)",
          borderLeft: "1px solid var(--color-border-subtle)",
          overflowY: "auto",
          zIndex: 40,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {sidebarContent}
      </aside>
    );
  }

  // Mobile: bottom drawer with overlay
  return (
    <AnimatePresence>
      {state.isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
              zIndex: 60,
            }}
            aria-hidden="true"
          />
          {/* Drawer */}
          <motion.div
            key="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            variants={shouldReduceMotion ? {} : drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              maxHeight: "75dvh",
              background: "var(--color-bg-surface)",
              borderRadius:
                "var(--radius-lg) var(--radius-lg) 0 0",
              zIndex: 70,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {sidebarContent}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
