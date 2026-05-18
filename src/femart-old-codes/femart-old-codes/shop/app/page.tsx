// Server Component wrapper — safe for Cloudflare Worker SSR.
import HomeClient from "./home-client";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return <HomeClient />;
}
