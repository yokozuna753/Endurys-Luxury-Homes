import LocationMap from "../../LocationMap/LocationMap";

export default function Maps({ property }) {
  return (
    <section className="">
      <div className="mx-auto">
        <div className="flex items-center justify-center">
          <h2 className="text-2xl md:text-5xl font-light text-[#c6a15b] tracking-wider">
            Location
          </h2>
        </div>

        <div className="flex flex-col items-center justify-center mt-8">
          <div className="w-full max-w-5xl px-4 text-center">
            <LocationMap address={property?.address} />
          </div>
        </div>
      </div>
    </section>
  );
}
