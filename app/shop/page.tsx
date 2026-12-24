import type { Metadata } from "next";
import Store from "@/components/Store";

export const metadata: Metadata = {
  title: "Tidepool Store — e-commerce demo",
  description: "E-commerce demo: catalogue with filters and sorting, cart drawer, checkout with validation.",
};

export default function ShopPage() {
  return <Store />;
}
