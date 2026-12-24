import { useState } from "react";
import playIcon from "@/assets/icons/play.svg";
import { Photo } from "@/components/motion/Photo";
import { ImageReveal } from "@/components/motion/ImageReveal";

type VideoHeroProps = {
  src?: string;
  mobileSrc?: string;
  poster?: string;
  posterWebp?: string;
  caption?: string;
  captionsSrc?: string;
};

function getEmbedSource(src: string) {
  const url = new URL(src, window.location.href);
  const hostname = url.hostname.toLowerCase().replace(/^www\./, "");

  if (
    hostname === "youtu.be" ||
    hostname === "youtube.com" ||
    hostname === "m.youtube.com" ||
    hostname === "youtube-nocookie.com"
  ) {
    const videoId =
      (hostname === "youtu.be" ? url.pathname.split("/")[1] : undefined) ??
      url.searchParams.get("v") ??
      url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];
    if (!videoId) throw new Error(`Unable to identify YouTube video from URL: ${src}`);

    const params = new URLSearchParams(url.search);
    params.delete("v");
    params.set("autoplay", "1");
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params}`;
  }

  if (hostname === "vimeo.com" || hostname === "player.vimeo.com") {
    const segments = url.pathname.split("/").filter(Boolean);
    const videoId = segments.at(-1) === "video" ? segments.at(-2) : segments.at(-1);
    if (!videoId) throw new Error(`Unable to identify Vimeo video from URL: ${src}`);

    const params = new URLSearchParams(url.search);
    params.set("autoplay", "1");
    return `https://player.vimeo.com/video/${encodeURIComponent(videoId)}?${params}`;
  }

  return null;
}

export function VideoHero({ src, mobileSrc, poster, posterWebp, caption, captionsSrc }: VideoHeroProps) {
  const [activeSrc, setActiveSrc] = useState<string | null>(null);
  const embedSource = activeSrc ? getEmbedSource(activeSrc) : null;

  return (
    <figure className="video-hero">
      <div className="video-hero__frame">
        {activeSrc ? (
          embedSource ? (
            <iframe
              className="video-hero__media"
              src={embedSource}
              title="AAR Construction about video"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              className="video-hero__media"
              src={activeSrc}
              poster={poster}
              controls
              autoPlay
              playsInline
              preload="none"
              aria-label="AAR Construction about video"
            >
              {captionsSrc && <track kind="captions" src={captionsSrc} srcLang="en" label="English" default />}
            </video>
          )
        ) : (
          <div className="video-hero__poster">
            {src && poster && (
              <ImageReveal className="video-hero__poster-image" onLoad>
              <picture>
                {posterWebp && <source srcSet={posterWebp} type="image/webp" />}
                <Photo src={poster} alt="" width="1200" height="640" fetchPriority="high" />
              </picture>
              </ImageReveal>
            )}
            <button
              className="play-button"
              type="button"
              aria-label="Play the AAR Construction video"
              disabled={!src}
              onClick={() => {
                if (src) {
                  setActiveSrc(mobileSrc && window.matchMedia("(max-width: 768px)").matches ? mobileSrc : src);
                }
              }}
            >
              <span
                className="play-button__icon"
                style={{ maskImage: `url("${playIcon}")`, WebkitMaskImage: `url("${playIcon}")` }}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
      {caption && <figcaption className="eyebrow video-hero__caption">{caption}</figcaption>}
    </figure>
  );
}
