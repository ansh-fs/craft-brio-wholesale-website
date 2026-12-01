const LOW_QUALITY_IMAGE_URLS = new Set([
  "/__l5e/assets-v1/39303746-b94d-40f2-9001-d288a1054e8a/compact-metal-wire-kitchen-basket-43-0.jpg",
  "/__l5e/assets-v1/0ec1b0db-9c00-4f1a-9605-cd6588c457a1/gold-wire-napkin-cutlery-caddy-54-0.jpg",
  "/__l5e/assets-v1/adcd54a3-6b1e-45e6-8757-c69462dc4ec9/handcrafted-brass-decor-piece-28-0.jpg",
  "/__l5e/assets-v1/bc6d9004-8290-4702-a05f-0cd8142ba9e3/multi-arm-brass-tabletop-candelabra-53-0.jpg",
  "/__l5e/assets-v1/d97f6f00-5474-4bb1-8147-7d3c82c6fa99/round-metal-wire-fruit-bowl-with-feet-52-0.jpg",
  "/__l5e/assets-v1/2a21ae84-9a36-43d3-aecf-1f2890cd91de/square-metal-2-tier-pastry-stand-51-0.jpg",
]);

export function filterDisplayableProductImages(images: string[]) {
  return images.filter((image) => !LOW_QUALITY_IMAGE_URLS.has(image));
}

export function hasDisplayableProductImage(images: string[]) {
  return filterDisplayableProductImages(images).length > 0;
}

export function filterProductsWithDisplayableImages<T extends { image_urls?: string[] | null }>(products: T[]) {
  return products.filter((product) => hasDisplayableProductImage(product.image_urls ?? []));
}