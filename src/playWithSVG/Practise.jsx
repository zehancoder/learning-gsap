import gsap from "gsap";
import { useState } from "react";
export const PracticeSvg = () => {
  const [path, setPath] = useState("M 10 200 Q 500 200 990 200");
  const handleMove = (e) => {
    setPath(
      `M 10 200 Q ${e.nativeEvent.offsetX} ${e.nativeEvent.offsetY} 990 200`
    );
    gsap.to("#myPath2", {
      attr: { d: path },
      duration: 0.3,
      ease: "power3.out",
    });
  };
  const handleLeave = (e) => {
    gsap.to("#myPath2", {
      attr: { d: "M 10 200 Q 500 200 990 200" },
      duration: 1.5,
      ease: "elastic.out(1,0.2)",
    });
  };
  return (
    <div>
      <div>
        <svg
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          id="mySvg2"
          className="mx-auto"
          width="1000"
          height="400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            id="myPath2"
            d="M 10 200 Q 500 200 990 200"
            stroke="white"
            fill="transparent"
          />
        </svg>
      </div>
    </div>
  );
};
