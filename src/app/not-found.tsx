import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-sand-100 px-6">
      <div className="text-center max-w-md">
        <p className="font-serif text-8xl text-sand-400 leading-none">404</p>
        <h1 className="mt-4 font-serif text-3xl text-ink">Stránka nenalezena</h1>
        <p className="mt-3 text-ink-muted">
          Stránka, kterou hledáte, neexistuje nebo byla přesunuta.
        </p>
        <Link
          href="/"
          className="mt-8 btn-primary inline-flex"
        >
          <ArrowLeft size={16} />
          Zpět na hlavní stránku
        </Link>
      </div>
    </div>
  );
}
