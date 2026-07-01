'use client';

import { useState, useEffect } from 'react';
import { Star, MessageSquare, User, Send, CheckCircle } from 'lucide-react';
import { Review } from '@/types';

interface ProductReviewsProps {
  productId: string;
  productName: string;
}

const LABELS = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

function storageKey(id: string) {
  return `tasteroots-reviews-${id}`;
}

function StarRow({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const cls = size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-6 h-6' : 'w-4 h-4';
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${cls} ${n <= rating ? 'text-amber-500 fill-amber-500' : 'text-stone-200 fill-stone-200'}`}
        />
      ))}
    </div>
  );
}

export default function ProductReviews({ productId, productName }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [author, setAuthor] = useState('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey(productId));
      if (raw) setReviews(JSON.parse(raw));
    } catch {}
  }, [productId]);

  function persist(updated: Review[]) {
    setReviews(updated);
    localStorage.setItem(storageKey(productId), JSON.stringify(updated));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0) { setError('Please select a star rating.'); return; }
    if (!comment.trim()) { setError('Please write a comment.'); return; }

    const next: Review = {
      id: Date.now().toString(),
      productId,
      author: author.trim() || 'Anonymous',
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };

    persist([next, ...reviews]);
    setRating(0);
    setAuthor('');
    setComment('');
    setError('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  const avg = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
      <div className="bg-white rounded-3xl border border-amber-100 shadow-sm overflow-hidden">

        {/* Header */}
        <div className="px-8 py-6 border-b border-amber-100 flex items-center gap-3">
          <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <MessageSquare className="w-5 h-5 text-amber-700" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-stone-900">Customer Reviews</h2>
            <p className="text-sm text-stone-500">
              {reviews.length === 0
                ? `Be the first to review ${productName}`
                : `${reviews.length} review${reviews.length !== 1 ? 's' : ''}`}
            </p>
          </div>
          {reviews.length > 0 && (
            <div className="flex items-center gap-2">
              <StarRow rating={Math.round(avg)} size="md" />
              <span className="font-bold text-stone-900 text-lg">{avg.toFixed(1)}</span>
            </div>
          )}
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* LEFT — Rating breakdown + review list */}
          <div className="space-y-6">

            {/* Breakdown bar chart */}
            {reviews.length > 0 && (
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((n) => {
                  const count = reviews.filter((r) => r.rating === n).length;
                  return (
                    <div key={n} className="flex items-center gap-3">
                      <StarRow rating={n} size="sm" />
                      <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full transition-all duration-500"
                          style={{ width: `${(count / reviews.length) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-stone-400 w-4 text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Review cards */}
            {reviews.length === 0 ? (
              <div className="text-center py-12">
                <Star className="w-12 h-12 text-stone-200 fill-stone-200 mx-auto mb-3" />
                <p className="text-stone-500 text-sm">No reviews yet.</p>
                <p className="text-stone-400 text-xs mt-1">Share your experience!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((r) => (
                  <div key={r.id} className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-amber-700" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-stone-900">{r.author}</p>
                          <p className="text-[11px] text-stone-400">
                            {new Date(r.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                      <StarRow rating={r.rating} size="sm" />
                    </div>
                    <p className="text-stone-700 text-sm leading-relaxed">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — Write a review form */}
          <div>
            <h3 className="text-lg font-bold text-stone-900 mb-5">Write a Review</h3>
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Star picker */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Your Rating <span className="text-red-400">*</span>
                </label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHover(n)}
                      onMouseLeave={() => setHover(0)}
                      aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
                      className="transition-transform hover:scale-110 focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          n <= (hover || rating)
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-stone-200 fill-stone-200'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {(hover || rating) > 0 && (
                  <p className="text-xs text-amber-700 font-medium mt-1.5">
                    {LABELS[hover || rating]}
                  </p>
                )}
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Your Name{' '}
                  <span className="text-stone-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Anonymous"
                  maxLength={50}
                  className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition shadow-sm"
                />
              </div>

              {/* Comment */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Your Review <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={`Share your experience with ${productName}...`}
                  maxLength={500}
                  rows={4}
                  className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition resize-none shadow-sm"
                />
                <p className="text-right text-[11px] text-stone-400 mt-1">
                  {comment.length}/500
                </p>
              </div>

              {/* Error */}
              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className={`w-full flex items-center justify-center gap-2 font-bold py-3.5 rounded-2xl transition-all text-sm shadow ${
                  submitted
                    ? 'bg-green-600 text-white cursor-default'
                    : 'bg-amber-600 hover:bg-amber-700 text-white'
                }`}
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Thank you for your review!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Review
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
