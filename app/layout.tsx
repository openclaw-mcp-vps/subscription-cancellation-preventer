import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SubSave — Stop Subscription Cancellations",
  description: "Detect cancellation intent, trigger personalized retention offers, and A/B test save strategies to keep your subscribers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b9a0b19e-4cc0-47bd-aa32-bf7f16d488a9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
