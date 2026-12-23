import { memo, useState } from "react";
import { Ic } from "./DemoIcons";
import { GemTile } from "./DemoScreens";
import { DOCS, NEW_GEM, code39, type Doc } from "./demo-data";
import type { Modal } from "./demo-state";

/* The demo's dialogs: Print Barcode, the customer picker of Create Invoice / Create Memo Out, and the document it makes. */

const flag = (on: boolean) => (on ? "" : undefined);

function Head({ icon, title, sub }: { icon: string; title: string; sub: string }) {
    return (
        <div className="pd-modal-h">
            <span className="pd-modal-ic">
                <Ic n={icon} size={20} />
            </span>
            <div>
                <div className="pd-modal-t">{title}</div>
                <div className="pd-sub">{sub}</div>
            </div>
            <span className="pd-x" data-d="modal-close">
                <Ic n="x" />
            </span>
        </div>
    );
}

function Barcode({ text }: { text: string }) {
    const { bars, width } = code39(text);
    return (
        <svg className="pd-bars" viewBox={`0 0 ${width} 40`} preserveAspectRatio="none" aria-hidden="true">
            {bars.map(([x, w], i) => (
                <rect key={i} x={x} y="0" width={w} height="40" />
            ))}
        </svg>
    );
}

function LabelFace() {
    return (
        <>
            <div className="pd-label-1">
                <b>{NEW_GEM.id}</b>
                <b>{NEW_GEM.carat} ct</b>
            </div>
            <div className="pd-label-2l">
                {NEW_GEM.type} · {NEW_GEM.shape} · {NEW_GEM.kind}
            </div>
            <Barcode text={NEW_GEM.id} />
            <div className="pd-label-3">{NEW_GEM.id}</div>
        </>
    );
}

function PrintBarcode({ stage }: { stage: "ready" | "printing" | "done" }) {
    return (
        <>
            <Head icon="barcode" title="Print Barcode" sub={`1 label for ${NEW_GEM.id}`} />
            {/* the label comes out of the printer's slot, a row at a time */}
            <div className="pd-print" data-stage={stage}>
                <span className="pd-slot" />
                <div className="pd-label-ghost">
                    <LabelFace />
                </div>
                <div className="pd-label-out">
                    <div className="pd-label-card">
                        <LabelFace />
                    </div>
                </div>
                <span className="pd-print-ok">
                    <Ic n="check" size={18} stroke={3} />
                </span>
            </div>
            <div className="pd-modal-f">
                <span className="pd-btn">Cancel</span>
                <span className="pd-btn pd-btn-go pd-btn-w2" data-d="label-print">
                    {stage === "printing" ? <i className="pd-spin" /> : <Ic n={stage === "done" ? "check" : "printer"} />}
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
            <div className="pd-modal-b">
                <div className="pd-field">
                    <div className="pd-label">
                        <span>
                            Customer<em>*</em>
                        </span>
                    </div>
                    <div className="pd-input pd-pick" data-d="customer" data-focus={flag(m.open)}>
                        <Ic n="search" />
                        {m.customer ? <span>{m.customer}</span> : <span className="pd-ph">Search Customer</span>}
                        <Ic n="down" />
                    </div>
                    {m.open && (
                        <div className="pd-menu pd-people">
                            <div className="pd-people-q">
                                <Ic n="search" />
                                {m.q ? <span>{m.q}</span> : null}
                                <i className="pd-caret" />
                                {!m.q && <span className="pd-ph">Search Customer</span>}
                            </div>
                            {doc.customers.map((c, i) => (
                                <div key={c.code} className="pd-person" data-d={`person-${i}`} data-first={flag(i === 0 && !!m.q)}>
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
            <div className="pd-modal-f">
                <span className="pd-btn">Cancel</span>
                <span className="pd-btn pd-btn-go" data-d="continue" data-off={flag(!m.customer)}>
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
        <div className="pd-doc">
            <div className="pd-doc-h">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/design/a0624d387c799bef34880b03ced88e69.webp" alt="" width={85} height={28} />
                <span>
                    <b>{memo ? "Memo Out" : "Invoice"}</b>
                    <span>{doc.no}</span>
                </span>
            </div>
            <div className="pd-doc-m">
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
            <div className="pd-doc-l pd-doc-lh">
                <span>Stone</span>
                <span>Carat</span>
                <span>Price/ct</span>
                <span>Amount</span>
            </div>
            <div className="pd-doc-l">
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
            <div className="pd-doc-t">
                <span className="pd-doc-ok">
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
        <div className="pd-stage">
            {m && !sheet && (
                <div className="pd-modal" data-kind={m.kind} data-on={flag(on)}>
                    {m.kind === "barcode" ? <PrintBarcode stage={m.stage} /> : <PickCustomer m={m} />}
                </div>
            )}
            {m?.kind === "doc" && sheet && (
                <div className="pd-page" data-on={flag(on)}>
                    <Sheet key={m.doc} kind={m.doc} customer={m.customer} />
                </div>
            )}
        </div>
    );
});
