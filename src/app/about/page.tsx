import Head from "next/head";
import { Card } from "@/components/ui/Card";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About • ADStar</title>
        <meta
          name="description"
          content="Learn about ADStar's mission, vision, and the problem we solve for advertisers and billboard owners."
        />
      </Head>
      <main className="flex min-h-screen items-center justify-center p-8 bg-surface">
        <Card
          title="About ADStar"
          description="ADStar connects advertisers with high‑impact roadside billboards, creating a seamless marketplace that maximises reach for campaigns and revenue for owners."
          className="max-w-2xl"
        />
      </main>
    </>
  );
}
