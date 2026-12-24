// Mock catalogue for the Tidepool Store demo.

export type Category = "Wetsuits" | "Accessories" | "Warm-up" | "Safety";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number; // USD
  colour: string; // swatch for the product art
  tag?: string;
  blurb: string;
};

export const PRODUCTS: Product[] = [
  { id: "p1", name: "Coldwater Shorty 3/2", category: "Wetsuits", price: 189, colour: "#0f3d47", tag: "Bestseller", blurb: "Short-arm suit for 12–16 °C water. Flatlock seams, back zip." },
  { id: "p2", name: "Winter Full Suit 5/4", category: "Wetsuits", price: 329, colour: "#082a31", blurb: "Full suit for winter swims down to 8 °C. Chest zip, sealed seams." },
  { id: "p3", name: "Neoprene Swim Cap", category: "Accessories", price: 29, colour: "#2f6b5f", blurb: "3 mm cap with chin strap. Keeps ears warm on longer swims." },
  { id: "p4", name: "Neoprene Gloves 3 mm", category: "Accessories", price: 39, colour: "#1f4d55", blurb: "Pre-curved fingers so you can still catch water." },
  { id: "p5", name: "Tow Float 20 L", category: "Safety", price: 45, colour: "#f2b705", tag: "Be seen", blurb: "Bright float with a dry bag for keys and phone." },
  { id: "p6", name: "Clip-on Water Thermometer", category: "Safety", price: 19, colour: "#c9dbd5", blurb: "Reads water temperature to 0.1 °C. Clips to your tow float." },
  { id: "p7", name: "Changing Robe", category: "Warm-up", price: 149, colour: "#3a5a52", tag: "New", blurb: "Fleece-lined robe with a waterproof shell for windy beaches." },
  { id: "p8", name: "Wool Beanie", category: "Warm-up", price: 32, colour: "#6b4e3d", blurb: "Merino beanie for the walk back up the beach." },
  { id: "p9", name: "Neoprene Socks", category: "Accessories", price: 35, colour: "#24474f", blurb: "Grippy soles for rocks and shingle entries." },
];

export const CATEGORIES: Category[] = ["Wetsuits", "Accessories", "Warm-up", "Safety"];
