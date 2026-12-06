import { Fraunces, DM_Sans, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--f-head", axes: ["opsz"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-body" });
const hind = Hind_Siliguri({ subsets: ["bengali"], weight: ["400", "500", "600"], variable: "--f-bn" });

export const metadata = {
  title: "Pixlo | Page, post, reel, website",
  description:
    "Pixlo gets your business online-ready: Facebook page setup, post design, content, reels, Meta Ads and websites.",
  openGraph: { images: ["/og.png"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${hind.variable}`}>
      <body>{children}</body>
    </html>
  );
}
