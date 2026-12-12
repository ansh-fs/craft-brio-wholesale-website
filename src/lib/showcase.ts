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
import angularCoffeeTable from "@/assets/round-wood-coffee-table-angular-base.jpg.asset.json";
import wedgeSideTable from "@/assets/round-wood-side-table-wedge-base.jpg.asset.json";
import turnedPedestalRoom from "@/assets/round-wood-side-table-turned-pedestal-room.jpg.asset.json";
import turnedPedestalStudio from "@/assets/round-wood-side-table-turned-pedestal-studio.jpg.asset.json";
import roundedTopCoffeeTable from "@/assets/oval-wood-coffee-table-four-legs.jpg.asset.json";
import sculpturalSideTable from "@/assets/round-wood-side-table-sculptural-base.jpg.asset.json";
import turnedLegSideTable from "@/assets/round-wood-side-table-turned-leg-detail.jpg.asset.json";
import nestedSideTables from "@/assets/nested-round-wood-side-tables.jpg.asset.json";
import brownSculpturalTable from "@/assets/round-wood-side-table-sculptural-base-brown.jpg.asset.json";
import loopBaseSideTable from "@/assets/round-wood-side-table-loop-base.jpg.asset.json";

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
  angularCoffeeTable: { name: "Round Wooden Coffee Table with Angular Base", material: "Wood", img: angularCoffeeTable.url },
  wedgeSideTable: { name: "Round Wooden Side Table with Wedge Legs", material: "Wood", img: wedgeSideTable.url },
  turnedPedestalRoom: { name: "Round Wooden Side Table with Turned Pedestal", material: "Wood", img: turnedPedestalRoom.url },
  turnedPedestalStudio: { name: "Wooden Pedestal Side Table", material: "Wood", img: turnedPedestalStudio.url },
  roundedTopCoffeeTable: { name: "Wooden Coffee Table with Rounded Top", material: "Wood", img: roundedTopCoffeeTable.url },
  sculpturalSideTable: { name: "Round Wooden Side Table with Sculptural Base", material: "Wood", img: sculpturalSideTable.url },
  turnedLegSideTable: { name: "Round Wooden Side Table with Turned Legs", material: "Wood", img: turnedLegSideTable.url },
  nestedSideTables: { name: "Nested Round Wooden Side Tables", material: "Wood", img: nestedSideTables.url },
  brownSculpturalTable: { name: "Brown Wooden Side Table with Sculptural Base", material: "Wood", img: brownSculpturalTable.url },
  loopBaseSideTable: { name: "Round Wooden Side Table with Loop Base", material: "Wood", img: loopBaseSideTable.url },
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
  {
    title: "Wooden Furniture",
    blurb: "Side tables, coffee tables and nesting designs.",
    cover: SHOWCASE.angularCoffeeTable,
    items: [
      SHOWCASE.angularCoffeeTable,
      SHOWCASE.wedgeSideTable,
      SHOWCASE.turnedPedestalRoom,
      SHOWCASE.turnedPedestalStudio,
      SHOWCASE.roundedTopCoffeeTable,
      SHOWCASE.sculpturalSideTable,
      SHOWCASE.turnedLegSideTable,
      SHOWCASE.nestedSideTables,
      SHOWCASE.brownSculpturalTable,
      SHOWCASE.loopBaseSideTable,
    ],
  },
];

export const ALL_SHOWCASE: ShowcaseItem[] = Object.values(SHOWCASE);

export const FINISH_SWATCHES = [
  { name: "Gold", className: "bg-swatch-gold" },
  { name: "Rose gold", className: "bg-swatch-rose" },
  { name: "Silver", className: "bg-swatch-silver" },
  { name: "Black", className: "bg-swatch-black" },
];
