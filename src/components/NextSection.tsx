import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const NextSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.from(sectionRef.current.querySelectorAll(".reveal"), {
      y: 80,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-white text-black flex flex-col justify-center items-center gap-10"
    >
      <h2 className="reveal text-5xl font-bold">Next Level Experience</h2>
      <p className="reveal max-w-xl text-center text-lg">
        Smooth scroll animations, parallax effects and interactive UI crafted
        with GSAP and Tailwind.
      </p>
      <button className="reveal px-6 py-3 bg-black text-white rounded-xl">
        Get Started
      </button>
    </section>
  );
};

export default NextSection;
