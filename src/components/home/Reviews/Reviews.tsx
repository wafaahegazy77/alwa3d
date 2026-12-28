import { productImageUrl, type ApiCustomerReview } from "@/lib/api/server";
import ReviewsView from "./ReviewsView/ReviewsView";

export default function Reviews({ reviews }: { reviews: ApiCustomerReview[] | null }) {
  const items = (reviews ?? []).map((review) => ({
    id: review.id,
    name: review.name,
    body: review.body,
    initial: review.initial || review.name.slice(0, 1),
    avatar: productImageUrl(review.avatar),
  }));
  const average = reviews?.length ? reviews.reduce((total, review) => total + review.rating, 0) / reviews.length : null;
  return <ReviewsView items={items} average={average} failed={reviews === null} />;
}
