import Link from "next/link";
import { ENTITY, Mail, type LegalSection } from "./LegalPage";

export const TERMS: LegalSection[] = [
    {
        id: "who-we-are",
        title: "Who we are",
        body: (
            <>
                <p>Carat Logic is a product of {ENTITY}. In these terms, &ldquo;Carat Logic&rdquo;, &ldquo;we&rdquo; and &ldquo;us&rdquo; refer to KevalAI BV.</p>
                <p>
                    &ldquo;Client&rdquo; or &ldquo;you&rdquo; means the business that subscribes to Carat Logic. &ldquo;Users&rdquo; are the people the client gives access to the software. The service is intended for professional use only.
                </p>            </>
        ),
    },
    {
        id: "service",
        title: "The service",
        body: (
            <>
                <p>
                    Carat Logic is software as a service for diamond and gemstone businesses: we host the software and give you access to it over the internet. It includes Carat Logic Inventory, with modules for natural diamonds, lab-grown diamonds and gemstones, and the Carat Logic KYC application for onboarding customers and suppliers. The features of each package are described on our website and may evolve over time as we improve the product.
                </p>
                <p>We may add, change or retire features. We will not remove a feature that is essential to how you use the software without giving you notice under Section 16.</p>
            </>
        ),
    },
    {
        id: "trial",
        title: "Free trial",
        body: (
            <p>
                We may give you free access to Carat Logic for a limited trial period, usually after a demo. A trial lets you evaluate the software and is provided as is, without commitments on availability or support. Trial access may be limited in features, users or duration, and we can end it at any time. If you do not subscribe at the end of the trial, the data you entered during the trial may be deleted.
            </p>
        ),
    },
    {
        id: "account",
        title: "Your account and acceptable use",
        body: (
            <>
                <p>
                    You are responsible for your users, for the roles and permissions you give them, for keeping their login details secure, and for everything done through your account. Tell us promptly if you suspect unauthorized access.
                </p>
                <p>
                    You may not resell or sublicense the software, share one user account between several people, attempt to copy, reverse engineer or bypass its security, use it for unlawful purposes, or use it in a way that harms the service or other clients.
                </p>
                <p>
                    You remain responsible for checking the information you enter and the documents you send or share from the software, such as stock lists, prices, memos, invoices, tax amounts and grading or certificate details, and for meeting the legal and tax obligations of your business.
                </p>
                <p>Your own computers, phones, tablets and network must be in good working order, kept up to date and free of malware.</p>
            </>
        ),
    },
    {
        id: "plans",
        title: "Plans and prices",
        body: (
            <>
                <p>
                    Our packages and prices are shown on our <Link href="/pricing">pricing page</Link>. Each package includes one inventory module, a number of active users, a number of images and videos per stone and one API key. Extra inventory modules, users, API keys and the KYC application are available as add-ons and are billed at the rates in force when you add them. Prices are in euros and exclude VAT and other applicable taxes.
                </p>
                <p>
                    Your price stays as agreed when you subscribed. If we ever change the price of your package or add-ons, we will tell you at least 30 days in advance, as described in Section 16. If your use goes beyond your package, for example more active users than it includes, we may ask you to add the relevant add-ons or move to a higher package.
                </p>
            </>
        ),
    },
    {
        id: "billing",
        title: "Billing and payment",
        body: (
            <>
                <p>
                    Subscriptions are billed monthly in advance, unless we agree on another billing period in writing. Unless paid automatically by card, invoices are payable within 30 days of the invoice date.
                </p>
                <p>
                    If an invoice remains unpaid, we will send you a reminder. If it is still unpaid two weeks after that reminder, we may suspend access to the software until all overdue amounts are paid. Your data is kept safe during a suspension. Late payments accrue interest at the statutory rate for late payment in commercial transactions.
                </p>
            </>
        ),
    },
    {
        id: "onboarding",
        title: "Onboarding, training and custom work",
        body: (
            <p>
                We help you get started with Carat Logic, and our <Link href="/product-guides">product guides</Link> are available to all clients. Work beyond standard onboarding, such as custom development, custom integrations, extra training or complex data migrations, is quoted separately and only billed once you have approved the quote in writing.
            </p>
        ),
    },
    {
        id: "support",
        title: "Support, maintenance and updates",
        body: (
            <>
                <p>
                    Support is provided by email at <Mail /> and by phone during our business hours. Support covers help using the software, technical troubleshooting and the correction of software defects within a reasonable time.
                </p>
                <p>
                    We continuously maintain and improve the software, including security updates and new features, at no extra cost. Updates are usually deployed outside business hours to keep disruptions to a minimum. If planned maintenance requires a longer interruption, we will tell you at least 24 hours in advance.
                </p>
            </>
        ),
    },
    {
        id: "hosting",
        title: "Hosting, availability and security",
        body: (
            <>
                <p>
                    The software and your data are hosted in the European Economic Area, on Amazon Web Services and MongoDB Atlas infrastructure. These providers are responsible for the physical, network and server security of their data centers. We are responsible for the security of the software itself, including access controls, encryption of data in transit and at rest, monitoring and regular backups. Sensitive information, such as bank details and the credentials you use for integrations, is stored encrypted.
                </p>
                <p>
                    We do our best to keep the software available at all times but cannot guarantee uninterrupted service. We are not responsible for interruptions caused by our hosting providers, internet outages, cyberattacks or other events outside our reasonable control. When we know of an issue that will affect you, we will let you know as early as possible.
                </p>
            </>
        ),
    },
    {
        id: "data",
        title: "Your data and data protection",
        body: (
            <>
                <p>
                    All data you enter into, generate in or store in the software belongs to you at all times. This includes stock and stone details, images, videos and certificates, business contacts, KYC forms and documents, invoices and financial records. You can export your inventory data from the software at any time, and we will provide an export of your other data on request.
                </p>
                <p>
                    We only use your data to provide the service, the support you ask for and the integrations you enable, and to meet our legal obligations. We do not sell it, use it for our own purposes, or use it to train artificial intelligence models.
                </p>
                <p>
                    You confirm that you have the right to upload the content you store in Carat Logic, such as images, videos and certificates, and to share it through the software.
                </p>
                <p>
                    For the personal data in your account, you are the data controller and Carat Logic acts as your data processor, in line with Regulation (EU) 2016/679 (GDPR) and the Belgian Law of 30 July 2018. We only process this data to provide the service to you, keep it confidential, and protect it with appropriate technical and organizational measures. If we become aware of a personal data breach affecting your data, we will inform you without undue delay and within 72 hours.
                </p>
                <p>
                    When you use Carat Logic KYC, you collect personal data and identity or company documents from your customers and suppliers. You decide what you collect and why, and you are responsible for having a legal basis for it, informing the people concerned and keeping the data only as long as needed. Carat Logic provides the tools to collect, review and track this information. It does not verify identities, screen against sanctions lists or give legal or compliance advice, and using it does not by itself make your business compliant with anti-money laundering or other regulations.
                </p>
                <p>
                    Although we make regular backups, we recommend that you keep your own exports as an extra precaution. More information is available in our <Link href="/privacy-policy">Privacy Policy</Link>.
                </p>
            </>
        ),
    },
    {
        id: "third-party",
        title: "Integrations, API keys and AI features",
        body: (
            <>
                <p>
                    The software can connect to third-party services you choose to use, such as diamond marketplaces (for example Rapaport Trade / RapNet, VDB, Nivoda and IDEX), e-invoicing networks (such as Peppol, KSeF and GST e-invoicing), your email accounts and messaging services like WhatsApp. You need your own account with these services, and they are governed by their own terms. We are not responsible for their availability, their fees, or changes they make that affect an integration.
                </p>
                <p>
                    When you publish stock or send invoices through an integration, you remain responsible for their content and for meeting the e-invoicing and tax rules that apply to your business.
                </p>
                <p>
                    If you connect an email account, we use that access only to send and receive emails through the software, request no more permissions than needed, and you can disconnect it at any time.
                </p>
                <p>
                    API keys give access to your account. Keep them secret, use them only for your own business, and tell us promptly if one may have been exposed so we can revoke it. You are responsible for any use of the software made with your API keys.
                </p>
                <p>
                    Some features may use artificial intelligence services from third-party providers, for example to answer questions, search or analyze your data, or automate tasks. We only use providers and settings that contractually exclude using your data to train or improve their models, and you can ask us to turn off optional AI features. AI output can be wrong, so review it before relying on it or sending it to your customers.
                </p>
            </>
        ),
    },
    {
        id: "ip",
        title: "Intellectual property and feedback",
        body: (
            <>
                <p>
                    The software, source code, design, documentation and all related intellectual property belong to Carat Logic. Your subscription gives you a non-exclusive, non-transferable right to use the software for your business for as long as your subscription is active. It does not transfer any ownership of the software.
                </p>
                <p>
                    New features and custom developments remain the property of Carat Logic, including those built at your request or based on your suggestions. You agree that we may use your feedback and ideas to improve the software, without any obligation or compensation to you.
                </p>
            </>
        ),
    },
    {
        id: "confidentiality",
        title: "Confidentiality",
        body: <p>Both parties keep strictly confidential any non-public information received from the other, and use it only to perform these terms. This obligation continues after the subscription ends.</p>,
    },
    {
        id: "liability",
        title: "Limitation of liability",
        body: (
            <>
                <p>Our commitments are obligations of means: we make every reasonable effort to deliver the service, but we do not guarantee a specific result.</p>
                <p>
                    We are not liable for indirect or consequential damages, such as loss of profit, revenue, customers or data, for errors resulting from incorrect data entered by users, or for business decisions you make based on information in the software, such as prices, stock values, grading details or the outcome of a KYC review. Our total liability for any claim is limited to the fees you paid us in the 12 months before the event that gave rise to the claim.
                </p>
                <p>Nothing in these terms limits liability for fraud, intentional misconduct, or anything else that cannot be limited by law.</p>
            </>
        ),
    },
    {
        id: "cancellation",
        title: "Duration, renewal and cancellation",
        body: (
            <>
                <p>Your subscription renews automatically at the end of each billing period.</p>
                <p>
                    You can cancel at any time by email to <Mail /> or by registered letter. Cancellation takes effect at the end of your current billing period, and you keep full access until then. Fees already paid are not refunded.
                </p>
                <p>
                    We can end a subscription with 30 days written notice. If we do so without any fault on your part, we will refund the prepaid fees for the period after the end date. We can end a subscription immediately in case of serious breach of these terms, or if access has stayed suspended for non-payment for more than 30 days.
                </p>
                <p>After the end date, your data remains available for export on request for 30 days. After that period, it is permanently deleted.</p>
            </>
        ),
    },
    {
        id: "changes",
        title: "Changes to these terms",
        body: (
            <p>
                We may update these terms, for example to reflect new features, legal requirements or price changes. We will notify you by email at least 30 days before a change that affects you takes effect. If you do not agree with the change, you can cancel your subscription before it takes effect without any penalty, and we will refund any prepaid fees for the period after cancellation. Minor changes that do not affect your rights, such as corrections or clarifications, may apply right away.
            </p>
        ),
    },
    {
        id: "law",
        title: "Governing law and disputes",
        body: (
            <p>
                These terms are governed by Belgian law. We will always first try to resolve a disagreement with you amicably. If that fails, the courts of the judicial district of Carat Logic&rsquo;s registered office have exclusive jurisdiction.
            </p>
        ),
    },
];
