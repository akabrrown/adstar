import Head from "next/head";
import billboards from "@/lib/mock/billboards.json";
import type { Billboard } from "@/lib/types/billboard";
import { notFound } from "next/navigation";

export const generateMetadata = ({ params }: { params: { id: string } }) => {
  const billboard = (billboards as Billboard[]).find((b) => b.id.toString() === params.id);
  return {
    title: billboard ? `${billboard.title} – ADStar` : "Billboard not found",
    description: billboard ? billboard.description : "Billboard not found",
  };
};

export default function BillboardDetail({ params }: { params: { id: string } }) {
  const billboard = (billboards as Billboard[]).find((b) => b.id.toString() === params.id);
  if (!billboard) {
    notFound();
    return null;
  }
  return (
    <>
      <Head>
        <title>{billboard.title} – ADStar</title>
        <meta name="description" content={billboard.description} />
      </Head>
      <section className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">{billboard.title}</h1>
        <img src={billboard.image} alt={billboard.title} className="w-full h-64 object-cover rounded mb-4" />
        <p className="mb-2"><strong>Location:</strong> {billboard.location}, {billboard.city}</p>
        <p className="mb-2"><strong>Size:</strong> {billboard.size}</p>
        <p className="mb-2"><strong>Price:</strong> ${billboard.price}</p>
        <p>{billboard.description}</p>
      </section>
    </>
  );
}
