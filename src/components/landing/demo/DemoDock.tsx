import { useTranslations } from "next-intl";
import { Ic } from "./DemoIcons";
import { STEPS, STEP_ICON, STEP_MS, type Step } from "./demo-data";
import "./dock.css";

/**
 * The bar set into the product frame's lower edge: play or pause, and the demo's seven chapters. The one playing is
 * lit and fills up as it goes; any other can be clicked to jump straight to it.
 */
export function DemoDock({ step, run, playing, onPick, onToggle }: { step: Step | null; run: number; playing: boolean; onPick: (s: Step) => void; onToggle: () => void }) {
    const t = useTranslations("home.hero");
    const at = step ? STEPS.indexOf(step) : -1;
    const toggle = playing ? t("demo.pause") : t("demo.play");
    return (
        <div className="dk" role="group" aria-label={t("demo.dock")} data-playing={playing ? "" : undefined}>
            <button type="button" className="dk-play" onClick={onToggle} aria-label={toggle} title={toggle}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {playing ? (
                        <>
                            <rect x="5" y="4" width="5" height="16" rx="1.6" />
                            <rect x="14" y="4" width="5" height="16" rx="1.6" />
                        </>
                    ) : (
                        <path d="M7 4.500v15a1 1 0 0 0 1.500.900l12-7.500a1 1 0 0 0 0-1.700l-12-7.500A1 1 0 0 0 7 4.500Z" />
                    )}
                </svg>
            </button>
            {STEPS.map((s, i) => (
                <button key={s} type="button" className="dk-step" data-done={i < at ? "" : undefined} aria-current={s === step ? "step" : undefined} aria-label={t(`demo.chapters.${s}`)} onClick={() => onPick(s)}>
                    {s === step && <i key={`${run}-${s}`} className="dk-fill" style={{ animationDuration: `${STEP_MS[s]}ms` }} />}
                    <span className="dk-ic">
                        <Ic n={i < at ? "check" : STEP_ICON[s]} size={16} stroke={i < at ? 2.8 : 2} />
                    </span>
                    <span className="dk-label">{t(`demo.chapters.${s}`)}</span>
                </button>
            ))}
        </div>
    );
}
