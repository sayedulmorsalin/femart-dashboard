import { Metadata } from "next";
import { headers } from "next/headers";
import ProductDetailsClient from "./product-details-client";

// Runtime handled by @opennextjs/cloudflare Workers adapter (nodejs_compat)
import { fetchProductById } from "@/lib/api/products";
import { fetchBootstrap } from "@/lib/api/bootstrap";
import { extractTenantSlug } from "@/lib/shop/subdomain";
import { getMediaUrl } from "@/lib/utils";

// ─── Dynamic Metadata for Social Sharing ───────────────────────────────
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id: productId } = await params;

  // 1. Resolve shop context for the server using request headers
  const headerList = await headers();
  const host = headerList.get("host") || "";
  const tenantSlug = extractTenantSlug(host);

  const shopData = await fetchBootstrap(tenantSlug);
  const product = await fetchProductById(shopData?.config?.shopId || null, productId);
  // console.log(product);
  if (!product) {
    return { title: "Product Not Found" };
  }

  const title = `${product.title} | ${shopData?.config?.shopName || "Femart"}`;
  const description = product.description;
  const image = getMediaUrl(product.images[0]);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: image }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductDetailsClient productId={id} />;
}
