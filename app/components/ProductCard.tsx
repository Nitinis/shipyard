import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art" style={{ backgroundColor: product.accent }}>
        <span className="card-art-label">{product.category}</span>
        <Image
          src={product.image}
          alt={product.name}
          width={460}
          height={345}
          className="card-img"
          sizes="(max-width: 420px) 100vw, (max-width: 700px) 50vw, (max-width: 1120px) 33vw, 260px"
        />
        <span className="card-art-id">№ {product.id.slice(0, 2).toUpperCase()}</span>
      </div>
      <div className="card-body">
        <div className="card-heading">
          <h3 className="card-name">{product.name}</h3>
          <span className="card-price">${product.price}</span>
        </div>
        <p className="card-tagline">{product.tagline}</p>
        <span className="card-link-label">
          Explore item <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}
