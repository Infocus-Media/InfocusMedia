"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const Location = () => {
  return (
    <section className="bg-black py-4 px-4 lg:px-6 flex flex-col lg:flex-row items-center justify-between gap-6">
      {/* Text Section */}
      <div className="flex flex-col justify-between bg-white text-black p-[50px] w-full sm:h-[70vh] md:h-[50vh] lg:h-[80vh] lg:w-1/2 overflow-hidden box-border">
        <div className="mb-10 md:mb-4 lg:mb-20">
          <h1 className="font-bold pl-2 sm:pl-4 md:pl-8 lg:pl-10 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            Join
          </h1>
          <h1 className="font-bold pl-2 sm:pl-4 md:pl-8 lg:pl-10 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            Our Team
          </h1>
        </div>

        <div className="text-[22px] leading-relaxed w-full max-w-full mt-20 md:mt-0">
          <p className="text-[16px] sm:text-[18px] md:text-[22px] font-bold break-words pl-2 sm:pl-4 md:pl-8 lg:pl-10 pr-2 w-full max-w-full overflow-hidden sub-heading">
            We’re always on the lookout for brilliant minds and bold ideas.
            Check out our vacancies and apply for the one that suits you best!
          </p>

          <div className="pl-2 sm:pl-4 md:pl-8 lg:pl-10 mt-5 lg:mt-10">
            <Link href="/careers">
              <button className="bg-black text-white px-4 py-4 rounded-md font-semibold text-[16px] md:text-[18px] lg:text-[22px] hover:bg-gray-200 hover:text-black transition-all duration-300">
                Join The Team
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Map or Illustration Section */}
      <div className="flex-1 w-full lg:w-1/2 relative overflow-hidden h-[70vh] md:h-[50vh] lg:h-[80vh]">
        {/* Address Overlay */}
        <div className="absolute top-2 left-2 md:top-4 md:left-4 md:translate-x-0 bg-white p-3 md:p-8  max-w-[568px] md:w-[500px] z-10 m-5 sub-heading">
          <div className="font-semibold text-gray-500 text-base md:text-lg uppercase mb-3 md:mb-4 tracking-wide">
            ADDRESS
          </div>
          <div className="font-semibold text-black text-normal md:text-xl uppercase leading-tight mb-2">
            OFFICE 221, AL HANAA CENTER,
            <br />
            DUBAI, UAE
          </div>
          <div className="font-semibold text-black text-base md:text-lg">
            (04) 3300 409
          </div>
        </div>
        <a
          href="https://maps.app.goo.gl/cWRBwXFomTUYaeYs9"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/map_home.png"
            className="w-full h-[40vh] md:h-[50vh] lg:h-[80vh] object-cover"
            alt="map"
          />
        </a>
      </div>
    </section>
  );
};

export default Location;
