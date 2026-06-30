import Head from 'next/head';

export const metadata = {
  title: 'Pricing – ADStar',
  description: 'Explore ADStar pricing plans for advertisers and owners.',
};

export default function PricingPage() {
  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <section className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-6 text-center">Pricing</h1>
        <p className="mb-8 text-lg text-center">
          Simple, transparent pricing for every need.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-3">Advertisers</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Pay‑per‑impression model</li>
              <li>Flat‑rate campaign packages</li>
              <li>No hidden fees</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-3">Owners</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Revenue share per booking</li>
              <li>Free listing</li>
              <li>Optional management service</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
