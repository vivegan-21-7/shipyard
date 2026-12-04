import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import { products, categories } from "./data/products";

export const metadata: Metadata = {
  title: "ShipYard: Gear for builders, runners, and explorers",
  description:
    "Browse sneakers, audio, wearables, and gadgets in the ShipYard catalog.",
};

export default function HomePage() {
  const avgRating = (
    products.reduce((sum, p) => sum + p.rating, 0) / products.length
  ).toFixed(1);

  return (
    <main>
      {/* Full-width gradient hero with quick catalog stats. */}
      <header className="hero">
        <div className="hero-inner">
          <span className="hero-kicker">New season gear</span>
          <h1 className="hero-title">Build. Run. Explore.</h1>
          <p className="hero-sub">
            ShipYard stocks the gear that keeps up with you, from trail shoes to
            pocket cameras.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">{products.length}</span>
              <span className="stat-label">Products</span>
            </div>
            <div className="stat">
              <span className="stat-num">{categories.length}</span>
              <span className="stat-label">Categories</span>
            </div>
            <div className="stat">
              <span className="stat-num">{avgRating}★</span>
              <span className="stat-label">Avg rating</span>
            </div>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span>👟</span>
          <span>🎧</span>
          <span>⌚</span>
          <span>📷</span>
        </div>
      </header>

      <div className="container">
        {/* Category chips: static anchors that jump to each section. */}
        <nav className="chips" aria-label="Product categories">
          <a className="chip chip-active" href="#all">
            All
          </a>
          {categories.map((category) => (
            <a key={category} className="chip" href={`#${category}`}>
              {category}
            </a>
          ))}
        </nav>

        <section id="all">
          <div className="section-head">
            <h2 className="section-title">All products</h2>
            <span className="section-count">{products.length} items</span>
          </div>

          {/* Responsive grid: one card per product, straight from data. */}
          <div className="grid">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                preload={index === 0}
              />
            ))}
          </div>
        </section>

        {/* Category sections so shoppers can browse by gear type. */}
        {categories.map((category) => {
          const inCategory = products.filter((p) => p.category === category);
          return (
            <section key={category} id={category} className="cat-section">
              <div className="section-head">
                <h2 className="section-title">{category}</h2>
                <span className="section-count">{inCategory.length} items</span>
              </div>
              <div className="grid">
                {inCategory.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
