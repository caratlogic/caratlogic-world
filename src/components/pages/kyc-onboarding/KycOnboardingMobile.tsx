"use client";

import { FeatureDocMobile } from "../feature-doc/FeatureDocMobile";
import { useKycOnboardingDoc } from "../feature-doc/pageDocs";

/** This page in the shared feature-doc design (its copy, mapped onto the doc content, is in pageDocs.ts). */
export function KycOnboardingMobile() {
    return <FeatureDocMobile content={useKycOnboardingDoc()} />;
}
