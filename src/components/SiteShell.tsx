import type { ReactNode } from 'react';
import { Inter, Newsreader } from 'next/font/google';
import { siteConfig } from '@/content/site';
import type { Locale } from '@/i18n/config';
import { personJsonLd } from '@/lib/seo';
import { AnalyticsListener } from './AnalyticsListener';
import { Footer } from './Footer';
import { Header } from './Header';
import { JsonLd } from './JsonLd';
import { themeScript } from './ThemeToggle';

/** Script de seguimiento de Metricool, tal como lo dio Christian. */
const metricoolScript =
  'function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"8cdcc2a1a3a5da728428ea1b86b34461"})});';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const display = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-display-face', display: 'swap' });

/** Documento HTML común a todos los idiomas; cada layout raíz lo usa con su `lang`. */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { analytics } = siteConfig;
  return (
    <html lang={locale} className={`${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: metricoolScript }} />
        {analytics.provider === 'plausible' && (
          <script defer data-domain={analytics.domain} src="https://plausible.io/js/script.js" />
        )}
        {analytics.provider === 'umami' && (
          <script defer data-website-id={analytics.umamiWebsiteId} src="https://cloud.umami.is/script.js" />
        )}
      </head>
      <body>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <JsonLd data={personJsonLd(locale)} />
        <AnalyticsListener />
      </body>
    </html>
  );
}
