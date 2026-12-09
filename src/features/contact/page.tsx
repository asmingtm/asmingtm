import { PageHeader } from "@components";
import { ContactBlock } from "./components/ContactBlock";
export function ContactPage() {
    return (
        <main id="page-contact" className="page">
            <PageHeader title="Contact me" />
            <ContactBlock />
        </main>
    );
}