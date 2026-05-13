import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Postgres Query Cost Alerter",
  description: "Alert when Postgres queries exceed cost thresholds. Monitor slow query logs and get notified via email or Slack."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bcc0b664-c83b-424b-a1c3-b11cfc285911"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
