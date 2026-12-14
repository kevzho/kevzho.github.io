import Script from "next/script";
import { MARKUP } from "./markup";

// The home page is a single terminal-style document: static markup, brought to life by /terminal.js.
export default function Home() {
  return (
    <>
      <div id="kz" dangerouslySetInnerHTML={{ __html: MARKUP }} />
      <Script src="/terminal.js" strategy="afterInteractive" />
    </>
  );
}
