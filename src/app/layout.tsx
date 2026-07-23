import type { Metadata } from "next";
import { NewspaperPreloader } from "./components/NewspaperPreloader";
import { PaperLayout } from "./components/newspaper";
import "@/styles/index.css";

export const metadata: Metadata = {
  title: "YNDYGO — Not a Newspaper",
  description:
    "YNDYGO is not a newspaper. It only looks like one — a house for the things worth slowing down for.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NewspaperPreloader>
          <PaperLayout>{children}</PaperLayout>
        </NewspaperPreloader>
      </body>
    </html>
  );
}
