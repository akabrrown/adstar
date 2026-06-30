import React from "react";

// Mock data for billboards
const mockBillboards = [
  {
    id: "1",
    city: "Accra",
    location: "Liberation Road",
    size: "12m × 4m",
    price: "GHS 3,500/month",
    image: "/images/billboard1.jpg",
    available: true,
  },
  {
    id: "2",
    city: "Kumasi",
    location: "Ahodwo",
    size: "10m × 3m",
    price: "GHS 2,800/month",
    image: "/images/billboard2.jpg",
    available: false,
  },
  {
    id: "3",
    city: "Tamale",
    location: "Grobana Road",
    size: "8m × 2.5m",
    price: "GHS 2,200/month",
    image: "/images/billboard3.jpg",
    available: true,
  },
];

function HeroSection() {
  return (
    <section className="min-h-screen bg-orange-50 text-ink flex items-center justify-center py-20">
      <div className="max-w-4xl text-center md:text-left">
        <p className="text-sm font-medium text-orange-600 uppercase mb-2">
          Ghana's #1 Billboard Platform
        </p>
        <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-4 text-black">
          Put Your Brand <span className="text-black">Where Ghana Looks.</span>
        </h1>
        <p className="text-gray-700 mb-6 max-w-lg">
          Adstar GH is the intelligent outdoor advertising network connecting businesses to premium billboard locations across Ghana — powered by AI.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a href="#billboards" className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition">
            Browse Billboards →
          </a>
          <a href="#list" className="border border-orange-600 text-orange-600 hover:bg-orange-50 font-semibold py-3 px-6 rounded-lg transition">
            List Your Billboard
          </a>
        </div>
        <div className="flex space-x-6 mt-8 text-sm text-gray-600">
          <span>500+ Screens</span>
          <span>·</span>
          <span>50+ Cities</span>
          <span>·</span>
          <span>AI‑Verified Campaigns</span>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    { icon: "🔍", title: "Smart Location Search", desc: "Find the perfect billboard by city, road, or audience type." },
    { icon: "🤖", title: "AI Media Verification", desc: "Instantly verify creative compliance and brand consistency." },
    { icon: "📊", title: "Real‑Time Tracking", desc: "Monitor reach, impressions, and campaign health live." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">What is Adstar GH?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-6 border rounded-lg shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedBillboards() {
  return (
    <section id="billboards" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Billboard Locations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockBillboards.map((b) => (
            <div key={b.id} className="bg-white rounded-xl border shadow-sm overflow-hidden hover:shadow-md transition">
              <img src={b.image} alt={b.location} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">{b.location}</h3>
                <p className="text-sm text-gray-500 mb-1">{b.city}</p>
                <p className="text-sm text-gray-700 mb-1">{b.size}</p>
                <p className="text-orange-600 font-medium mb-2">{b.price}</p>
                <a href="#" className="text-orange-500 hover:underline">View Billboard →</a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href="#" className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition">
            Browse All Billboards →
          </a>
        </div>
      </div>
    </section>
  );
}

function SplitPanelSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Advertisers Panel */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-orange-600 text-white p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">For Advertisers</h3>
            <p className="mb-4">Reach Ghana Wherever They Are.</p>
            <ul className="list-disc list-inside mb-4">
              <li>Search billboards by city, road, or audience type.</li>
              <li>Upload your creative. Launch in minutes.</li>
            </ul>
            <a href="#" className="inline-block bg-white text-orange-600 font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition">
              Start Advertising →
            </a>
          </div>
          <div className="flex justify-center">
            <img src="/images/advertisers-illustration.jpg" alt="Advertisers" className="max-w-full h-48 object-contain" />
          </div>
        </div>
        {/* Owners Panel */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center order-2 md:order-1">
            <img src="/images/owners-illustration.jpg" alt="Owners" className="max-w-full h-48 object-contain" />
          </div>
          <div className="bg-orange-50 text-ink p-8 rounded-lg order-1 md:order-2">
            <h3 className="text-2xl font-bold mb-4">For Billboard Owners</h3>
            <p className="mb-4 text-gray-700">Turn Your Screens Into Revenue.</p>
            <ul className="list-disc list-inside mb-4 text-gray-700">
              <li>Register your inventory on Adstar.</li>
              <li>Receive verified booking requests.</li>
              <li>Optionally let us fully manage playback.</li>
            </ul>
            <a href="#" className="inline-block bg-orange-600 font-semibold py-2 px-4 rounded-lg hover:bg-orange-700 transition">
              List Your Billboard →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function AICalloutSection() {
  return (
    <section className="py-20 bg-orange-50 text-ink text-center">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm font-medium text-orange-600 uppercase mb-2">Powered by AI</p>
        <h2 className="text-4xl font-bold mb-4">
          Our system verifies your creative, predicts your reach, and recommends the right screens. Automatically.
        </h2>
        <p className="text-gray-700 mb-6">
          No guesswork. No manual approvals. No delays.
        </p>
        <a href="#" className="inline-block bg-orange-600 hover:bg-orange-700 font-semibold py-3 px-6 rounded-lg transition">
          Learn How It Works →
        </a>
      </div>
    </section>
  );
}

function StatsBarSection() {
  return (
    <section className="py-12 bg-orange-600 text-white">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div>
          <p className="text-2xl font-bold">500+</p>
          <p>Billboards</p>
        </div>
        <div>
          <p className="text-2xl font-bold">50+</p>
          <p>Cities</p>
        </div>
        <div>
          <p className="text-2xl font-bold">3 Days</p>
          <p>Avg. Launch Time</p>
        </div>
        <div>
          <p className="text-2xl font-bold">AI‑First</p>
          <p>Platform</p>
        </div>
      </div>
    </section>
  );
}

function FinalCTABanner() {
  return (
    <section className="py-20 bg-white text-center">
      <h2 className="text-3xl font-bold mb-4">Ready to put your brand on Ghana's streets?</h2>
      <p className="text-gray-600 mb-6 max-w-xl mx-auto">
        Join hundreds of businesses advertising smarter with Adstar GH.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <a href="#billboards" className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition">
          Browse Billboards →
        </a>
        <a href="#contact" className="border border-orange-600 text-orange-600 hover:bg-orange-50 font-semibold py-3 px-6 rounded-lg transition">
          Talk to Us
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      <HeroSection />
      <FeaturesSection />
      <FeaturedBillboards />
      <SplitPanelSection />
      <AICalloutSection />
      <StatsBarSection />
      <FinalCTABanner />
    </div>
  );
}
