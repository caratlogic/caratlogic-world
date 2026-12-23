import { memo, useState } from "react";
import { Ic } from "./DemoIcons";
import { GemTile } from "./DemoScreens";
import { DOCS, NEW_GEM, code39, type Doc } from "./demo-data";
import type { Modal } from "./demo-state";

/* The demo's dialogs: Print Barcode, the customer picker of Create Invoice / Create Memo Out, and the document it makes. */

const flag = (on: boolean) => (on ? "" : undefined);

function Head({ icon, title, sub }: { icon: string; title: string; sub: string }) {
    return (
        <div className="ad-modal-h">
            <span className="ad-modal-ic">
                <Ic n={icon} size={20} />
            </span>
            <div>
                <div className="ad-modal-t">{title}</div>
                <div className="ad-sub">{sub}</div>
            </div>
            <span className="ad-x" data-d="modal-close">
                <Ic n="x" />
            </span>
        </div>
    );
}

function Barcode({ text }: { text: string }) {
    const { bars, width } = code39(text);
    return (
        <svg className="ad-bars" viewBox={`0 0 ${width} 40`} preserveAspectRatio="none" aria-hidden="true">
            {bars.map(([x, w], i) => (
                <rect key={i} x={x} y="0" width={w} height="40" />
            ))}
        </svg>
    );
}

function LabelFace() {
    return (
        <>
            <div className="ad-label-1">
                <b>{NEW_GEM.id}</b>
                <b>{NEW_GEM.carat} ct</b>
            </div>
            <div className="ad-label-2l">
                {NEW_GEM.type} · {NEW_GEM.shape} · {NEW_GEM.kind}
            </div>
            <Barcode text={NEW_GEM.id} />
            <div className="ad-label-3">{NEW_GEM.id}</div>
        </>
    );
}

function PrintBarcode({ stage }: { stage: "ready" | "printing" | "done" }) {
    return (
        <>
            <Head icon="barcode" title="Print Barcode" sub={`1 label for ${NEW_GEM.id}`} />
            {/* the label comes out of the printer's slot, a row at a time */}
            <div className="ad-print" data-stage={stage}>
                <span className="ad-slot" />
                <div className="ad-label-ghost">
                    <LabelFace />
                </div>
                <div className="ad-label-out">
                    <div className="ad-label-card">
                        <LabelFace />
                    </div>
                </div>
                <span className="ad-print-ok">
                    <Ic n="check" size={18} stroke={3} />
                </span>
            </div>
            <div className="ad-modal-f">
                <span className="ad-btn">Cancel</span>
                <span className="ad-btn ad-btn-go ad-btn-w2" data-d="label-print">
                    {stage === "printing" ? <i className="ad-spin" /> : <Ic n={stage === "done" ? "check" : "printer"} />}
                    {stage === "printing" ? "Printing…" : stage === "done" ? "Printed" : "Print label"}
                </span>
            </div>
        </>
    );
}

function PickCustomer({ m }: { m: Extract<Modal, { kind: "doc" }> }) {
    const doc = DOCS[m.doc];
    return (
        <>
            <Head icon="filePlus" title={m.doc === "memo" ? "Create Memo Out" : "Create Invoice"} sub="Choose a customer for 1 stone." />
            <div className="ad-modal-b">
                <div className="ad-field">
                    <div className="ad-label">
                        <span>
                            Customer<em>*</em>
                        </span>
                    </div>
                    <div className="ad-input ad-pick" data-d="customer" data-focus={flag(m.open)}>
                        <Ic n="search" />
                        {m.customer ? <span>{m.customer}</span> : <span className="ad-ph">Search Customer</span>}
                        <Ic n="down" />
                    </div>
                    {m.open && (
                        <div className="ad-menu ad-people">
                            <div className="ad-people-q">
                                <Ic n="search" />
                                {m.q ? <span>{m.q}</span> : null}
                                <i className="ad-caret" />
                                {!m.q && <span className="ad-ph">Search Customer</span>}
                            </div>
                            {doc.customers.map((c, i) => (
                                <div key={c.code} className="ad-person" data-d={`person-${i}`} data-first={flag(i === 0 && !!m.q)}>
                                    <span>
                                        <b>
                                            {c.name} ({c.code})
                                        </b>
                                        <span>{c.place}</span>
                                    </span>
                                    <span>{c.date}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <div className="ad-modal-f">
                <span className="ad-btn">Cancel</span>
                <span className="ad-btn ad-btn-go" data-d="continue" data-off={flag(!m.customer)}>
                    Continue
                </span>
            </div>
        </>
    );
}

/** The finished document, drawn as the page the customer gets. */
function Sheet({ kind, customer }: { kind: Doc; customer: string | null }) {
    const doc = DOCS[kind];
    const memo = kind === "memo";
    // the demo is only ever drawn in the browser, so today's date can't differ from the server's
    const [[today, due]] = useState(() => {
        const f = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });
        return [f.format(new Date()), f.format(new Date(Date.now() + doc.days * 864e5))];
    });
    const who = doc.customers[0];
    return (
        <div className="ad-doc">
            <div className="ad-doc-h">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/design/a0624d387c799bef34880b03ced88e69.webp" alt="" width={85} height={28} />
                <span>
                    <b>{memo ? "Memo Out" : "Invoice"}</b>
                    <span>{doc.no}</span>
                </span>
            </div>
            <div className="ad-doc-m">
                <span>
                    {memo ? "On memo to" : "Billed to"}
                    <b>{customer ?? who.name}</b>
                    {who.place}
                </span>
                <span>
                    Date
                    <b>{today}</b>
                </span>
                <span>
                    {memo ? "Return by" : "Due by"}
                    <b>{due}</b>
                </span>
            </div>
            <div className="ad-doc-l ad-doc-lh">
                <span>Stone</span>
                <span>Carat</span>
                <span>Price/ct</span>
                <span>Amount</span>
            </div>
            <div className="ad-doc-l">
                <span>
                    <GemTile g={doc.gem} size={34} />
                    <span>
                        <b>{doc.gem.id}</b>
                        {doc.gem.type} · {doc.gem.shape}
                    </span>
                </span>
                <span>{doc.gem.carat}</span>
                <span>$ {doc.price}</span>
                <span>$ {doc.total}</span>
            </div>
            <div className="ad-doc-t">
                <span className="ad-doc-ok">
                    <Ic n="check" size={13} stroke={3} />
                    {memo ? "Tracked until it returns" : "Sent to receivables"}
                </span>
                <span>
                    {memo ? "Memo value" : "Total"}
                    <b>$ {doc.total}</b>
                </span>
            </div>
        </div>
    );
}

export const Dialogs = memo(function Dialogs({ m, on }: { m: Modal | null; on: boolean }) {
    const sheet = m?.kind === "doc" && m.stage === "sheet";
    return (
        <div className="ad-stage">
            {m && !sheet && (
                <div className="ad-modal" data-kind={m.kind} data-on={flag(on)}>
                    {m.kind === "barcode" ? <PrintBarcode stage={m.stage} /> : <PickCustomer m={m} />}
                </div>
            )}
            {m?.kind === "doc" && sheet && (
                <div className="ad-page" data-on={flag(on)}>
                    <Sheet key={m.doc} kind={m.doc} customer={m.customer} />
                </div>
            )}
        </div>
    );
});
