import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);


export const ScrollText = () => {

  const scrollPage = useRef()
  useEffect(() => {
    gsap.to("#scrollPage h1", {
      duration: 1,
      transform: "translateX(-155%)",
      scrollTrigger: {
        trigger: scrollPage.current,
        scroller: "body",
        markers: true,
        start: "top 0%",
        end: "top 50%",
        
        scrub: 2,
        pin: true,
      },
    });
  });
  return (
    <div  className="py-2 relative text-white h-screen w-screen ">
     <div ref={scrollPage} id="scrollPage" className="h-full w-full">
       <h1
        id="scrollText"
        className="text-[900px] font-medium tracking-tight leading-none font-monospace uppercase"
      >
        Experience
      </h1>
     </div>
    </div>
  );
};
