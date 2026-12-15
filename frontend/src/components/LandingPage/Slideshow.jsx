import { useEffect, useRef, useState } from "react";
import img1 from "../../assets/images/one.webp";
import img2 from "../../assets/images/two.webp";
import img3 from "../../assets/images/three.webp";
import img4 from "../../assets/images/four.webp";
import img5 from "../../assets/images/five.webp";
import { usePrefersReducedMotion } from "../../reducedMotion";

const slides = [
  {
    image: img1,
    alt: "Man in a white hard hat reading building plans on a construction site",
  },
  {
    image: img2,
    alt: "Man in a white hard hat, seen from behind, facing a house under construction",
  },
  {
    image: img3,
    alt: "Man standing in front of a concrete house under construction",
  },
  {
    image: img4,
    alt: "Three men talking inside a modern white house with large sliding glass doors",
  },
  {
    image: img5,
    alt: "Man in a light blue shirt sitting in a white armchair",
  },
];

const SECONDS_PER_SLIDE = 5.4;
const NORMAL_RATE = 1;
const SLOW_RATE = NORMAL_RATE / 3;

function SlideGroup({ groupRef, isCopy = false }) {
  return (
    <div
      ref={groupRef}
      className={`flex shrink-0 ${isCopy ? "image-strip-copy" : ""}`}
      aria-hidden={isCopy}
    >
      {slides.map((slide) => (
        <div
          key={slide.image}
          className="shrink-0 w-[250px] h-[200px] mr-5 overflow-hidden relative ring-1 ring-white/10 hover:ring-gold/60 transition-shadow duration-500 group"
        >
          {/* Not lazy: a lazy photo is still blank when the moving strip brings it into view */}
          <img
            src={slide.image}
            alt={isCopy ? "" : slide.alt}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
      ))}
    </div>
  );
}

export default function Slideshow() {
  const stripRef = useRef(null);
  const trackRef = useRef(null);
  const groupRef = useRef(null);
  const [copyCount, setCopyCount] = useState(1);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const strip = stripRef.current;
    const group = groupRef.current;

    const updateCopyCount = () => {
      const groupsToFillStrip = Math.ceil(
        strip.clientWidth / group.offsetWidth,
      );
      setCopyCount(groupsToFillStrip);
    };

    const resizeObserver = new ResizeObserver(updateCopyCount);
    resizeObserver.observe(strip);
    resizeObserver.observe(group);
    return () => resizeObserver.disconnect();
  }, []);

  const setPlaybackRate = (rate) => {
    trackRef.current
      .getAnimations()
      .forEach((animation) => animation.updatePlaybackRate(rate));
  };

  const loopStyle = {
    "--strip-group-count": copyCount + 1,
    "--strip-loop-time": `${slides.length * SECONDS_PER_SLIDE}s`,
  };

  return (
    <div
      ref={stripRef}
      className="image-strip fade-edges w-full pt-3 pb-2"
      role="region"
      aria-label="Photo strip"
      tabIndex={prefersReducedMotion ? 0 : undefined}
      onPointerEnter={() => setPlaybackRate(SLOW_RATE)}
      onPointerLeave={() => setPlaybackRate(NORMAL_RATE)}
    >
      <div ref={trackRef} className="image-strip-track" style={loopStyle}>
        <SlideGroup groupRef={groupRef} />
        {Array.from({ length: copyCount }, (_, index) => (
          <SlideGroup key={index} isCopy />
        ))}
      </div>
    </div>
  );
}
