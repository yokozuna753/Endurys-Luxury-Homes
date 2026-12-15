import Image from "../Image/Image";
import { usePrefersReducedMotion } from "../../reducedMotion";
import { usePrefersSaveData } from "../../saveData";

const coverClassName = "absolute inset-0 w-full h-full object-cover";

export default function HeroVideo({ src, poster }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const prefersSaveData = usePrefersSaveData();
  const showsPosterOnly = prefersReducedMotion || prefersSaveData;

  // Without a <video> element the browser requests no video bytes at all.
  if (showsPosterOnly) {
    return <Image src={poster} alt="" isPageHero className={coverClassName} />;
  }

  return (
    <video
      className={coverClassName}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      disablePictureInPicture
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
