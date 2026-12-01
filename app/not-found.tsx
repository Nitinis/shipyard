import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container notfound">
      <p className="eyebrow">404 / Off the map</p>
      <h1 className="notfound-title">Product not found</h1>
      <p className="notfound-sub">
        We couldn&apos;t find that item. It may have moved on to its next
        adventure.
      </p>
      <Link href="/" className="back-link">
        <span aria-hidden="true">←</span> Back to catalog
      </Link>
    </main>
  );
}
