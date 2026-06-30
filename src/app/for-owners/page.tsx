import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Owners – ADStar GH",
  description: "Learn how billboard owners can list and monetize their screens with ADStar GH.",
};

export default function ForOwnersPage() {
  return (
    <main className="flex flex-col items-center py-20 px-4 md:px-8">
      <section className="max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-6">For Billboard Owners</h1>
        <p className="text-lg text-gray-600 mb-8">
          Turn empty billboards into a revenue stream. List inventory, get verified bookings, and let us handle playback.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-3">List Your Billboard</h2>
            <p className="text-gray-600">Add location, size, price – AI instantly verifies compliance.</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold mb-3">Earn Revenue</h2>
            <p className="text-gray-600">Receive bookings from verified advertisers and track earnings in real‑time.</p>
          </div>
        </div>
        <div className="mt-8">
          <a href="#contact" className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition">
            Get Started →
          </a>
        </div>
      </section>
    </main>
  );
}
