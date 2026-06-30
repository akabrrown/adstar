import Head from 'next/head';

export const metadata = { title: 'Blog – ADStar', description: 'Read the latest news and updates from ADStar.' };

export default function BlogPage() {
  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name='description' content={metadata.description} />
      </Head>
      <section className='max-w-4xl mx-auto py-12 px-4'>
        <h1 className='text-4xl font-bold mb-6'>Blog</h1>
        <p className='text-lg'>Static blog posts will be added here in the future.</p>
      </section>
    </>
  );
}
