"use client";

import { useEffect, useRef, useState } from "react";
import { useNavbar } from "@/context/NavBarContext";
import Player from "@vimeo/player"; // npm install @vimeo/player
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function TabletSection() {
  const mobileVideoSectionRef = useRef(null);
  const mobileContentOverlayRef = useRef(null);
  const mobileTextSectionRef = useRef(null);
  const mobileSectionRef = useRef(null);
  const mobileVideoRef = useRef(null);
  const [videoStarted, setVideoStarted] = useState(false);

  useEffect(() => {
    const iframe = mobileVideoRef.current;
    let player;
    if (iframe) {
      player = new Player(iframe);
      player.on("play", () => {
        setVideoStarted(true);
      });
    }
    return () => {
      if (player) player.unload();
    };
  }, []);

  return (
    <div className="relative w-screen overflow-hidden">
      <div className="hidden md:flex lg:hidden min-h-[170vh] h-screen bg-white flex-col justify-center items-center">
        <div className="mt-[-8vh] flex justify-center tablet-text">
          <h1 className="text-[55vw] font-bold text-black rotate-90 leading-none">
            Infocus Media <span className="text-[12vw] align-super">®</span>
          </h1>
        </div>
      </div>

      {/* Mobile Section - Pinned container like desktop */}
      <div
        ref={mobileSectionRef}
        className="md:hidden relative w-screen"
        style={{ height: "100vh" }}
      >
        {/* Mobile Text Section - Inside pinned container */}
        <div
          ref={mobileTextSectionRef}
          className="absolute inset-0 bg-white flex flex-col justify-center items-center z-10"
        >
          <div className="flex justify-center items-center mobile-text w-full h-full">
            <div className="transform rotate-90 origin-center">
              <h1 className="text-[70vw] xs:text-[75vw] sm:text-[80vw] font-bold text-black whitespace-nowrap leading-none py-[20vh]">
                Infocus Media{" "}
                <span className="text-[35vw] xs:text-[37vw] sm:text-[40vw] align-super leading-none">
                  ®
                </span>
              </h1>
            </div>
          </div>
        </div>

        {/* Custom CSS for fullscreen Vimeo videos */}
        <style jsx>{`
          .video-container {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
          }

          .first-video {
            z-index: 0;
          }

          .second-video {
            z-index: 10; /* Lower z-index initially */
          }

          .video-container iframe {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100vw;
            height: 56.25vw; /* 16:9 aspect ratio */
            min-width: 177.77vh; /* 16:9 aspect ratio */
            min-height: 100vh;
            border: none;
          }

          @media (max-aspect-ratio: 16/9) {
            .video-container iframe {
              width: 177.77vh;
              height: 100vh;
            }
          }
        `}</style>

        {/* Mobile Video - Inside pinned container */}
        <div className="video-container second-video" ref={mobileVideoSectionRef}>
          {/* Poster overlay */}
          {!videoStarted && (
            <img
              src="/ui-poster.PNG"
              alt="Poster"
              className="absolute inset-0 w-full h-full object-cover z-20 pointer-events-none"
              style={{ transition: "opacity 0.5s", opacity: videoStarted ? 0 : 1 }}
            />
          )}
          <iframe
            ref={mobileVideoRef}
            src="https://player.vimeo.com/video/1112468758?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1&controls=0&responsive=1"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            playsInline
            muted
            className="relative z-10"
          />
        </div>

        {/* Mobile Content overlay - Inside pinned container */}
        <div
          ref={mobileContentOverlayRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none z-30"
        >
          <img
            src="/logo.png"
            alt="Logo"
            className="logo-fade w-[70%] xs:w-[75%] sm:w-[80%] max-w-[280px] xs:max-w-[320px] sm:max-w-[360px] h-auto mb-4 xs:mb-5 sm:mb-6 object-contain"
          />
          <p
            className="text-fade uppercase text-white text-[14px] xs:text-[15px] sm:text-[16px] mb-1 xs:mb-2"
            style={{
              fontFamily: "'Almarai', sans-serif",
              fontWeight: 600,
              letterSpacing: "0.02em",
              lineHeight: 1.2,
              textShadow: "0 2px 4px rgba(0,0,0,0.5)",
            }}
          >
            Born from Emirati soil, our roots run deep
          </p>
          <p
            className="text-fade uppercase text-white text-[14px] xs:text-[15px] sm:text-[16px]"
            style={{
              fontFamily: "'Almarai', sans-serif",
              fontWeight: 600,
              letterSpacing: "0.02em",
              lineHeight: 1.2,
              textShadow: "0 2px 4px rgba(0,0,0,0.5)",
            }}
          >
            and our vision soars high
          </p>
        </div>
      </div>
    </div>
  );
}