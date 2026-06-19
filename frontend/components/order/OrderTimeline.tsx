"use client";

// components/order/OrderTimeline.tsx
import type { OrderStatus } from "@/types/state";

const STAGE_LABELS = [
  "Order Confirmed",
  "Being Packed",
  "Dispatched",
  "Out for Delivery",
  "Delivered",
];

interface OrderTimelineProps {
  orderStatus: OrderStatus;
}

export default function OrderTimeline({ orderStatus }: OrderTimelineProps) {
  const { orderId, currentStage, estimatedDelivery, stages } = orderStatus;

  return (
    <div
      style={{ padding: "16px 0" }}
      role="region"
      aria-label={`Order tracking for order ${orderId}`}
    >
      {/* Header */}
      <div style={{ marginBottom: "16px" }}>
        <p
          style={{
            fontSize: "13px",
            color: "var(--color-text-secondary)",
            marginBottom: "4px",
          }}
        >
          Order #{orderId}
        </p>
        <p
          style={{
            fontSize: "14px",
            fontWeight: 700,
            color: "var(--color-brand-accent)",
          }}
        >
          Est. Delivery: {estimatedDelivery}
        </p>
      </div>

      {/* Stepper */}
      <ol
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexDirection: "column",
          gap: "0",
        }}
        aria-label="Order stages"
      >
        {STAGE_LABELS.map((label, i) => {
          const isCompleted = i < currentStage;
          const isCurrent = i === currentStage;
          const isFuture = i > currentStage;
          const stageInfo = stages[i];

          return (
            <li
              key={label}
              aria-label={`${label}: ${isCompleted ? "completed" : isCurrent ? "current" : "pending"}`}
              style={{ display: "flex", gap: "12px", alignItems: "stretch" }}
            >
              {/* Left column: circle + connector line */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: "28px",
                  flexShrink: 0,
                }}
              >
                {/* Circle */}
                <div
                  className={isCurrent ? "animate-stage-pulse" : ""}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: isCompleted
                      ? "var(--color-brand-primary)"
                      : isCurrent
                      ? "var(--color-brand-secondary)"
                      : "transparent",
                    border: isFuture
                      ? "2px solid var(--color-border-subtle)"
                      : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    zIndex: 1,
                    position: "relative",
                  }}
                >
                  {isCompleted && (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 7L5.5 10L11.5 4"
                        stroke="#fff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {isCurrent && (
                    <div
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: "#fff",
                      }}
                    />
                  )}
                </div>

                {/* Connector line (not after last item) */}
                {i < STAGE_LABELS.length - 1 && (
                  <div
                    style={{
                      width: "2px",
                      flex: 1,
                      background:
                        i < currentStage
                          ? "var(--color-brand-primary)"
                          : "var(--color-border-subtle)",
                      marginTop: "2px",
                      minHeight: "20px",
                    }}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Right column: label + timestamp */}
              <div
                style={{
                  paddingBottom: i < STAGE_LABELS.length - 1 ? "16px" : "0",
                  paddingTop: "4px",
                }}
              >
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: isFuture
                      ? "var(--color-text-secondary)"
                      : "var(--color-text-primary)",
                    margin: 0,
                    lineHeight: 1.3,
                  }}
                >
                  {label}
                </p>
                {stageInfo?.completedAt && (
                  <p
                    style={{
                      fontSize: "12px",
                      color: "var(--color-text-secondary)",
                      marginTop: "2px",
                    }}
                  >
                    {stageInfo.completedAt}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
