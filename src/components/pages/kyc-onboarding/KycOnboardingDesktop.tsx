"use client";

import { FeatureDocDesktop } from "../feature-doc/FeatureDocDesktop";
import { useKycOnboardingDoc } from "../feature-doc/pageDocs";

/** This page in the shared feature-doc design (its copy, mapped onto the doc content, is in pageDocs.ts). */
export function KycOnboardingDesktop() {
    return <FeatureDocDesktop content={useKycOnboardingDoc()} />;
}
