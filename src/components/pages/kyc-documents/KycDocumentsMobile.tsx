"use client";

import { FeatureDocMobile } from "../feature-doc/FeatureDocMobile";
import { useKycDocumentsDoc } from "../feature-doc/pageDocs";

/** This page in the shared feature-doc design (its copy, mapped onto the doc content, is in pageDocs.ts). */
export function KycDocumentsMobile() {
    return <FeatureDocMobile content={useKycDocumentsDoc()} />;
}
