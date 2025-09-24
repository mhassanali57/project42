// app/amazon/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "amazon",
  title: "Amazon — Hassan",
  heroTitle: "Welcome to Hassan's Amazon",
  categories: ["Electronics", "Books", "Fashion", "Home", "Toys", "Sports"],
  products: [
    {
      title: "Hassan's Laptop",
      price: "$999",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Hassan's Smartwatch",
      price: "$199",
      img: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Hassan's Shoes",
      price: "$89",
      img: "https://images.unsplash.com/photo-1528701800489-20be9c2a03ca?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Hassan's Headphones",
      price: "$149",
      img: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?auto=format&fit=crop&w=600&q=80"
    }
  ]
};

const Header: React.FC = () => (
  <header className="bg-gray-900 text-white">
    <div className="flex items-center justify-between px-6 py-3">
      <h1 className="text-2xl font-bold">Amazon Hassan</h1>
      <input
        type="text"
        placeholder="Search Hassan's Products"
        className="px-3 py-2 w-1/2 rounded-md text-black"
      />
      <div className="flex items-center gap-6">
        <span>📦 Orders</span>
        <span>🛒 Cart</span>
      </div>
    </div>
    <nav className="bg-gray-800 text-sm px-6 py-2 flex gap-6 overflow-x-auto">
      {SITE_CONFIG.categories.map((c, i) => (
        <a key={i} href="#" className="hover:underline">
          {c}
        </a>
      ))}
    </nav>
  </header>
);

const Hero: React.FC = () => (
  <section className="relative">
    <img
      src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80"
      alt="Hero"
      className="w-full h-64 object-cover"
    />
    <h2 className="absolute bottom-6 left-6 text-3xl font-bold text-white">
      Shop Hassan's Best Deals
    </h2>
  </section>
);

const ProductCard: React.FC<{ title: string; price: string; img: string }> = ({
  title,
  price,
  img
}) => (
  <div className="bg-white rounded-lg shadow p-4 flex flex-col">
    <img src={img} alt={title} className="h-40 object-cover rounded" />
    <h3 className="mt-3 font-medium flex-1">{title}</h3>
    <p className="text-lg font-bold">{price}</p>
    <button className="mt-3 bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded">
      Add to Cart
    </button>
  </div>
);

const Products: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <main className="bg-gray-100 py-10 px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
    {config.products.map((p, i) => (
      <ProductCard key={i} {...p} />
    ))}
  </main>
);

const Footer: React.FC = () => (
  <footer className="bg-gray-900 text-white py-10">
    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
      <div>
        <h4 className="font-bold mb-3">Get to Know Hassan</h4>
        <ul className="space-y-2">
          <li>About Hassan</li>
          <li>Careers</li>
          <li>Press</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-3">Make Money with Hassan</h4>
        <ul className="space-y-2">
          <li>Sell on Hassan</li>
          <li>Affiliate Program</li>
          <li>Advertising</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-3">Hassan Payments</h4>
        <ul className="space-y-2">
          <li>Payment Methods</li>
          <li>Gift Cards</li>
          <li>Reload Balance</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-3">Let Us Help You</h4>
        <ul className="space-y-2">
          <li>Your Orders</li>
          <li>Returns</li>
          <li>Customer Service</li>
        </ul>
      </div>
    </div>
    <p className="text-center mt-6 text-xs">
      © {new Date().getFullYear()} Amazon Hassan
    </p>
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <Products config={config} />
      <Footer />
    </div>
  );
}
