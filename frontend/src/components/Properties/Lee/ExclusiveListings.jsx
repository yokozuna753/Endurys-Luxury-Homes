import { AnimatePresence } from "../../../framerMotion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ALL_EXCLUSIVE_LISTINGS_PATH,
  exclusiveListingPath,
} from "../../../router/routes";
import { exclusiveProperties } from "../PropertiesArray/exclusiveListings";
import MotionImage from "../../Image/MotionImage";
import { getPropertyPhotoAlt } from "../propertyPhotoAlt";

const ExclusiveListings = () => {
  const leeProperties = exclusiveProperties["lee"] || [];
  const displayProperties = leeProperties.slice(0, 2);

  const navigate = useNavigate();

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const AnimatedImageCarousel = ({
    property,
    currentIndex,
    direction,
    paginate,
  }) => {
    const hasSlid = direction !== 0;

    return (
      <div className="relative h-80 w-full overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <MotionImage
            key={currentIndex}
            src={property.images[currentIndex]}
            alt={getPropertyPhotoAlt(property, currentIndex)}
            movesIntoView={hasSlid}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: false, stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold) {
                paginate(-1);
              }
            }}
            onClick={() =>
              navigate(exclusiveListingPath(property.location, property.id))
            }
            className="absolute h-80 w-full object-cover cursor-pointer"
          />
        </AnimatePresence>
      </div>
    );
  };

  const ListingCard = ({ property }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const paginate = (newDirection) => {
      setDirection(newDirection);
      setCurrentIndex((prev) => {
        if (newDirection === 1) {
          return (prev + 1) % property.images.length;
        } else {
          return (prev - 1 + property.images.length) % property.images.length;
        }
      });
    };

    const prevImage = () => paginate(-1);
    const nextImage = () => paginate(1);

    return (
      <div className="bg-white/[0.03] border border-white/5 hover:border-[#c6a15b]/30 transition-colors duration-500 overflow-hidden">
        <div className="relative group">
          <AnimatedImageCarousel
            property={property}
            currentIndex={currentIndex}
            direction={direction}
            paginate={paginate}
          />
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 opacity-100 lg:opacity-0 
                  lg:group-hover:opacity-100 transition-all duration-500 bg-black/40 
                  hover:bg-black/60 rounded-full p-2 text-white hover:cursor-pointer z-10"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 opacity-100 lg:opacity-0 
                  lg:group-hover:opacity-100 transition-all duration-500 bg-black/40 
                  hover:bg-black/60 rounded-full p-2 text-white hover:cursor-pointer z-10"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6">
          <div className="font-display text-3xl font-light text-[#c6a15b]">
            {property.sellPrice}
          </div>
          <div className="text-gray-400 mb-2">
            {property.beds} Bed(s) • {property.baths} Bath(s) •{" "}
            {property.livingArea} Sq.Ft.
          </div>
          <div className="text-gray-400 text-sm">{property.address}</div>
        </div>
      </div>
    );
  };

  return (
    <section className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-gray-400 text-sm italic mb-2">Explore Our</p>
          <h2 className="text-4xl md:text-5xl font-light text-[#c6a15b] tracking-wider">
            EXCLUSIVE LISTINGS
          </h2>
        </div>

        {/* Listings */}
        {displayProperties.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {displayProperties.map((property) => (
                <ListingCard key={property.id} property={property} />
              ))}
            </div>

            {/* View All button */}
            <div className="text-center">
              <Link to={ALL_EXCLUSIVE_LISTINGS_PATH} className="btn-luxury">
                View All
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center text-white">
            <p className="text-lg">
              No exclusive listings available in Lee County at this time.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExclusiveListings;
