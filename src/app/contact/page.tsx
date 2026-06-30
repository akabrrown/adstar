import Head from 'next/head';

export const metadata = {
  title: 'Contact – ADStar',
  description: 'Get in touch with the ADStar team. Placeholder form.',
};

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <section className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
        <p className="mb-8 text-lg">
          This is a placeholder contact form. It does not send emails.
        </p>
        <form className="grid gap-4 max-w-lg">
          <input type="text" placeholder="Your name" className="border rounded p-2" disabled />
          <input type="email" placeholder="Your email" className="border rounded p-2" disabled />
          <textarea placeholder="Your message" rows={5} className="border rounded p-2" disabled />
          <button type="submit" className="bg-primary text-white py-2 px-4 rounded disabled:opacity-50" disabled>
            Submit (placeholder)
          </button>
        </form>
      </section>
    </>
  );
}
