export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-sand-100">
      <div className="flex flex-col items-center gap-4">
        <div className="font-serif text-2xl text-ink/30 animate-pulse">
          STAVIRA<span className="text-accent">.</span>
        </div>
        <div className="w-8 h-0.5 bg-accent/30 animate-pulse rounded-full" />
      </div>
    </div>
  );
}
