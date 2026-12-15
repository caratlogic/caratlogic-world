"use client";

import { FeatureDocMobile } from "../feature-doc/FeatureDocMobile";
import { useGemInventoryDoc } from "../feature-doc/pageDocs";

/** This page in the shared feature-doc design (its copy, mapped onto the doc content, is in pageDocs.ts). */
export function GemInventoryMobile() {
    return <FeatureDocMobile content={useGemInventoryDoc()} />;
}
