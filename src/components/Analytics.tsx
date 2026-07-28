import Script from 'next/script';
import { analyticsIds } from '@/lib/analytics';

/**
 * GA4, GTM, Meta Pixel and Microsoft Clarity — the blueprint's developer
 * checklist.
 *
 * Every tag is env-gated and NOTHING loads unless its ID is present. That is
 * deliberate: shipping placeholder IDs would look installed while sending data
 * nowhere, and shipping the scripts unconditionally would cost every visitor
 * four third-party requests for no measurement at all.
 *
 * `strategy="afterInteractive"` on all of them. Marketing tags must never sit
 * in front of the hero film — they are not needed for the page to work, and
 * putting them earlier is a direct, measurable hit to Largest Contentful Paint
 * on the one screen that decides whether a visitor stays.
 *
 * CONSENT IS NOT HANDLED HERE, and that is a real gap rather than an oversight.
 * The site will have EU visitors, and GA4 plus the Meta Pixel both need a
 * consent signal to be lawful for them. That needs a decision from KING15 about
 * which consent tool to use; if GTM is the container, Google Consent Mode is
 * configured inside it and this file does not change.
 *
 * If you set NEXT_PUBLIC_GTM_ID, configure GA4 and the Pixel INSIDE the
 * container rather than also setting their IDs here — otherwise both fire and
 * every conversion is counted twice.
 */
export function Analytics() {
  const { gtm, ga4, metaPixel, clarity } = analyticsIds;

  return (
    <>
      {gtm ? (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
        </Script>
      ) : null}

      {ga4 ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4}');`}
          </Script>
        </>
      ) : null}

      {metaPixel ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixel}');fbq('track','PageView');`}
        </Script>
      ) : null}

      {clarity ? (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarity}");`}
        </Script>
      ) : null}
    </>
  );
}

/**
 * GTM's iframe fallback for visitors with JavaScript disabled. Belongs
 * immediately after <body>, which is why it is a separate export.
 */
export function AnalyticsNoScript() {
  const { gtm } = analyticsIds;
  if (!gtm) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${gtm}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
