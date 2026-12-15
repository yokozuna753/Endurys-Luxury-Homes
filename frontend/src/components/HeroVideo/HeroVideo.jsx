import { usePrefersReducedMotion } from "../../reducedMotion";

export default function HeroVideo({ src, stillFrameSeconds }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const stillFrameSrc = `${src}#t=${stillFrameSeconds}`;

  // A video does not react to a changed autoPlay or <source>, so each mode gets its own element.
  return (
    <video
      key={prefersReducedMotion ? "still" : "playing"}
      className="absolute inset-0 w-full h-full object-cover"
      autoPlay={!prefersReducedMotion}
      loop
      muted
      playsInline
      disablePictureInPicture
    >
      <source
        src={prefersReducedMotion ? stillFrameSrc : src}
        type="video/mp4"
      />
    </video>
  );
}
