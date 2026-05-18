import ViewAllClient from "./view-all-client";

// Runtime handled by @opennextjs/cloudflare Workers adapter (nodejs_compat)

export default async function ViewAllPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  return <ViewAllClient type={type} />;
}