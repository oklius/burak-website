import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.burakozturk.me"),
  title: "Burak Öztürk",
  description: "freedom is the only metric.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={{ background: "#000", colorScheme: "dark" }}>
      <body style={{ margin: 0, minHeight: "100dvh", background: "#000", color: "#fff", fontFamily: "Arial, Helvetica, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
