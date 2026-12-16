import type { Metadata, Viewport } from "next";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import "@fontsource-variable/baloo-bhaijaan-2/index.css";
import "@/styles/vendor/all.min.css";
import "@/styles/vendor/animate.css";
import "swiper/css/swiper.min.css";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "@/styles/globals.scss";

export const metadata: Metadata = {
  title: "الوعد",
  description: "",
  icons: { icon: "/images/logo.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
