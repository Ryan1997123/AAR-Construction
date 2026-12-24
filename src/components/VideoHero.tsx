import { useState } from "react";
import playIcon from "@/assets/icons/play.svg";

type VideoHeroProps = {
  src?: string;
  poster?: string;
  caption?: string;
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

export function VideoHero({ src, poster, caption }: VideoHeroProps) {
  const [playing, setPlaying] = useState(false);
  const embedSource = src && playing ? getEmbedSource(src) : null;

  return (
    <figure className="video-hero">
      <div className="video-hero__frame">
        {src && playing ? (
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
              src={src}
              poster={poster}
              controls
              autoPlay
              playsInline
              aria-label="AAR Construction about video"
            />
          )
        ) : (
          <div className="video-hero__poster">
            {src && poster && (
              <img src={poster} alt="" width="1200" height="640" />
            )}
            <button
              className="play-button"
              type="button"
              aria-label="Play video"
              disabled={!src}
              onClick={() => setPlaying(true)}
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
