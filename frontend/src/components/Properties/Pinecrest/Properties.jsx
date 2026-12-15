import main10801 from "../../../assets/Pinecrest/10801-images/main.webp";
import main6290 from "../../../assets/Pinecrest/6290-images/main-side.webp";
import {Link} from "react-router-dom";
import Image from "../../Image/Image";

const Properties = () => {
  return (
    <>
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-light text-[#c6a15b] tracking-[0.15em] mb-8">
              PROPERTIES
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Property 1 */}
            <div className="group">
              <div className="card-media mb-6">
                <div className="h-70 bg-[#131313]">
                  <Link
                    to={{ pathname: `/properties/pinecrest/pinecrest/6` }}
                    className="hover:cursor-pointer"
                  >
                    <Image
                      src={main10801}
                      className="w-full h-full object-cover"
                      alt="10801 SW 67 AVE"
                    />
                  </Link>
                </div>
              </div>
              <Link
                to={{ pathname: `/properties/pinecrest/pinecrest/6` }}
                className="hover:cursor-pointer"
              >
                <h3 className="text-2xl font-light text-white text-center tracking-[0.15em] group-hover:text-[#c6a15b] transition-colors duration-500">
                  10801 SW 67 AVE
                </h3>
              </Link>
            </div>

            {/* Property 2 */}
            <div className="group hover:cursor-pointer">
              <div className="card-media mb-6">
                <div className="h-70 bg-[#131313]">
                  <Link
                    to={{ pathname: `/properties/pinecrest/pinecrest/4` }}
                    className="hover:cursor-pointer"
                  >
                    <Image
                      src={main6290}
                      className="w-full h-full object-cover"
                      alt="6290 SW 130 TER"
                    />
                  </Link>
                </div>
              </div>
              <Link
                to={{ pathname: `/properties/pinecrest/pinecrest/4` }}
                className="hover:cursor-pointer"
              >
                <h3 className="text-2xl font-light text-white text-center tracking-[0.15em] group-hover:text-[#c6a15b] transition-colors duration-500">
                  6290 SW 130 TER
                </h3>
              </Link>
            </div>

            {/* Property 3 */}
            {/* <div className="group">
              <div className="card-media mb-6">
                <div className="h-70 bg-[#131313]">
                  <Link to={{pathname: `/properties/pinecrest/pinecrest/5`}} className="hover:cursor-pointer">
                  <img src={main6700} className="w-full h-full object-cover" />
                  </Link>
                </div>
              </div>
              <Link to={{pathname: `/properties/pinecrest/pinecrest/5`}} className="hover:cursor-pointer">
              <h3 className="text-2xl font-light text-white text-center tracking-[0.15em] group-hover:text-[#c6a15b] transition-colors duration-500">
                6700 SW 115 ST
              </h3>
              </Link>
            </div> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default Properties;
