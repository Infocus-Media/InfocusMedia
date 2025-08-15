"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TransformGlobe = () => {
  const imageRef = useRef(null);
  const sectionRef = useRef(null);
  const transformContentRef = useRef(null);
  const insightContentRef = useRef(null);

  useEffect(() => {
    // Refresh ScrollTrigger to ensure proper positioning
    ScrollTrigger.refresh();
    
    const initTimeout = setTimeout(() => {
      const image = imageRef.current;
      const section = sectionRef.current;
      const transformContent = transformContentRef.current;
      const insightContent = insightContentRef.current;

      if (!image || !section || !transformContent || !insightContent) return;

      // Force hardware acceleration and set initial states
      gsap.set([section, image, transformContent, insightContent], {
        force3D: true,
        willChange: "transform, opacity"
      });

      gsap.set(insightContent, { 
        opacity: 0, 
        y: 50,
        visibility: "hidden"
      });
      
      gsap.set(transformContent, { 
        opacity: 1, 
        y: 0,
        visibility: "visible"
      });

      gsap.set(image, {
        scale: 1,
        transformOrigin: "center center"
      });

      // Create GSAP timeline with optimized ScrollTrigger settings
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=3000", // Reduced for smoother experience
          scrub: 1.2, // Slightly increased for smoother scrubbing
          pin: true,
          markers: false,
          anticipatePin: 1,
          id: "transform-globe",
          refreshPriority: 0,
          invalidateOnRefresh: true,
          pinSpacing: true,
          fastScrollEnd: true, // Helps with smooth scrolling
          preventOverlaps: true, // Prevents overlap with other pinned sections
          onRefresh: () => {
            // Ensure proper state on refresh
            if (insightContent) {
              gsap.set(insightContent, { opacity: 0, y: 50, visibility: "hidden" });
            }
            if (transformContent) {
              gsap.set(transformContent, { opacity: 1, y: 0, visibility: "visible" });
            }
          }
        }
      });

      // Optimized animation sequence with smoother transitions
      tl.to({}, { duration: 0.4 }) // Initial hold time
        .to(transformContent, {
          opacity: 0,
          y: -30,
          duration: 0.25,
          ease: "power2.out",
          onComplete: () => {
            gsap.set(transformContent, { visibility: "hidden" });
          }
        }, 0.4)
        .set(insightContent, { visibility: "visible" }, 0.5)
        .to(insightContent, {
          opacity: 1,
          y: 0,
          duration: 0.25,
          ease: "power2.out"
        }, 0.5)
        .to(image, {
          scale: 1.08,
          duration: 0.5,
          ease: "power1.inOut"
        }, 0.3);

      // Cleanup function
      return () => {
        tl.kill();
        ScrollTrigger.getById("transform-globe")?.kill();
      };
    }, 150); // Slightly increased delay for better initialization

    return () => {
      clearTimeout(initTimeout);
      // Clean up any remaining ScrollTrigger instances
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.id === "transform-globe") {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="TransformGlobe relative h-[100vh] bg-white overflow-hidden"
      style={{ 
        zIndex: 1,
        margin: 0,
        padding: 0,
        willChange: "transform", // Optimize for transforms
        backfaceVisibility: "hidden", // Prevent flickering
        WebkitBackfaceVisibility: "hidden"
      }}
    >
      {/* Background Image */}
      <img 
        ref={imageRef} 
        src="/blob-poster.png" 
        alt="Transform Globe" 
        className="absolute inset-0 w-full h-full object-contain"
        style={{
          willChange: "transform",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transformStyle: "preserve-3d"
        }}
        loading="eager" // Ensure image loads quickly
        decoding="sync" // Synchronous decoding for smoother experience
      />

      {/* Text Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
        {/* Transform content */}
        <div 
          ref={transformContentRef} 
          className="flex flex-col items-center justify-center absolute inset-0"
          style={{
            willChange: "transform, opacity",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden"
          }}
        >
          <p className="md:text-[18px] text-[16px] lg:text-[22px] font-bold uppercase text-black text-center mb-4 sub-heading">
            WE don't see brands, we see possibilities
          </p>
          <div className="flex flex-col leading-[.95]">
            <h1 className="text-[40px] md:text-[65px] lg:text-[100px] font-bold text-black text-center mb-2">
              We transform ideas
            </h1>
            <h1 className="text-[40px] md:text-[65px] lg:text-[100px] font-bold text-black text-center">
              into visual stories
            </h1>
          </div>
          <p className="md:text-[18px] text-[16px] lg:text-[22px] font-bold uppercase text-black text-center mt-4 sub-heading">
            and we know what your brand needs
          </p>
        </div>

        {/* Insight content */}
        <div 
          ref={insightContentRef} 
          className="flex flex-col items-center justify-center absolute inset-0"
          style={{
            willChange: "transform, opacity",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden"
          }}
        >
          <p className="md:text-[18px] text-[16px] lg:text-[22px] font-bold uppercase text-black text-center mb-4 sub-heading">
            we make your audience feel, think, and act
          </p>
          <div className="flex flex-col leading-[.95]">
            <h1 className="text-[40px] md:text-[65px] lg:text-[100px] font-bold text-black text-center mb-2">
              We turn insights
            </h1>
            <h1 className="text-[40px] md:text-[65px] lg:text-[100px] font-bold text-black text-center">
              into impact
            </h1>
          </div>
          <Link
            href="/contacts"
            className="mt-5 bg-black rounded-md text-white px-8 py-4 font-bold cursor-pointer hover:bg-gray-200 hover:text-black hover:scale-105 transition-transform duration-300 text-center"
          >
            Let's Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TransformGlobe;