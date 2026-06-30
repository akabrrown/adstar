import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-orange-50 text-ink py-20 md:py-32 relative overflow-hidden">
      {/* Radial orange gradient */}
      <div className="absolute inset-0 opacity-30 bg-gradient-radial from-brand-orange to-transparent pointer-events-none" />
      <div className="container mx-auto flex flex-col md:flex-row items-center px-4">
        {/* Text block */}
        <div className="md:w-1/2 space-y-6">
          <p className="text-sm font-medium uppercase tracking-wide text-brand-orange-light">
            Ghana's #1 Billboard Platform
          </p>
          <h1 className="text-4xl md:text-5xl font-black">
            Put Your Brand <span className="text-white">Where Ghana Looks.</span>
          </h1>
          <p className="text-ink-muted max-w-md">
            Adstar GH is the intelligent outdoor advertising network connecting businesses to premium billboard locations across Ghana — powered by AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/billboards"
              className="inline-block bg-brand-orange text-white rounded-xl px-6 py-3 font-semibold hover:bg-brand-orange-dark"
            >
              Browse Billboards →
            </Link>
            <Link
              href="/contact"
              className="inline-block border border-brand-orange text-brand-orange rounded-xl px-6 py-3 font-semibold hover:bg-brand-orange-light"
            >
              List Your Billboard
            </Link>
          </div>
        </div>
        {/* Image placeholder */}
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <Image
            src="/hero-map.png"
            alt="Map of Ghana with billboard locations"
            width={500}
            height={400}
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
