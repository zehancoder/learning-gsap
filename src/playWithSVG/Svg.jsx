import { useState } from "react";
import gsap from "gsap";
import { PracticeSvg } from "./Practise";
export const PlaySvg = () => {
    const [myPath, setPath] = useState("M 10 200 Q 500 200 990 200")
    const handleMove = (e) => {
        setPath(`M 10 200 Q ${ e.nativeEvent.offsetX} ${ e.nativeEvent.offsetY} 990 200 `);
        gsap.to("#mySvg #myPath", {attr: {d: myPath}, duration: 0.3, ease: "power3.out"})
    }
    const handleLeave = () => {
        
        gsap.to("#mySvg #myPath", {attr: {d: "M 10 200 Q 500 200 990 200"},duration: 1.5, ease: "elastic.out(1,0.2)"})
        setPath("M 10 200 Q 500 200 990 200");
    }
  return (
    <div className="h-screen w-full bg-black mt-[500px]">
      <div  className="h-[400px] w-full ">
        <svg id="mySvg" onMouseMove={handleMove} onMouseLeave={handleLeave} className="mx-auto" width="1000" height="400" xmlns="http://www.w3.org/2000/svg">
          <path id="myPath"  d="M 10 200 Q 500 200 990 200" stroke="white" fill="transparent" />
        </svg>
      </div>
      <PracticeSvg/>
    </div>
  );
};
