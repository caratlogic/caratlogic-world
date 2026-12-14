"use client";

import { ProductsView } from "./Products";
import "./products-mobile.css";

/** Products on phones: the same two stories as desktop, stacked (see ProductsView). */
export function ProductsMobile({ autoplay = true }: { autoplay?: boolean }) {
    return <ProductsView autoplay={autoplay} compact />;
}
