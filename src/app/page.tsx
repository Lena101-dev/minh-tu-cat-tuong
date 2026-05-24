import { HomeLayoutA } from "@/components/home/HomeLayoutA";
import { HomeLayoutB } from "@/components/home/HomeLayoutB";

/**
 * Active home layout — switch between "a" and "b" while previewing.
 * After the client picks a layout, delete the unused component and this constant.
 */
const ACTIVE_LAYOUT: "a" | "b" = "a";

export default function HomePage() {
  return ACTIVE_LAYOUT === "a" ? <HomeLayoutA /> : <HomeLayoutB />;
}
