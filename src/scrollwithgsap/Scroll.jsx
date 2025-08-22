// LEARN ABOUT SCROLL TRIGGER

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export const ScrollEffect = () => {
  const boxRef = useRef();
  const anime2 = useRef();
  useEffect(() => {
    gsap.fromTo(
      boxRef.current,
      { opacity: 0, x: 500 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        scrollTrigger: {
          trigger: boxRef.current,
          start: "top 80%", // যখন এলিমেন্ট পেজে দেখা যাবে তখন শুরু হবে
          end: "bottom 55%",
          scrub: 2,
        },
      }
    );
  }, []);
  useEffect(() => {
    gsap.fromTo(
      anime2.current,
      { opacity: 0, y: 150 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: anime2.current,
          start: "top 100%", // যখন এলিমেন্ট পেজে দেখা যাবে তখন শুরু হবে
          end: "bottom 45%",
          scrub: 2,
        },
      }
    );
  }, []);

  useEffect(() => {
    gsap.fromTo(
      "#anime3",
      { opacity: 0, scale: 0, y: 150 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: "#anime3",
          start: "top 100%",
          end: "bottom 45%",
          scrub: 2,
        },
      }
    );
  }, []);

  return (
    <div>
      <div id="scrollbox1" className="w-full relative h-screen bg-blue-300">
        <div className="absolute top-[50%] left-[50%] transform -translate-y-[50%] -translate-x-[50%]">
          <h1
            id="firstText"
            ref={boxRef}
            className="text-5xl font-bold text-white font-monospace"
          >
            JONAEED ZEHAN CODER
          </h1>
        </div>
      </div>
      <div id="scrollbox2" className="w-full relative h-screen bg-blue-400">
        <div className="absolute top-[50%] left-[50%] transform -translate-y-[50%] -translate-x-[50%]">
          <h1
            ref={anime2}
            className="text-5xl font-bold text-white font-monospace"
          >
            HELLO WORLD
          </h1>
        </div>
      </div>
      <div id="scrollbox3" className="w-full relative h-screen bg-blue-500">
        <div className="absolute top-[50%] left-[50%] transform -translate-y-[50%] -translate-x-[50%]">
          <h1
            id="anime3"
            className="text-5xl font-bold text-white font-monospace"
          >
            HELLO JH CODER
          </h1>
        </div>
      </div>
    </div>
  );
};
