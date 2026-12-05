import type { Metadata } from "next";
import { DM_Sans, Karla, Manrope } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: ["300", "400", "500", "700"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["300", "600", "700"] });
const karla = Karla({ variable: "--font-karla", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://sensorbio.vercel.app"),
  title: "sensor: ease or strain, read live from your own pulse",
  description: "A wellness app built on raw Sensor Bio wearable signals, made at the SHP x Sensor Bio Wearable Data Hackathon, December 4 to 6, 2026, Austin.",
  openGraph: { title: "sensor", description: "Ease or strain, read live from your own pulse.", url: "/", siteName: "sensor", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable} ${karla.variable} h-full antialiased`}>
      <body className="min-h-full font-sans font-light">
        <Script id="posthog-fleet" strategy="afterInteractive">{`(function(){if(window.__posthogFleet)return;window.__posthogFleet=1;var s=document.createElement('script');s.async=true;s.src='https://us-assets.i.posthog.com/static/array.js';s.onload=function(){if(!window.posthog||!window.posthog.init)return;window.posthog.init('phc_FCpCP9mIsb9IcxpX0Qqi6FmJ48sVvscAYIrZmtRHIq4',{api_host:'https://us.i.posthog.com',person_profiles:'identified_only',capture_pageview:'history_change',capture_pageleave:true,autocapture:false,disable_session_recording:true,disable_surveys:true,loaded:function(p){p.register({site:location.hostname})}});};document.head.appendChild(s);})();`}</Script>{children}</body>
    </html>
  );
}
