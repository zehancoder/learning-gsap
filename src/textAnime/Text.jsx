// make anime from 2 direction in gsap
import gsap from "gsap";
import { useEffect, useRef } from "react";

export const PlayWithText = () => {
  const name = "Shariyans";
  const textInArr = name.split("");
  const middle = Math.floor(textInArr.length / 2)
  const textInArr1 = textInArr.slice(0, middle)
  const textInArr2  = textInArr.slice(middle)
  console.log(textInArr1, textInArr2)
  // নামকে অক্ষরে ভাগ করা হলো
  const textRef = useRef(null); // DOM ধরার জন্য ref বানালাম

  useEffect(() => {
    // useEffect এর ভেতরে gsap চালানো হলো
    gsap.fromTo(
      textRef.current.querySelectorAll(".span1"),
      {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.3,
        delay: 0.3,
      },
      {
        y: 0,
        opacity: 100,
        stagger: 0.2,
        duration: 0.3,
        delay: 0.3,
      }
    );
    gsap.fromTo(
      textRef.current.querySelectorAll(".span2"),
      {
        y: 50,
        opacity: 0,
        stagger: -0.2,
        duration: 0.3,
        delay: 0.3,
      },
      {
        y: 0,
        opacity: 100,
        stagger: -0.2,
        duration: 0.3,
        delay: 0.3,
      }
    );
  }, []);

  return (
    <div className="h-screen w-screen bg-gray-800 relative">
      <p
        ref={textRef} // এখানে ref অ্যাটাচ করা হলো
        className="text-9xl text-white font-medium tracking-widest absolute 
                   top-[50%] left-[50%] transform -translate-y-[50%] -translate-x-[50%]"
      >
        {textInArr1.map((word, i) => (
          <span  key={i} className="inline-block text-white span1">
            {word}
          </span>
        ))}
        {textInArr2.map((word, i) => (
          <span key={i} className="inline-block text-white span2">
            <p>hello world</p>
            {word}
          </span>
        ))}
      </p>
    </div>
  );
};
