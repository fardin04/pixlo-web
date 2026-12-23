import Contact from "@/components/site/Contact";
import { getServices } from "@/lib/db";

export const metadata = {
  title: "Contact",
  description: "Message Pixlo on WhatsApp or Messenger, or send the form. Tell us about your business and get a written quote with scope, price and timeline.",
  alternates: { canonical: "/contact/" },
};

export default async function ContactPage() {
  return (
    <main className="page-top">
      <Contact services={await getServices()} h1 />
    </main>
  );
}
