import Link from "next/link";
import { ENTITY, Mail, type LegalSection } from "./LegalPage";

export const PRIVACY: LegalSection[] = [
    {
        id: "who-we-are",
        title: "Who we are",
        body: (
            <>
                <p>
                    Carat Logic is a product of {ENTITY}. In this policy, &ldquo;Carat Logic&rdquo;, &ldquo;we&rdquo; and &ldquo;us&rdquo; refer to KevalAI BV, the data controller for the personal data described here. We handle it in line with Regulation (EU) 2016/679 (GDPR) and the Belgian Law of 30 July 2018.
                </p>
                <p>
                    For any question about your personal data, email us at <Mail />.
                </p>
            </>
        ),
    },
    {
        id: "scope",
        title: "When this policy applies",
        body: (
            <>
                <p>This policy applies when you visit our website, contact us or book a demo, try or subscribe to Carat Logic, or use the software as a user.</p>
                <p>
                    Our clients also store personal data about their own customers, suppliers and other business contacts in Carat Logic, for example in business contact records and KYC forms and documents. For that data, the client is the data controller and Carat Logic only processes it on the client&rsquo;s behalf, as described in Section 10 of our <Link href="/terms">Terms and Conditions</Link>. If one of our clients collected your data, please read their privacy notice and contact them to exercise your rights.
                </p>
            </>
        ),
    },
    {
        id: "data-we-collect",
        title: "The data we collect and why",
        body: (
            <>
                <ul>
                    <li>
                        <strong>Contact and demo requests.</strong> When you use our contact form, we receive your name, email address, company, phone number and the details of your request, such as the topic, the products you are interested in, your type of business, your team size and your message. We use them to answer you, arrange a demo or trial and follow up on your request. Legal basis: steps taken at your request before a contract, and our legitimate interest in answering business enquiries.
                    </li>
                    <li>
                        <strong>Accounts and users.</strong> For each user of the software, we process their name, email address, phone number where provided, role and permissions, login details and technical records of their use of the software. We use them to give access to the software, keep it secure and provide support. Legal basis: performance of our contract with the client, and our legitimate interest in keeping the service secure.
                    </li>
                    <li>
                        <strong>Billing.</strong> We process the company name, billing address, VAT number and the contact person for invoices to bill the subscription. If you pay by card, the payment is handled by our payment service provider and we do not store your full card details. Legal basis: performance of the contract and our accounting and tax obligations.
                    </li>
                    <li>
                        <strong>Support and communication.</strong> We keep the emails, calls and messages you exchange with us to help you, keep track of requests and improve the service. Legal basis: performance of the contract and our legitimate interest in providing good support.
                    </li>
                    <li>
                        <strong>Technical data.</strong> When you visit the website or use the software, our servers automatically record technical data such as your IP address, browser, device and the date and time of requests. We use it to deliver the pages, keep the website and software secure and fix problems. Legal basis: our legitimate interest in running a secure service.
                    </li>
                    <li>
                        <strong>Product news.</strong> We may email clients and people who asked for a demo about new features and updates of Carat Logic. You can unsubscribe at any time with the link in each email or by writing to us. Legal basis: our legitimate interest, or your consent where the law requires it.
                    </li>
                </ul>
                <p>We do not sell personal data, and we do not use it to make automated decisions that have legal or similarly significant effects on you.</p>
            </>
        ),
    },
    {
        id: "cookies",
        title: "Cookies",
        body: (
            <p>
                Our website does not use analytics, advertising or other tracking cookies. The Carat Logic software only uses cookies and similar technologies that are strictly necessary to sign you in and keep your session secure, which do not require your consent. If we ever add other cookies, we will update this policy and ask for your consent where the law requires it.
            </p>
        ),
    },
    {
        id: "sharing",
        title: "Who we share it with",
        body: (
            <>
                <p>
                    We share personal data only with service providers that help us run Carat Logic, and only as far as they need it: our hosting providers Amazon Web Services and MongoDB Atlas, our email provider, and payment and accounting service providers. They act on our instructions and are bound by data processing agreements.
                </p>
                <p>
                    When a client connects Carat Logic to a third-party service, such as a diamond marketplace, an e-invoicing network or WhatsApp, data is sent to that service at the client&rsquo;s request and is then handled under that service&rsquo;s own terms and privacy policy.
                </p>
                <p>We may also disclose personal data when the law requires it, to protect our rights, or to a buyer or successor if our business is reorganized or sold.</p>
            </>
        ),
    },
    {
        id: "transfers",
        title: "International transfers",
        body: (
            <p>
                Carat Logic data is hosted and stored in the European Economic Area. If personal data is accessed or processed outside the European Economic Area, we make sure the transfer is protected, for example by an adequacy decision of the European Commission or the European Commission&rsquo;s Standard Contractual Clauses.
            </p>
        ),
    },
    {
        id: "retention",
        title: "How long we keep it",
        body: (
            <>
                <ul>
                    <li>
                        <strong>Contact and demo requests:</strong> as long as needed to handle your request and follow up, and no longer than 2 years after our last contact if you do not become a client.
                    </li>
                    <li>
                        <strong>Account and user data:</strong> for as long as the subscription is active, then 30 days so the client can request an export, after which it is permanently deleted.
                    </li>
                    <li>
                        <strong>Billing records:</strong> for the period required by accounting and tax law.
                    </li>
                    <li>
                        <strong>Technical logs:</strong> only as long as needed for security and troubleshooting.
                    </li>
                </ul>
                <p>Deleted data can remain in our backups for a limited time until those backups are overwritten.</p>
            </>
        ),
    },
    {
        id: "security",
        title: "How we protect it",
        body: (
            <p>
                We protect personal data with appropriate technical and organizational measures, including encryption of data in transit and at rest, role-based access controls, monitoring and regular backups. Only people who need access to do their work can access personal data, and they are bound by confidentiality. If a personal data breach is likely to put your rights at risk, we will inform you and the competent authority as the law requires.
            </p>
        ),
    },
    {
        id: "rights",
        title: "Your rights",
        body: (
            <>
                <p>
                    You have the right to access the personal data we hold about you, to have it corrected or deleted, to restrict or object to its processing, and to receive it in a portable format. Where we rely on your consent, you can withdraw it at any time. You can always object to receiving product news.
                </p>
                <p>
                    To exercise your rights, email us at <Mail />. We will answer within one month, and we may first ask you to confirm your identity.
                </p>
                <p>
                    If you are not satisfied with our answer, you can lodge a complaint with the Belgian Data Protection Authority (Rue de la Presse 35, 1000 Brussels, <a href="https://www.dataprotectionauthority.be" target="_blank" rel="noopener noreferrer">www.dataprotectionauthority.be</a>) or with the data protection authority of the country where you live or work.
                </p>
            </>
        ),
    },
    {
        id: "children",
        title: "Children",
        body: <p>Carat Logic is a professional service and is not intended for children. We do not knowingly collect personal data from anyone under 16.</p>,
    },
    {
        id: "changes",
        title: "Changes to this policy",
        body: (
            <p>
                We may update this policy, for example when we add features or when the law changes. The date at the top shows when it was last updated. If we make significant changes, we will tell our clients by email before they take effect.
            </p>
        ),
    },
];
