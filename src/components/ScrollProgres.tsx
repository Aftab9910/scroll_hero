import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const ScrollProgres = () => {
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollTop / height;

      gsap.to(progressRef.current, {
        scaleX: progress,
        transformOrigin: "left",
        ease: "none",
        duration: 0.1,
      });
    };

    window.addEventListener("scroll", updateProgress);
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[4px] bg-white/10 z-50">
      <div ref={progressRef} className="h-full bg-blue-500 scale-x-0" />
    </div>
  );
};

export default ScrollProgres;
