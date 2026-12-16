import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const routes = [
  "/login",
  "/home",
  "/catalog",
  "/catalog/unpublished",
  "/catalog/pending-review",
  "/catalog/media-library",
  "/catalog/activity-feed",
  "/catalog/gtin-exemptions",
  "/pricing",
  "/orders",
  "/orders/returns",
  "/orders/adjustments",
  "/orders/disputes",
  "/orders/claims",
  "/fulfillment",
  "/fulfillment/inventory",
  "/fulfillment/shipping-plans",
  "/fulfillment/appointments",
  "/fulfillment/removal-orders",
  "/fulfillment/reports",
  "/fulfillment/multichannel",
  "/payments",
  "/performance/ratings-reviews",
  "/analytics",
  "/analytics/search-insights",
  "/growth",
  "/growth/assortment",
  "/growth/exclusive-programs",
  "/growth/listing-quality",
  "/growth/pro-seller",
  "/growth/review-accelerator",
  "/growth/brand-manager",
  "/advertising",
  "/apps",
  "/apps/connected",
  "/settings/account/personal-info",
];

async function main() {
  const outDir = path.join(process.cwd(), "snapshots");
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const baseUrl = process.env.BASE_URL || "http://localhost:3000";

  for (const route of routes) {
    const url = `${baseUrl}${route}`;
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForTimeout(700);
    const filename = route.replace(/^\//, "").replace(/\//g, "_") || "root";
    await page.screenshot({ path: path.join(outDir, `${filename}.png`) });
    console.log(`Captured ${filename}.png`);
  }

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
