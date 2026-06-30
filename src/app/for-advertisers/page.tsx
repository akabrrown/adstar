import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Advertisers – ADStar GH",
  description: "Learn how advertisers can benefit from ADStar GH's billboard platform.",
};

export default function AdvertisersPage() {
  return (
    <main className="flex flex-col items-center py-20 px-4 md:px-8">
      <section className="max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-6">For Advertisers</h1>
        <p className="text-lg text-gray-600 mb-8">
          Reach your target audience across Ghana with premium billboard placements.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-3">Targeted Reach</h2>
            <p className="text-gray-600">Choose locations by city, road, and audience demographics.</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-3">AI‑Verified Creative</h2>
            <p className="text-gray-600">Upload your artwork and get instant compliance checks.</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-3">Real‑Time Analytics</h2>
            <p className="text-gray-600">Track impressions and performance live.</p>
          </div>
        </div>
        <div className="mt-8">
          <a href="#billboards" className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition">
            Browse Billboards →
          </a>
        </div>
      </section>
    </main>
  );
}
