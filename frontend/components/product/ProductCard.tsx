"use client";

// components/product/ProductCard.tsx
import { useState, memo } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { Product } from "@/types/state";
import { formatPrice } from "@/lib/utils";
import { useChat } from "@/context/ChatContext";

interface ProductCardProps {
  product: Product;
  index: number; // for stagger delay
}

function ProductCard({ product, index }: ProductCardProps) {
  const { addToCart } = useChat();
  const shouldReduceMotion = useReducedMotion();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        delay: index * 0.08,
        ease: "easeOut" as const,
      },
    },
  };

  // Render star rating
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={12}
        fill={i < Math.round(rating) ? "var(--color-brand-secondary)" : "none"}
        color={
          i < Math.round(rating)
            ? "var(--color-brand-secondary)"
            : "var(--color-border-subtle)"
        }
        aria-hidden="true"
      />
    ));
  };

  return (
    <motion.article
      variants={shouldReduceMotion ? {} : cardVariants}
      initial="hidden"
      animate="visible"
      aria-label={`${product.name}, ${formatPrice(product.price)}`}
      style={{
        width: "200px",
        minWidth: "200px",
        height: "280px",
        background: "var(--color-bg-surface)",
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--color-border-subtle)",
        boxShadow: "var(--shadow-card)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        flexShrink: 0,
        transition: "box-shadow 0.15s, border-color 0.15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow-elevated)";
        e.currentTarget.style.borderColor = "var(--color-border-active)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow-card)";
        e.currentTarget.style.borderColor = "var(--color-border-subtle)";
      }}
    >
      {/* Image area */}
      <div
        style={{
          height: "120px",
          background: "var(--color-bg-elevated)",
          overflow: "hidden",
          borderRadius:
            "var(--radius-md) var(--radius-md) 0 0",
          position: "relative",
          flexShrink: 0,
        }}
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="200px"
          style={{ objectFit: "cover" }}
          loading="lazy"
        />
      </div>

      {/* Content area */}
      <div
        style={{
          padding: "12px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          gap: "4px",
        }}
      >
        {/* Product name */}
        <p
          style={{
            fontSize: "13px",
            fontWeight: 600,
            color: "var(--color-text-primary)",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            lineHeight: 1.4,
            margin: 0,
          }}
        >
          {product.name}
        </p>

        {/* Price */}
        <p
          style={{
            fontSize: "15px",
            fontWeight: 700,
            color: "var(--color-brand-secondary)",
            margin: 0,
          }}
        >
          {formatPrice(product.price)}
        </p>

        {/* Star rating */}
        {product.rating !== undefined && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "3px",
            }}
            aria-label={`${product.rating} out of 5 stars, ${product.reviewCount ?? 0} reviews`}
          >
            {renderStars(product.rating)}
            {product.reviewCount !== undefined && (
              <span
                style={{
                  fontSize: "11px",
                  color: "var(--color-text-secondary)",
                  marginLeft: "2px",
                }}
              >
                ({product.reviewCount})
              </span>
            )}
          </div>
        )}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Action row */}
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <button
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            style={{
              width: "100%",
              height: "32px",
              background: added
                ? "var(--color-success)"
                : "var(--color-brand-primary)",
              color: "#fff",
              border: "none",
              borderRadius: "var(--radius-sm)",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
          <a
            href={`#product-${product.id}`}
            aria-label={`View details for ${product.name}`}
            style={{
              display: "block",
              textAlign: "center",
              fontSize: "11px",
              color: "var(--color-text-link)",
              textDecoration: "none",
              cursor: "pointer",
              transition: "text-decoration 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.textDecoration = "underline";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.textDecoration = "none";
            }}
          >
            View
          </a>
        </div>
      </div>
    </motion.article>
  );
}

// Memoize to prevent re-renders on cart state changes
export default memo(ProductCard);
