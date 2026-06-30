import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works – ADStar GH",
  description: "Discover how ADStar GH streamlines billboard advertising for advertisers and owners.",
};

export default function HowItWorksPage() {
  return (
    <main className="flex flex-col items-center py-20 px-4 md:px-8">
      <section className="max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-6">How It Works</h1>
        <p className="text-lg text-gray-600 mb-8">
          ADStar GH connects advertisers with premium billboard locations across Ghana in three simple steps.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-3">1. Choose a Billboard</h2>
            <p className="text-gray-600">Browse our curated list of locations, filter by city, size, or price.</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-3">2. Upload Creative</h2>
            <p className="text-gray-600">Upload your artwork, let our AI verify compliance instantly.</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-3">3. Launch &amp; Track</h2>
            <p className="text-gray-600">Your campaign goes live automatically, with real‑time reach analytics.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
