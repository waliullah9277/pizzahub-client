"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Pizza,
  Star,
  MessageSquare,
  Send,
  Utensils,
} from "lucide-react";
import { toast } from "sonner";

import { useSession } from "@/lib/auth-client";
import {
  getMenuItemDetails,
  submitMenuRating,
  type RatingSummary,
  type CustomerReview,
} from "@/services/menu.service";
import type { MenuItem } from "@/types/menu.types";
import OrderForm from "@/components/menu/order-form";
import { createOrder } from "@/services/order.service";
import FavoriteButton from "@/components/shared/favorite-button";

const emptyRatingSummary: RatingSummary = {
  averageRating: 0,
  totalRatings: 0,
  userRating: null,
  starDistribution: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  },
};

export default function MenuDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: session, isPending: sessionLoading } = useSession();

  const [menuItem, setMenuItem] = useState<MenuItem | null>(null);
  const [ratingSummary, setRatingSummary] =
    useState<RatingSummary>(emptyRatingSummary);
  const [reviews, setReviews] = useState<CustomerReview[]>([]);

  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState("");

  const [loading, setLoading] = useState(true);
  const [ratingLoading, setRatingLoading] = useState(false);
  const [error, setError] = useState("");

  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const [isOrderSubmitting, setIsOrderSubmitting] = useState(false);

  const isCustomer = session?.user?.role === "customer";

  // Redirect users who are not logged in.
  useEffect(() => {
    if (!sessionLoading && !session) {
      router.replace("/login");
    }
  }, [session, sessionLoading, router]);

  // Fetch pizza details and reviews.
  useEffect(() => {
    if (sessionLoading || !session || !id) return;

    let isMounted = true;

    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMenuItemDetails(id);

        if (!isMounted) return;

        setMenuItem(data.menuItem);
        setRatingSummary(data.ratingSummary);
        setReviews(data.reviews || []);

        setSelectedRating(data.ratingSummary.userRating?.rating || 0);
        setReviewText(data.ratingSummary.userRating?.review || "");
      } catch (error) {
        if (!isMounted) return;

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load pizza details.",
        );
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchDetails();

    return () => {
      isMounted = false;
    };
  }, [id, session, sessionLoading]);

  // Submit or update a customer review.
  const handleReviewSubmit = async () => {
    if (!session) {
      router.replace("/login");
      return;
    }

    if (!isCustomer) {
      toast.error("Only customers can submit reviews.");
      return;
    }

    if (selectedRating < 1 || selectedRating > 5) {
      toast.error("Please select a star rating.");
      return;
    }

    if (!reviewText.trim()) {
      toast.error("Please write your review.");
      return;
    }

    if (reviewText.trim().length > 500) {
      toast.error("Review cannot exceed 500 characters.");
      return;
    }

    try {
      setRatingLoading(true);

      const result = await submitMenuRating(
        id,
        selectedRating,
        reviewText.trim(),
      );

      toast.success(result.message);

      const updatedData = await getMenuItemDetails(id);

      setMenuItem(updatedData.menuItem);
      setRatingSummary(updatedData.ratingSummary);
      setReviews(updatedData.reviews || []);
      setSelectedRating(updatedData.ratingSummary.userRating?.rating || 0);
      setReviewText(updatedData.ratingSummary.userRating?.review || "");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to submit your review.",
      );
    } finally {
      setRatingLoading(false);
    }
  };


  const handleOrderSubmit = async (orderData: {
    deliveryDate: string;
    deliveryAddress: string;
    message: string;
  }) => {
    if (!session || session.user.role !== "customer") {
      toast.error("Only customers can place orders.");
      return;
    }

    if (!menuItem?._id) {
      toast.error("Pizza information is unavailable.");
      return;
    }

    try {
      setIsOrderSubmitting(true);

      const response = await createOrder({
        itemId: String(menuItem._id),
        deliveryDate: orderData.deliveryDate,
        deliveryAddress: orderData.deliveryAddress,
        message: orderData.message,
      });

      toast.success(response.message);

      setIsOrderFormOpen(false);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to place your order.";

      toast.error(errorMessage);
    } finally {
      setIsOrderSubmitting(false);
    }
  };

  // Loading state.
  if (sessionLoading || !session || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-4 text-sm text-muted-foreground">
            Loading pizza details...
          </p>
        </div>
      </div>
    );
  }

  // Error state.
  if (error || !menuItem) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <Pizza className="mb-4 h-14 w-14 text-muted-foreground" />

        <h2 className="text-2xl font-bold">Pizza Not Found</h2>

        <p className="mt-2 text-muted-foreground">
          {error || "The pizza you are looking for is unavailable."}
        </p>

        <Link
          href="/menu"
          className="mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-white"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/menu"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
        >
          <ArrowLeft size={18} />
          Back to Menu
        </Link>

        {/* Pizza Information */}
        <section className="grid gap-10 lg:grid-cols-2">
          {/* Pizza Image */}
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-muted">
            {menuItem.images?.[0] ? (
              <Image
                src={menuItem.images[0]}
                alt={menuItem.itemName}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Pizza size={64} className="text-muted-foreground" />
              </div>
            )}
          </div>

          {/* Pizza Details */}
          <div className="flex flex-col justify-center">
            <span className="w-fit rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary">
              {menuItem.category}
            </span>

            <div className="mt-5 flex items-start justify-between gap-4">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {menuItem.itemName}
              </h1>

              <FavoriteButton
                itemId={menuItem._id}
                className="shrink-0 border border-[#F0DDE4]"
              />
            </div>

            <p className="mt-4 text-3xl font-bold text-primary">
              ৳{menuItem.price}
            </p>

            {/* Average Rating */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className={
                      star <= Math.round(ratingSummary.averageRating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted-foreground"
                    }
                  />
                ))}
              </div>

              <span className="font-semibold">
                {ratingSummary.averageRating.toFixed(1)}
              </span>

              <span className="text-sm text-muted-foreground">
                ({ratingSummary.totalRatings} reviews)
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin size={18} />
              {menuItem.location}
            </div>

            {/* Description */}
            <div className="mt-8 border-t border-border pt-6">
              <h2 className="text-lg font-bold">About This Pizza</h2>

              <p className="mt-3 leading-7 text-muted-foreground">
                {menuItem.description}
              </p>
            </div>

            {/* Restaurant Information */}
            <div className="mt-8 rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Utensils size={21} />
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Prepared by</p>

                  <h3 className="font-bold">{menuItem.vendorName}</h3>
                </div>
              </div>

              <p className="mt-3 text-sm text-muted-foreground">
                PizzaHub Restaurant
              </p>
            </div>

            {/* Order Button */}
            <button
              type="button"
              onClick={() => {
                if (!session) {
                  toast.info("Please login as a customer to place an order.");
                  return;
                }

                if (session.user.role !== "customer") {
                  toast.info("Only customers can place orders.");
                  return;
                }

                setIsOrderFormOpen(true);
              }}
              className="mt-8 w-full rounded-xl bg-primary px-6 py-4 font-bold text-white transition hover:opacity-90"
            >
              Order Now
            </button>
          </div>

          <OrderForm
            isOpen={isOrderFormOpen}
            onClose={() => setIsOrderFormOpen(false)}
            itemName={menuItem.itemName}
            isSubmitting={isOrderSubmitting}
            onSubmit={handleOrderSubmit}
          />
        </section>

        {/* Rating and Reviews Section */}
        <section className="mt-16 border-t border-border pt-12">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Customer Feedback
            </p>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Ratings & Reviews
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              See what customers think about this pizza.
            </p>
          </div>

          {/* Rating Overview */}
          <div className="grid gap-6 rounded-2xl border border-border bg-card p-6 md:grid-cols-2">
            {/* Average */}
            <div className="flex flex-col items-center justify-center border-b border-border pb-6 text-center md:border-b-0 md:border-r md:pb-0 md:pr-6">
              <p className="text-5xl font-bold tracking-tight">
                {ratingSummary.averageRating.toFixed(1)}
              </p>

              <div className="mt-3 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={21}
                    className={
                      star <= Math.round(ratingSummary.averageRating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted-foreground"
                    }
                  />
                ))}
              </div>

              <p className="mt-2 text-sm text-muted-foreground">
                Based on {ratingSummary.totalRatings}{" "}
                {ratingSummary.totalRatings === 1 ? "review" : "reviews"}
              </p>
            </div>

            {/* Star Distribution */}
            <div className="flex flex-col justify-center gap-3">
              {[5, 4, 3, 2, 1].map((star) => {
                const count =
                  ratingSummary.starDistribution[
                    star as keyof RatingSummary["starDistribution"]
                  ];

                const percentage =
                  ratingSummary.totalRatings > 0
                    ? (count / ratingSummary.totalRatings) * 100
                    : 0;

                return (
                  <div key={star} className="flex items-center gap-3">
                    <span className="flex w-8 items-center gap-1 text-sm font-medium">
                      {star}
                      <Star
                        size={13}
                        className="fill-amber-400 text-amber-400"
                      />
                    </span>

                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-amber-400 transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <span className="w-7 text-right text-xs text-muted-foreground">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Customer Review Form */}
          {isCustomer && (
            <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <MessageSquare size={21} />
                </div>

                <div>
                  <h3 className="text-lg font-bold">
                    {ratingSummary.userRating
                      ? "Update Your Review"
                      : "Write a Review"}
                  </h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Share your experience with other customers.
                  </p>
                </div>
              </div>

              {/* Star Selection */}
              <div className="mt-6">
                <label className="text-sm font-semibold">Your Rating</label>

                <div className="mt-3 flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      disabled={ratingLoading}
                      onClick={() => setSelectedRating(star)}
                      aria-label={`Rate ${star} out of 5`}
                      className="rounded-lg p-1 transition hover:scale-110 disabled:opacity-50"
                    >
                      <Star
                        size={32}
                        className={
                          star <= selectedRating
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground"
                        }
                      />
                    </button>
                  ))}
                </div>

                <p className="mt-2 text-xs text-muted-foreground">
                  {selectedRating > 0
                    ? `You selected ${selectedRating} out of 5 stars.`
                    : "Select a star to rate this pizza."}
                </p>
              </div>

              {/* Review Text */}
              <div className="mt-6">
                <label htmlFor="review" className="text-sm font-semibold">
                  Your Review
                </label>

                <textarea
                  id="review"
                  rows={4}
                  maxLength={500}
                  value={reviewText}
                  onChange={(event) => setReviewText(event.target.value)}
                  disabled={ratingLoading}
                  placeholder="Tell others what you liked or disliked about this pizza..."
                  className="mt-3 w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:opacity-60"
                />

                <p className="mt-2 text-right text-xs text-muted-foreground">
                  {reviewText.length}/500 characters
                </p>
              </div>

              <button
                type="button"
                onClick={handleReviewSubmit}
                disabled={
                  ratingLoading || selectedRating === 0 || !reviewText.trim()
                }
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={17} />

                {ratingLoading
                  ? "Submitting..."
                  : ratingSummary.userRating
                    ? "Update Review"
                    : "Submit Review"}
              </button>
            </div>
          )}

          {!isCustomer && (
            <div className="mt-8 rounded-xl border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">
                Only customer accounts can submit a rating and review.
              </p>
            </div>
          )}

          {/* Individual Customer Reviews */}
          <div className="mt-10">
            <h3 className="mb-6 text-xl font-bold">
              Customer Reviews ({reviews.length})
            </h3>

            {reviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
                <MessageSquare
                  size={36}
                  className="mx-auto text-muted-foreground"
                />

                <h4 className="mt-4 font-semibold">No reviews yet</h4>

                <p className="mt-2 text-sm text-muted-foreground">
                  Be the first customer to review this pizza.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((review, index) => (
                  <article
                    key={`${review.customerId}-${index}`}
                    className="rounded-2xl border border-border bg-card p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary font-bold text-primary">
                          {review.customerName?.charAt(0).toUpperCase() || "C"}
                        </div>

                        <div>
                          <h4 className="font-semibold">
                            {review.customerName || "Customer"}
                          </h4>

                          <p className="mt-1 text-xs text-muted-foreground">
                            {new Date(review.updatedAt).toLocaleDateString(
                              "en-BD",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={16}
                            className={
                              star <= review.rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-muted-foreground"
                            }
                          />
                        ))}
                      </div>
                    </div>

                    <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
                      {review.review || "No written review provided."}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
