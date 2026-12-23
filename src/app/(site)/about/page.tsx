import About from "@/components/site/About";
import Clients from "@/components/site/Clients";
import Steps from "@/components/site/Steps";

export const metadata = {
  title: "About Pixlo",
  description: "Pixlo is a small digital studio in Bangladesh that sets up Facebook pages, designs posts, edits reels, runs Meta Ads and builds websites for local shops.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <main className="page-top">
      <About h1 />
      <Clients />
      <div className="wrap about-end">
        <Steps />
        <p className="sec-more"><a className="btn btn-dark" href="/work/">See our work →</a></p>
      </div>
    </main>
  );
}
