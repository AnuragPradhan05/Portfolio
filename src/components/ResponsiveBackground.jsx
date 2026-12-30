import { useEffect, useState } from "react";

export default function ResponsiveBackground({ video, poster, className }) {
  const [useVideo, setUseVideo] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 769px) and (prefers-reduced-motion: no-preference)");
    const updateMedia = () => setUseVideo(media.matches);

    updateMedia();
    media.addEventListener("change", updateMedia);
    return () => media.removeEventListener("change", updateMedia);
  }, []);

  return (
    <div className={className} aria-hidden="true">
      {useVideo ? (
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          tabIndex={-1}
        />
      ) : (
        <img className="background-media-poster" src={poster} alt="" />
      )}
    </div>
  );
}
