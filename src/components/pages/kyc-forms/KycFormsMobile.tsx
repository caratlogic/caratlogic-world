"use client";

import { FeatureDocMobile } from "../feature-doc/FeatureDocMobile";
import { useKycFormsDoc } from "../feature-doc/pageDocs";

/** This page in the shared feature-doc design (its copy, mapped onto the doc content, is in pageDocs.ts). */
export function KycFormsMobile() {
    return <FeatureDocMobile content={useKycFormsDoc()} />;
}
