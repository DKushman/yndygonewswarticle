import Link from "next/link";

export default function NotFound() {
  return (
    <main className="py-16 text-center">
      <h1 className="font-['Archivo'] text-4xl font-extrabold text-foreground">404</h1>
      <p className="font-['Libre_Baskerville'] text-[12px] text-foreground/80 mt-2">
        This page is not in today&apos;s edition.
      </p>
      <Link
        href="/"
        className="font-['Lato'] text-[11px] tracking-widest uppercase text-foreground underline mt-4 inline-block"
      >
        Back to the front page
      </Link>
    </main>
  );
}
