"use client";

const ratings = [
  { stars: 5, percentage: 78 },
  { stars: 4, percentage: 16 },
  { stars: 3, percentage: 4 },
  { stars: 2, percentage: 1 },
  { stars: 1, percentage: 1 },
];

const reviews = [
  {
    quote: "Thoughtful design, excellent materials, and it works exactly as promised.",
    author: "Morgan L.",
    detail: "Verified buyer · 2 weeks ago",
  },
  {
    quote: "A genuinely useful piece of kit. It has earned a permanent spot in my daily routine.",
    author: "Jamie R.",
    detail: "Verified buyer · 1 month ago",
  },
];

export default function Reviews({ productName }: { productName: string }) {
  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div className="reviews-heading">
        <div>
          <p className="eyebrow">From the community</p>
          <h2 className="reviews-title" id="reviews-title">
            Reviews for {productName}
          </h2>
        </div>
        <p className="reviews-summary">
          <strong className="reviews-score">4.8</strong>
          <span>out of 5 · 126 reviews</span>
        </p>
      </div>

      <div className="reviews-content">
        <div className="review-bars" aria-label="Rating distribution">
          {ratings.map(({ stars, percentage }) => (
            <div className="review-bar-row" key={stars}>
              <span>{stars} star</span>
              <span className="review-bar-track">
                <span
                  className="review-bar-fill"
                  style={{ width: `${percentage}%` }}
                />
              </span>
              <span>{percentage}%</span>
            </div>
          ))}
        </div>

        <div className="review-quotes">
          {reviews.map(({ quote, author, detail }) => (
            <blockquote className="review-quote" key={author}>
              <p>&ldquo;{quote}&rdquo;</p>
              <footer>
                <span>{author}</span>
                <span>{detail}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
