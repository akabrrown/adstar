import React from "react";
import { Metadata } from "next";
import billboards from "@/lib/mock/billboards.json";

export const metadata: Metadata = {
  title: "Billboards – ADStar GH",
  description: "Browse all billboard locations available on ADStar GH.",
};

export default function BillboardsPage() {
  return (
    <main className="flex flex-col items-center py-20 px-4 md:px-8">
      <section className="max-w-5xl w-full">
        <h1 className="text-4xl font-bold text-center mb-8">All Billboards</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {billboards.map((b) => (
            <div key={b.id} className="bg-white rounded-lg shadow p-4 flex flex-col">
              <img src={b.image} alt={b.location} className="w-full h-48 object-cover rounded" />
              <h2 className="mt-3 font-semibold text-lg">{b.location}, {b.city}</h2>
              <p className="text-sm text-gray-500">{b.size}</p>
              <p className="text-orange-600 font-medium">{b.price}</p>
              <p className="mt-2 text-sm">
                {b.available ? "Available" : "Booked"}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
