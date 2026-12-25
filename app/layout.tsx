import type { Metadata } from "next";
import Header from "@/app/features/navigation/components/Header";
import "./globals.css";
import { ibm } from '@/app/shared/utils/fonts';

export const metadata: Metadata = {
  title: {
    template: '%s | KitsuDev',
    default: 'KitsuDev',
  },
  description: "Portfolie page of Kitsu The Developer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full w-full antialiased ${ibm.variable}`}
    >
      <body className={`min-h-full relative overflow-x-hidden`}>
        <Header />
        <main>
          { children }
        </main>
      </body>
    </html>
  );
}
