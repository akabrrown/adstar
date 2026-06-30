import Head from 'next/head';

export const metadata = {
  title: 'FAQ – ADStar',
  description: 'Frequently asked questions about ADStar platform.',
};

export default function FAQPage() {
  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <section className="max-w-3xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8 text-center">Frequently Asked Questions</h1>
        <div className="space-y-4">
          {/* Simple FAQ items */}
          <details className="border rounded p-4 bg-white shadow-sm">
            <summary className="font-medium cursor-pointer">How does ADStar match advertisers with owners?</summary>
            <p className="mt-2 text-gray-600">
              Our AI‑powered engine analyses campaign targeting criteria and matches them with billboard inventory that fits the reach and demographic goals.
            </p>
          </details>
          <details className="border rounded p-4 bg-white shadow-sm">
            <summary className="font-medium cursor-pointer">Do owners need to install any hardware?</summary>
            <p className="mt-2 text-gray-600">
              No. We work with existing digital signage providers and integrate via API to schedule ad playback.
            </p>
          </details>
          <details className="border rounded p-4 bg-white shadow-sm">
            <summary className="font-medium cursor-pointer">What payment methods are supported?</summary>
            <p className="mt-2 text-gray-600">
              Credit cards, ACH transfers and cryptocurrency are accepted for advertiser purchases.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
