import PageHead from "@/components/site/PageHead";
import PackageCards from "@/components/site/PackageCards";
import Steps from "@/components/site/Steps";
import { getPackages } from "@/lib/db";

export const metadata = {
  title: "Packages",
  description: "Pixlo packages for small businesses: go online with page setup, posts and captions, stay active with monthly content, or sell more with Meta Ads. Save against separate prices.",
  alternates: { canonical: "/packages/" },
};

export default async function PackagesPage() {
  const packages = await getPackages();
  return (
    <main className="page page-dark-end">
      <PageHead
        eyebrow="Packages"
        title={<>Packages that <em>save</em> you money.</>}
        lead={<>Optional: you can always buy any service on its own. <a href="/services/">See all services →</a></>}
      />
      <section className="services pk-page">
        <div className="wrap">
          <PackageCards packages={packages} />
          <Steps />
        </div>
      </section>
    </main>
  );
}
