import { useTranslations } from "next-intl";

/* Status pills used in the KYC product mock-ups: colours here, labels in messages (common.kycStatus / kyc.status). */

type CommonStatus = "approved" | "inReview" | "docsPending" | "renewalDue" | "formSent";
type PageStatus = "published" | "checked" | "needsInfo" | "valid" | "expiringSoon" | "expiring" | "renew";
export type KycStatus = CommonStatus | PageStatus;

const COMMON: readonly KycStatus[] = ["approved", "inReview", "docsPending", "renewalDue", "formSent"];
const isCommon = (s: KycStatus): s is CommonStatus => COMMON.includes(s);

/** [background, foreground] per status. */
export const STATUS_COLORS: Record<KycStatus, [string, string]> = {
    approved: ["#e3f1e7", "#245c3e"],
    inReview: ["#e6eefc", "#1f4fa8"],
    docsPending: ["#fdf0d8", "#8a5300"],
    renewalDue: ["#fde7e7", "#a12c2c"],
    formSent: ["#f0f2f1", "#3a403d"],
    published: ["#e3f1e7", "#245c3e"],
    checked: ["#e3f1e7", "#245c3e"],
    needsInfo: ["#fdf0d8", "#8a5300"],
    valid: ["#e3f1e7", "#245c3e"],
    expiringSoon: ["#fdf0d8", "#8a5300"],
    expiring: ["#fdf0d8", "#8a5300"],
    renew: ["#fde7e7", "#a12c2c"],
};

/** Returns a translator from status id to its label. */
export function useStatusLabel() {
    const tc = useTranslations("common.kycStatus");
    const t = useTranslations("kyc.status");
    return (s: KycStatus) => (isCommon(s) ? tc(s) : t(s));
}
