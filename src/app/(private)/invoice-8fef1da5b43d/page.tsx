import Invoice from "@/components/invoice/Invoice";
import "./invoice.css";

// Private tool: unlisted URL, kept out of search and the sitemap. Nothing is stored; it only prints.
export const metadata = {
  title: "Invoice",
  robots: { index: false, follow: false },
};

export default function InvoicePage() {
  return <Invoice />;
}
