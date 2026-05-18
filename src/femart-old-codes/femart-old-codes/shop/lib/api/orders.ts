// ─── Orders API Client (Worker/D1) ─────────────────────────────────────
// Handles order creation and tracking.
// In production, this calls the Cloudflare Worker which writes to D1.

// Real API base URL (Cloudflare Worker - D1 Backend)
const RAW_API_BASE = process.env.NEXT_PUBLIC_D1_API_BASE || "";
const API_BASE = RAW_API_BASE.startsWith("http") 
  ? RAW_API_BASE 
  : `https://${RAW_API_BASE}`;

export interface OrderPayload {
  shopId: string | null;
  userId: string | null;
  customerDetails: {
    name: string;
    phone: string;
    zila: string;
    thana: string;
    address: string;
    email: string | null;
  };
  items: Array<{
    productId: string;
    title: string;
    price: number;
    quantity: number;
    selectedColor: string | null;
    image: string;
  }>;
  paymentMethod: string;
  subtotal: number;
  deliveryCharge: number;
  total: number;
}

/**
 * Places an order via the Worker API.
 */
export async function placeOrder(payload: OrderPayload): Promise<{ orderId: string }> {
  const res = await fetch(`${API_BASE}/api/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to place order: ${res.status}`);
  }

  return res.json();
}
