import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Airbnb Clone",
  description: "Base project built with Next.js 16, TypeScript, Tailwind CSS and the App Router.",
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;