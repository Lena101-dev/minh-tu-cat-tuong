import { getHomeLayoutAData } from "@/lib/home-layout-a-data";
import { HomeLayoutB } from "./HomeLayoutB";

/**
 * Server Renderer cho Home Layout B.
 *
 * Khi có data riêng cho Layout B, thay getHomeLayoutAData()
 * bằng getHomeLayoutBData() — page.tsx không cần đổi gì.
 */
export async function HomeLayoutBRenderer() {
  const data = await getHomeLayoutAData();
  return <HomeLayoutB data={data} />;
}
