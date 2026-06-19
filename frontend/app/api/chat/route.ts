// app/api/chat/route.ts
import { NextRequest, NextResponse } from "next/server";
import type { ChatRequest, ChatResponse } from "@/lib/api";

/**
 * POST /api/chat
 * Backend handler placeholder. Replace the body of this handler
 * with your real LLM / Kapruka API integration.
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body: ChatRequest = await req.json();
    const { message } = body;

    // ── Placeholder response ────────────────────────────────────────────
    // In production, call your LLM / Kapruka backend here and return a
    // real ChatResponse. The shape below matches the ChatResponse interface.
    // ───────────────────────────────────────────────────────────────────

    // Simple echo + demo data when message contains keywords
    const lowerMsg = message.toLowerCase();

    // Demo: product search
    if (
      lowerMsg.includes("shop") ||
      lowerMsg.includes("find") ||
      lowerMsg.includes("buy") ||
      lowerMsg.includes("product") ||
      lowerMsg.includes("grocery") ||
      lowerMsg.includes("groceries") ||
      lowerMsg.includes("gift")
    ) {
      const response: ChatResponse = {
        message:
          "Here are some products I found for you! 🛍️ Tap 'Add to Cart' to get started.",
        messageType: "product_results",
        products: [
          {
            id: "p1",
            name: "Anchor Full Cream Milk Powder 400g",
            price: 1450,
            imageUrl:
              "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop",
            rating: 4.5,
            reviewCount: 124,
            category: "Dairy",
          },
          {
            id: "p2",
            name: "Milo Energy Drink Powder 400g",
            price: 890,
            imageUrl:
              "https://images.unsplash.com/photo-1526434426615-1abe81efcb0b?w=400&h=300&fit=crop",
            rating: 4.8,
            reviewCount: 246,
            category: "Beverages",
          },
          {
            id: "p3",
            name: "Ceylon Tea Premium Blend 200g",
            price: 650,
            imageUrl:
              "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
            rating: 4.6,
            reviewCount: 89,
            category: "Beverages",
          },
          {
            id: "p4",
            name: "Keells Super Parippu 500g",
            price: 320,
            imageUrl:
              "https://images.unsplash.com/photo-1606787503558-dc3e93be5a54?w=400&h=300&fit=crop",
            rating: 4.3,
            reviewCount: 57,
            category: "Dry Goods",
          },
        ],
        detectedLanguage: "en",
        suggestedChips: [
          "🔍 Show more groceries",
          "🛒 View my cart",
          "💰 Show deals",
        ],
      };
      return NextResponse.json(response);
    }

    // Demo: order tracking
    if (
      lowerMsg.includes("track") ||
      lowerMsg.includes("order") ||
      lowerMsg.includes("delivery") ||
      lowerMsg.includes("where")
    ) {
      const response: ChatResponse = {
        message: "Here's the status of your recent order:",
        messageType: "order_status",
        orderStatus: {
          orderId: "KAP-2024-00842",
          currentStage: 2,
          estimatedDelivery: "June 20, 2026",
          stages: [
            { label: "Order Confirmed", completedAt: "June 18, 10:00 AM" },
            { label: "Being Packed", completedAt: "June 18, 2:30 PM" },
            { label: "Dispatched", completedAt: "June 19, 9:00 AM" },
            { label: "Out for Delivery" },
            { label: "Delivered" },
          ],
        },
        detectedLanguage: "en",
        suggestedChips: ["📞 Contact support", "🔄 Reorder", "🏠 Change address"],
      };
      return NextResponse.json(response);
    }

    // Demo: reorder
    if (lowerMsg.includes("reorder") || lowerMsg.includes("last")) {
      const response: ChatResponse = {
        message:
          "Here are your recent orders. Want me to add any of these to your cart?",
        messageType: "quick_reorder",
        pastOrders: [
          {
            orderId: "KAP-2024-00841",
            date: "June 10, 2026",
            total: 2860,
            items: [
              {
                product: {
                  id: "p1",
                  name: "Anchor Full Cream Milk Powder 400g",
                  price: 1450,
                  imageUrl:
                    "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop",
                  rating: 4.5,
                  reviewCount: 124,
                  category: "Dairy",
                },
                quantity: 2,
              },
            ],
          },
        ],
        detectedLanguage: "en",
        suggestedChips: ["✅ Add all to cart", "🛍️ Shop more"],
      };
      return NextResponse.json(response);
    }

    // Default text response
    const response: ChatResponse = {
      message: `I'm Naina, your Kapruka shopping buddy! 😊 I received your message: "${message}". I can help you shop for groceries, find gifts, track orders, or reorder past items. What would you like to do?`,
      messageType: "text",
      detectedLanguage: "en",
      suggestedChips: [
        "🛒 Shop Groceries",
        "🎁 Find a Gift",
        "📦 Track my Order",
        "🔁 Reorder Last Items",
      ],
    };
    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
