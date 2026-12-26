import Script from "next/script";

/**
 * Loads Vercel Web Analytics only when NEXT_PUBLIC_ENABLE_ANALYTICS is "true".
 * Uses next/script against Vercel's built-in endpoint to avoid extra dependencies.
 */
export function Analytics() {
  if (process.env.NEXT_PUBLIC_ENABLE_ANALYTICS !== "true") {
    return null;
  }

  return (
    <>
      <Script id="vercel-analytics-init" strategy="afterInteractive">
        {
          "window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };"
        }
      </Script>
      <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
    </>
  );
}
