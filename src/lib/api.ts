import { catalogItems, listingIssues, activityFeeds } from "@/data/catalog";
import { allOrders, disputesData, claimsData } from "@/data/orders";
import { wfsInventoryRows, shippingPlans } from "@/data/fulfillment";
import { statementsData, transactionsData } from "@/data/payments";
import {
  departmentSales,
  itemReviewsData,
  appListingsData,
} from "@/data/analytics_growth";

const delay = (ms = 350) => new Promise((res) => setTimeout(res, ms));

export async function getCatalogItems() {
  await delay(300);
  return catalogItems;
}

export async function getCatalogItemBySku(sku: string) {
  await delay(250);
  return catalogItems.find((i) => i.sku === sku) ?? null;
}

export async function getListingIssues() {
  await delay(300);
  return listingIssues;
}

export async function getActivityFeeds() {
  await delay(300);
  return activityFeeds;
}

export async function getOrders() {
  await delay(350);
  return allOrders;
}

export async function getOrderByPo(po: string) {
  await delay(250);
  return allOrders.find((o) => o.poNumber === po) ?? null;
}

export async function getDisputes() {
  await delay(300);
  return disputesData;
}

export async function getClaims() {
  await delay(300);
  return claimsData;
}

export async function getWfsInventory() {
  await delay(300);
  return wfsInventoryRows;
}

export async function getShippingPlans() {
  await delay(300);
  return shippingPlans;
}

export async function getStatements() {
  await delay(550);
  return statementsData;
}

export async function getTransactions() {
  await delay(300);
  return transactionsData;
}

export async function getDepartmentSales() {
  await delay(300);
  return departmentSales;
}

export async function getItemReviews() {
  await delay(300);
  return itemReviewsData;
}

export async function getAppListings() {
  await delay(300);
  return appListingsData;
}
