"use client";
import { site } from "@/lib/site";

// On phones, open the Messenger app directly; if it isn't installed, fall back to m.me after a moment.
// Desktop has no Messenger app link, so it keeps m.me (opens messenger.com).
export default function MessengerLink({ children, ...props }: React.ComponentProps<"a">) {
  const open = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!site.messengerId || !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
    e.preventDefault();
    const fallback = setTimeout(() => (window.location.href = site.messenger), 1600);
    // the app opened → our page gets hidden → cancel the fallback
    document.addEventListener("visibilitychange", () => document.hidden && clearTimeout(fallback), { once: true });
    window.location.href = `fb-messenger://user-thread/${site.messengerId}`;
  };
  return (
    <a href={site.messenger} target="_blank" rel="noopener" onClick={open} {...props}>
      {children}
    </a>
  );
}
