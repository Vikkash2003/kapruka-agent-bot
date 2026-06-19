"use client";

// components/product/ProductCardRow.tsx
import type { Product } from "@/types/state";
import ProductCard from "./ProductCard";

const MAX_VISIBLE = 6;

interface ProductCardRowProps {
  products: Product[];
}

export default function ProductCardRow({ products }: ProductCardRowProps) {
  const visible = products.slice(0, MAX_VISIBLE);
  const extra = products.length - MAX_VISIBLE;

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: "12px",
          overflowX: "auto",
          padding: "4px 4px 8px 4px",
          scrollbarWidth: "thin",
          scrollbarColor: "var(--color-border-subtle) transparent",
        }}
        role="list"
        aria-label="Product results"
      >
        {visible.map((product, index) => (
          <div key={product.id} role="listitem">
            <ProductCard product={product} index={index} />
          </div>
        ))}
      </div>
      {extra > 0 && (
        <a
          href="#more-results"
          style={{
            display: "block",
            marginTop: "4px",
            marginLeft: "4px",
            fontSize: "13px",
            color: "var(--color-text-link)",
            textDecoration: "none",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.textDecoration = "underline";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.textDecoration = "none";
          }}
          aria-label={`See all ${products.length} results`}
        >
          See all {products.length} results →
        </a>
      )}
    </div>
  );
}
