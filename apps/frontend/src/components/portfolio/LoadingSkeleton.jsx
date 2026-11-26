const Block = ({ className }) => (
  <div className={`rounded-md bg-[var(--surface-raised)] ${className}`} />
);

export default function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-[var(--surface-page)]">
      {/* Nav skeleton */}
      <div className="border-b border-[var(--hairline)] h-16">
        <div className="max-w-6xl mx-auto px-6 md:px-12 h-full flex items-center justify-between">
          <Block className="w-36 h-6" />
          <div className="hidden md:flex items-center gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <Block key={i} className="w-16 h-4" />
            ))}
          </div>
          <Block className="w-20 h-9" />
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-24 pb-16">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Block className="w-48 h-4" />
            <Block className="w-4/5 h-14" />
            <Block className="w-full max-w-lg h-6" />
            <div className="flex gap-3 pt-2">
              <Block className="w-28 h-11" />
              <Block className="w-28 h-11" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <Block className="w-full h-72 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
