"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-sand-100 px-6">
      <div className="text-center max-w-md">
        <p className="font-serif text-6xl text-accent leading-none">!</p>
        <h2 className="mt-4 font-serif text-3xl text-ink">Něco se pokazilo</h2>
        <p className="mt-3 text-ink-muted">
          Omlouváme se za technické obtíže. Zkuste to prosím znovu.
        </p>
        <div className="mt-8 flex gap-3 justify-center">
          <button onClick={reset} className="btn-primary">
            Zkusit znovu
          </button>
          <Link href="/" className="btn-outline">
            Domů
          </Link>
        </div>
      </div>
    </div>
  );
}
