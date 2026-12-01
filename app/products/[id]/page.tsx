import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReviewsSection from "./ReviewsSection";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found",
      description: "This product is not available in the ShipYard catalog.",
    };
  }

  return {
    title: product.name,
    description: product.tagline,
  };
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
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            className="detail-img"
            priority
          />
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
      <ReviewsSection productName={product.name} />
    </main>
  );
}
