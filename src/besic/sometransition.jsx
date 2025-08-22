import { useRef } from "react";
import gsap from "gsap";
export const Besic = () => {
    
    
//   const box1 = useRef()
//   gsap.to(box1.current, {x: 300, duration: 1, delay: 0.5,repeat: -1})
//   const box2 = useRef()
//   gsap.to(box2.current, {x: 300, duration: 1, delay: 1.5, 
//     repeat: -1
//   })

  const h2Ref = useRef()
  // make fun with timeline
  const tl = gsap.timeline()

  window.onload = () => {
    loadCom()
  }

  const loadCom =() => {
    tl.from("h2", {y: -30, duration: 1, delay: 0.2, opacity: 0})
    tl.from(".p", {y: -30, duration: 1, delay: 0.2, opacity: 0, stagger: 0.3})
    tl.from("#h1", {y: 30, duration: 1, delay: 0.2, opacity: 0})
  }
  
  
  return (
    <div className="h-screen">
      {/* <div ref={box1} className="h-40 w-40 bg-blue-400">
        box1
      </div>

      <div ref={box2} className="h-40 w-40 bg-blue-400">
        box2
      </div> */}


      {/* make a navber for making fun with timeline */}
        <div className="flex items-center justify-around py-6">
            <h2 ref={h2Ref} id="logo" className="px-3 py-2 text-2xl font-monospace font-bold text-white cursor-pointer">JH.CODER</h2>
            <div className="text-white flex items-center gap-8">
                <p className="p text-sm font-medium font-monospace hover:text-gray-300 cursor-pointer ">About</p>
                <p className="p text-sm font-medium font-monospace hover:text-gray-300 cursor-pointer ">Work</p>
                <p className="p text-sm font-medium font-monospace hover:text-gray-300 cursor-pointer ">Courses</p>
                <p className="p text-sm font-medium font-monospace hover:text-gray-300 cursor-pointer ">Blog</p>
            </div>
        </div>
        <div className="absolute top-[50%] left-[50%] transform -translate-y-[50%] -translate-x-[50%]">
            <h1 id="h1" className="text-5xl font-bold text-white font-monospace">JONAEED ZEHAN CODER</h1>
        </div>


    </div>
  );
};
