import type { Metadata } from "next";
import { LayoutWrapper } from "@/components/layout/LayoutWrapper";
import { PageLoader } from "@/components/ui/PageLoader";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Agent Generator - AI Studio",
  description: "Premium AI Studio for Content, Image, and Video Generation",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en">
      <body>
        <PageLoader />
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
};

export default RootLayout;

