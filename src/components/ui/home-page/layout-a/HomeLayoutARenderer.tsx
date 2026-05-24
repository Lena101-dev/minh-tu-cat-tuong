import { getHomeLayoutAData } from "@/lib/home-layout-a-data";
import { HomeLayoutA } from "./HomeLayoutA";

/**
 * Server Renderer cho Home Layout A.
 *
 * - Tự fetch data (async Server Component).
 * - page.tsx chỉ cần render <HomeLayoutARenderer /> — không cần biết data.
 * - Muốn thêm/bớt section: sửa HomeLayoutA.tsx, không cần đụng page.tsx.
 * - Muốn đổi data source: sửa getHomeLayoutAData(), không cần đụng gì khác.
 */
export async function HomeLayoutARenderer() {
  const data = await getHomeLayoutAData();
  return <HomeLayoutA data={data} />;
}
