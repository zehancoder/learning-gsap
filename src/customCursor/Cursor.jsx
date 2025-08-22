import gsap from "gsap";

export const CustomCursor = () => {
  const handleOver = (e) => {
    gsap.to("#cursor", {
        x: e.nativeEvent.offsetX,
        y: e.nativeEvent.offsetY, 
        background: "#fff",
        transition: 0.5,
        duration: 0.5
    });
  };
  const handleLeave = () => {
    document.querySelector("#cursor").style.backgroundColor = "#6a7282"
  }

  return (
    <div className="relative h-screen w-screen">
      <div
        onMouseMove={handleOver}
        onMouseLeave={handleLeave}
        id="parent"
        className="w-xl h-[400px] p-4 absolute top-[50%] left-[50%] transform -translate-x-[50%] -translate-y-[50%] bg-gray-900 rounded"
      >
        <div
          id="cursor"
          className="h-8 w-8 bg-gray-500 rounded-full"
        ></div>
      </div>
    </div>
  );
};
