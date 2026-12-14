import { useEffect, useRef, useState } from "react";

export type CaseMediaFile =
  | { kind: "image"; src: string; alt?: string }
  | { kind: "video"; src: string; poster?: string };

export default function CaseMedia({
  slot,
  width,
  height,
  media,
}: {
  slot: string;
  width: number;
  height: number;
  media?: CaseMediaFile;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!media || !box.current) return;
    if (!("IntersectionObserver" in window)) {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { root: box.current.closest(".case-scroll"), rootMargin: "500px 0px" },
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [media?.src]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) element.pause();
      },
      { root: box.current?.closest(".case-scroll") },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.pause();
      element.removeAttribute("src");
      element.load();
    };
  }, [nearViewport, media?.src, failed]);

  const showMedia = Boolean(media && nearViewport && !failed);
  return (
    <div
      ref={box}
      className="case-media"
      data-media-slot={slot}
      role={showMedia ? undefined : "img"}
      aria-label={
        showMedia
          ? undefined
          : `${slot.replaceAll("-", " ")} — media placeholder`
      }
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {showMedia && media?.kind === "image" && (
        <img
          src={media.src}
          alt={media.alt ?? slot.replaceAll("-", " ")}
          loading="lazy"
          decoding="async"
          width={width}
          height={height}
          onError={() => setFailed(true)}
        />
      )}
      {showMedia && media?.kind === "video" && (
        <video
          ref={video}
          src={media.src}
          poster={media.poster}
          controls
          playsInline
          preload="none"
          aria-label={slot.replaceAll("-", " ")}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
