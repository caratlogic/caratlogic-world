"use client";

import { FeatureDocMobile } from "../feature-doc/FeatureDocMobile";
import { useDiamondInventoryDoc } from "../feature-doc/pageDocs";

/** This page in the shared feature-doc design (its copy, mapped onto the doc content, is in pageDocs.ts). */
export function DiamondInventoryMobile() {
    return <FeatureDocMobile content={useDiamondInventoryDoc()} />;
}
