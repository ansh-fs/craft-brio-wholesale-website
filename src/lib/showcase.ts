// Real Craft Brio pieces (from the brand's Instagram) used as a visual showcase
// until the catalogue is imported.
import lamp from "@/assets/brass-shanai-lamp.jpg.asset.json";
import basketLid from "@/assets/wire-basket-wood-lid.jpg.asset.json";
import organizer from "@/assets/two-tier-vanity-organizer.jpg.asset.json";
import vase from "@/assets/fluted-aluminium-vase.jpg.asset.json";
import dispenser from "@/assets/rose-gold-soap-dispenser.jpg.asset.json";
import mirrorTray from "@/assets/mirror-tray-candles.jpg.asset.json";
import filigree from "@/assets/filigree-gold-tray.jpg.asset.json";
import silverBowls from "@/assets/silver-casting-bowls.jpg.asset.json";
import fruitTier from "@/assets/two-tier-fruit-basket.jpg.asset.json";
import wireBasket from "@/assets/gold-wire-fruit-basket.jpg.asset.json";

export type ShowcaseItem = { name: string; material: string; img: string };

export const SHOWCASE = {
  basketLid: { name: "Wire Storage Basket with Wooden Lid", material: "Gold wire · Wood", img: basketLid.url },
  organizer: { name: "2-Tier Vanity Organizer", material: "Gold metal · Wood", img: organizer.url },
  lamp: { name: "Pure Brass Shanai Lamp", material: "Brass", img: lamp.url },
  vase: { name: "Aluminium Casting Flower Vase", material: "Cast aluminium · Silver", img: vase.url },
  dispenser: { name: "Wall Soap Dispenser", material: "Stainless steel · Rose gold", img: dispenser.url },
  mirrorTray: { name: "Mirror Tray with Handle", material: "Gold metal · Mirror glass", img: mirrorTray.url },
  filigree: { name: "Filigree Mirror Tray", material: "Gold metal · Mirror glass", img: filigree.url },
  silverBowls: { name: "Silver Finish Decorative Bowls", material: "Metal · Silver", img: silverBowls.url },
  fruitTier: { name: "2-Tier Fruit Basket", material: "Gold wire · Wood", img: fruitTier.url },
  wireBasket: { name: "Gold Wire Fruit Basket", material: "Gold wire", img: wireBasket.url },
} satisfies Record<string, ShowcaseItem>;

export const COLLECTIONS: Array<{ title: string; blurb: string; cover: ShowcaseItem; items: ShowcaseItem[] }> = [
  {
    title: "Kitchen & Storage",
    blurb: "Wire baskets, fruit stands and lidded storage.",
    cover: SHOWCASE.basketLid,
    items: [SHOWCASE.basketLid, SHOWCASE.fruitTier, SHOWCASE.wireBasket],
  },
  {
    title: "Trays & Vanity",
    blurb: "Mirror trays and tiered organisers.",
    cover: SHOWCASE.filigree,
    items: [SHOWCASE.filigree, SHOWCASE.mirrorTray, SHOWCASE.organizer],
  },
  {
    title: "Vases & Décor",
    blurb: "Cast aluminium vases and decorative bowls.",
    cover: SHOWCASE.vase,
    items: [SHOWCASE.vase, SHOWCASE.silverBowls],
  },
  {
    title: "Brass & Bath",
    blurb: "Brass lamps and bath accessories.",
    cover: SHOWCASE.lamp,
    items: [SHOWCASE.lamp, SHOWCASE.dispenser],
  },
];

export const ALL_SHOWCASE: ShowcaseItem[] = Object.values(SHOWCASE);

export const FINISH_SWATCHES = [
  { name: "Gold", className: "bg-swatch-gold" },
  { name: "Rose gold", className: "bg-swatch-rose" },
  { name: "Silver", className: "bg-swatch-silver" },
  { name: "Black", className: "bg-swatch-black" },
];
