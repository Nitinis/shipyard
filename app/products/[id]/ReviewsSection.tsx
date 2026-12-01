"use client";

import dynamic from "next/dynamic";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p className="reviews-loading">Loading customer reviews…</p>,
});

export default function ReviewsSection({
  productName,
}: {
  productName: string;
}) {
  return <Reviews productName={productName} />;
}
