import { SITE } from "@/config/site";

export type GoogleReview = {
  rating?: number;
  text?: string;
  relativePublishTimeDescription?: string;
  authorAttribution?: {
    displayName: string;
    photoURI?: string;
    uri?: string;
  };
};

export type GooglePlaceReviews = {
  rating?: number;
  userRatingCount?: number;
  googleMapsURI?: string;
  attributions?: { provider?: string; providerURI?: string }[];
  reviews?: GoogleReview[];
  fetchFields: (options: { fields: string[] }) => Promise<unknown>;
};

type GoogleMaps = {
  importLibrary: (library: "places") => Promise<{
    Place: new (options: { id: string }) => GooglePlaceReviews;
  }>;
};

declare global {
  interface Window {
    google?: { maps?: GoogleMaps };
    aarGoogleMapsReady?: () => void;
  }
}

let mapsPromise: Promise<GoogleMaps> | undefined;

function loadGoogleMaps(key: string): Promise<GoogleMaps> {
  if (window.google?.maps?.importLibrary) return Promise.resolve(window.google.maps);
  if (mapsPromise) return mapsPromise;

  mapsPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const url = new URL("https://maps.googleapis.com/maps/api/js");
    url.searchParams.set("key", key);
    url.searchParams.set("v", "weekly");
    url.searchParams.set("loading", "async");
    url.searchParams.set("callback", "aarGoogleMapsReady");
    script.src = url.toString();
    script.async = true;

    const timeout = window.setTimeout(() => {
      reject(new Error("Google Maps failed to initialize"));
    }, 15000);
    window.aarGoogleMapsReady = () => {
      window.clearTimeout(timeout);
      if (!window.google?.maps?.importLibrary) {
        reject(new Error("Google Maps Places library is unavailable"));
        return;
      }
      resolve(window.google.maps);
    };
    script.onerror = () => {
      window.clearTimeout(timeout);
      reject(new Error("Google Maps script failed to load"));
    };
    document.head.appendChild(script);
  });
  return mapsPromise;
}

export async function fetchGoogleReviews(key: string): Promise<GooglePlaceReviews> {
  const maps = await loadGoogleMaps(key);
  const { Place } = await maps.importLibrary("places");
  const place = new Place({ id: SITE.googlePlaceId });
  await place.fetchFields({ fields: ["rating", "userRatingCount", "googleMapsURI", "attributions", "reviews"] });
  return place;
}
