import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "Gear for builders, runners, and explorers",
  description:
    "Browse sneakers, audio, wearables, and everyday gadgets in the ShipYard catalog.",
};

export default function HomePage() {
  return (
    <main className="container">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Good gear. Better days.</p>
          <h1 className="hero-title">ShipYard</h1>
          <p className="hero-sub">
            Gear for people who build, run, and explore.
          </p>
        </div>
        <div className="hero-mark" aria-hidden="true">
          <span>SY</span>
          <span className="hero-mark-dot" />
        </div>
      </header>

      <section aria-labelledby="products-heading">
        <div className="section-head">
          <div>
            <p className="eyebrow">Curated essentials</p>
            <h2 className="section-title" id="products-heading">
              All products
            </h2>
          </div>
          <span className="section-count">
            {products.length.toString().padStart(2, "0")} items
          </span>
        </div>

        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <span>ShipYard Supply Co.</span>
        <span>Built for wherever you&apos;re headed.</span>
      </footer>
    </main>
  );
}
