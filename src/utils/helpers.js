import { shopInfo } from "../data/shopInfo";

export function formatPrice(price) {
  if (price === null || price === undefined || Number.isNaN(Number(price))) {
    return "Price on Enquiry";
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(price));
}

export function getDiscountPercent(price, originalPrice) {
  if (
    price == null ||
    originalPrice == null ||
    Number(originalPrice) <= Number(price) ||
    Number(originalPrice) <= 0
  ) {
    return null;
  }
  return Math.round(((Number(originalPrice) - Number(price)) / Number(originalPrice)) * 100);
}

export function getWhatsAppUrl(productName = "", customMessage = "") {
  const raw = (shopInfo.whatsapp || "").replace(/\D/g, "");
  if (!raw) return null;

  const message =
    customMessage ||
    (productName
      ? `Hello ${shopInfo.name},\n\nI am interested in ${productName}.\n\nPlease share the product details and availability.`
      : `Hello ${shopInfo.name},\n\nI would like to enquire about your products.`);

  return `https://wa.me/${raw}?text=${encodeURIComponent(message)}`;
}

export function getCategoryProductCount(categoryName, productsList) {
  return productsList.filter(
    (p) => p.category.toLowerCase() === categoryName.toLowerCase()
  ).length;
}
