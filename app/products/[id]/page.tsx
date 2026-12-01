import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="container detail-container">
      <Link href="/" className="back-link">
        <span aria-hidden="true">←</span> Back to catalog
      </Link>

      <article className="detail">
        <div className="detail-art" style={{ backgroundColor: product.accent }}>
          <span className="detail-art-label">{product.category}</span>
          <span className="detail-emoji" aria-hidden="true">
            {product.emoji}
          </span>
          <span className="detail-art-id">SHIPYARD / {product.id}</span>
        </div>
        <div className="detail-body">
          <p className="eyebrow">A ShipYard essential</p>
          <h1 className="detail-name">{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <span className="detail-price">${product.price}</span>
          <p className="detail-desc">{product.description}</p>

          <div className="detail-specs-block">
            <h2 className="detail-specs-title">Details</h2>
            <ul className="detail-specs">
              {product.specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          </div>

          <Link href="/" className="detail-cta">
            Browse the collection <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>
    </main>
  );
}
