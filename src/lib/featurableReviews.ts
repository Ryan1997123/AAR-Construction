import { useEffect, useState } from "react";

const ENDPOINT = "https://api.featurable.com/v2/widgets/fe306623-fb90-4f3a-8698-bd44e8526947";

export type LiveReview = {
  id: string;
  name: string;
  photo?: string;
  rating: number;
  text: string;
  when: string;
};

export type LiveReviews = {
  reviews: LiveReview[];
  rating: number;
  total: number;
  showBranding: boolean;
};

type ApiReview = {
  id: string;
  author: { name: string | null; avatarUrl: string | null };
  text: string | null;
  rating: { value: number };
  publishedAt: string;
};

function timeAgo(date: string) {
  const days = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 86_400_000));
  const format = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (days < 7) return format.format(-days, "day");
  if (days < 30) return format.format(-Math.floor(days / 7), "week");
  if (days < 365) return format.format(-Math.floor(days / 30), "month");
  return format.format(-Math.floor(days / 365), "year");
}

async function fetchReviews(): Promise<LiveReviews> {
  const response = await fetch(ENDPOINT);
  if (!response.ok) throw new Error(`Featurable returned ${response.status}`);
  const { widget } = await response.json();
  return {
    reviews: (widget.reviews as ApiReview[]).map((review) => ({
      id: review.id,
      name: review.author.name ?? "Google reviewer",
      photo: review.author.avatarUrl?.replace(/=s\d+/, "=s128"),
      rating: review.rating.value,
      text: review.text ?? "",
      when: timeAgo(review.publishedAt),
    })),
    rating: widget.gbpLocationSummary.rating,
    total: widget.gbpLocationSummary.reviewsCount,
    showBranding: widget.showBranding,
  };
}

let request: Promise<LiveReviews> | null = null;

export function useLiveReviews() {
  const [live, setLive] = useState<LiveReviews | null>(null);

  useEffect(() => {
    let active = true;
    request ??= fetchReviews();
    request.then((result) => {
      if (active) setLive(result);
    }).catch((error: unknown) => {
      request = null;
      console.error("Unable to load live reviews:", error);
    });
    return () => { active = false; };
  }, []);

  return live;
}

export const sameReviewer = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
