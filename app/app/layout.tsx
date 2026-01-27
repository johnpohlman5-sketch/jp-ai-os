import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: "JP AI OS",
  description: "Self-adapting AI OS for writing, building, and deals",
  manifest: "/manifest.webmanifest",
  themeColor: "#0b0b0b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0b0b0b", color: "white" }}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}