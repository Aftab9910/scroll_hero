import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!heroRef.current || !headingRef.current || !orbRef.current) return;

    const ctx = gsap.context(() => {
      // 🔤 Headline stagger
      gsap.from(".letter", {
        y: 80,
        opacity: 0,
        stagger: 0.05,
        duration: 1,
        ease: "power3.out",
      });

      // 📊 Stats reveal
      gsap.from(".stat", {
        y: 40,
        opacity: 0,
        stagger: 0.25,
        delay: 0.8,
        duration: 0.8,
        ease: "power2.out",
      });

      // 🌌 Floating idle motion
      gsap.to(orbRef.current, {
        y: -30,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut",
      });

      // 📜 Scroll-driven animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=1800",
          scrub: true,
          pin: true,
        },
      });

      tl.to(headingRef.current, {
        scale: 1.6,
        opacity: 0,
        ease: "power2.out",
      });

      tl.to(
        orbRef.current,
        {
          scale: 2.2,
          y: -200,
          opacity: 0.4,
          ease: "none",
        },
        0,
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const text = "WELCOME ITZFIZZ";

  return (
    <section
      ref={heroRef}
      className="h-[280vh] bg-black text-white relative overflow-hidden"
    >
      <div className="h-screen flex flex-col justify-center items-center">
        <h1
          ref={headingRef}
          className="text-6xl tracking-[1rem] font-light mb-12 text-center"
        >
          {text.split("").map((char, i) => (
            <span key={i} className="letter inline-block">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        <div className="flex gap-16">
          <div className="stat text-center">
            <h2 className="text-4xl font-bold">250%</h2>
            <p className="text-gray-400">Growth</p>
          </div>
          <div className="stat text-center">
            <h2 className="text-4xl font-bold">180%</h2>
            <p className="text-gray-400">Engagement</p>
          </div>
          <div className="stat text-center">
            <h2 className="text-4xl font-bold">95%</h2>
            <p className="text-gray-400">Retention</p>
          </div>
        </div>
      </div>

      {/* Gradient Orb */}
      <div
        ref={orbRef}
        className="absolute bottom-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-60
                   bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
      />
    </section>
  );
};

export default Hero;
