#!/usr/bin/env node
/**
 * Genera src/demo/catalog.json: el catálogo que usa la demo pública (sin backend).
 * Lee las mismas fuentes que la migración V002: scripts/catalog/catalog.json,
 * assets/products/processed.json y assets/models/manifest.json.
 *
 * Uso: node scripts/build-demo-data.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const FRONTEND = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO = path.resolve(FRONTEND, "..");
const read = (...p) => JSON.parse(readFileSync(path.join(REPO, ...p), "utf8"));

const catalog = read("scripts", "catalog", "catalog.json");
const processed = read("assets", "products", "processed.json");
const models = read("assets", "models", "manifest.json").models ?? {};
const brands = Object.fromEntries(catalog.brands.map((b) => [b.code, b]));
const SIZES = [36, 37, 38, 39, 40, 41, 42, 43, 44];

const finalPrice = (price, pct) => (pct > 0 ? Math.floor((price * (100 - pct)) / 10000) * 100 : price);
const careFor = (upper = "") =>
  /gamuza/i.test(upper)
    ? ["Cepillo para gamuza en seco", "Evitar el agua y el calor directo"]
    : /lona/i.test(upper)
      ? ["Lavar a mano con jabón neutro", "Secar a la sombra"]
      : ["Limpiar con paño húmedo", "No usar lavadora"];

const products = catalog.products.map((p, i) => {
  const img = processed[p.slug] ?? { ready: false, files: [] };
  const model = models[p.slug];
  const fin = finalPrice(p.originalPriceCop, p.discountPercent);
  const brand = brands[p.brand];
  const specs = p.specs ?? {};
  return {
    id: `00000000-0000-4000-8000-0000000001${String(i).padStart(2, "0")}`,
    slug: p.slug,
    name: p.name,
    brand: brand.name,
    brandSlug: brand.slug,
    modelCode: p.modelCode,
    category: "SNEAKERS",
    silhouette: p.silhouette,
    colorway: p.colorway,
    shortDescription: p.shortDescription,
    description: p.description,
    badge: p.badge ?? null,
    originalPriceCop: p.originalPriceCop,
    discountPercent: p.discountPercent,
    discountPriceCop: p.discountPercent > 0 ? fin : null,
    finalPriceCop: fin,
    hasDiscount: p.discountPercent > 0,
    images: {
      basePath: `/assets/products/${p.slug}/`,
      files: img.ready ? img.files : [],
      aspect: "4/5",
      ready: Boolean(img.ready && img.files?.length),
    },
    availableSizes: SIZES,
    styleTags: p.styleTags,
    model3dReady: model?.status === "validado",
    model3dUrl: model?.url ?? `/assets/models/${p.slug}.glb`,
    isActive: true,
    materialSpecs: {
      ...specs,
      care: careFor(specs.upper),
      palette: p.palette,
      hotspots: [
        { id: "upper", label: specs.upper, position: [0.02, 0.06, 0.05], normal: [0, 0, 1] },
        { id: "midsole", label: specs.midsole, position: [-0.09, 0.015, 0.04], normal: [0, 0, 1] },
        { id: "outsole", label: specs.outsole, position: [0, -0.01, 0], normal: [0, -1, 0] },
      ],
    },
    variants: SIZES.map((s, k) => ({
      id: `${p.slug}-${s}`,
      sku: `${p.modelCode}-${s}`,
      sizeEu: s,
      stock: (i + k) % 7 === 0 ? 0 : 3 + ((i + k) % 4),
      inStock: (i + k) % 7 !== 0,
    })),
  };
});

const out = {
  tenant: {
    id: catalog.tenantId,
    slug: "key-street",
    name: "Key Street",
    whatsappPhone: "573176576059",
    currency: "COP",
    locale: "es-CO",
    branding: { promoBar: "Envío express gratis a toda Colombia por compras superiores a $300.000 COP" },
    settings: { ragTopK: 6, freeShippingFromCop: 300000 },
  },
  brands: catalog.brands.map((b) => ({ slug: b.slug, name: b.name })),
  products,
};

const target = path.join(FRONTEND, "src", "demo", "catalog.json");
writeFileSync(target, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Demo: ${products.length} productos -> ${path.relative(FRONTEND, target)}`);
