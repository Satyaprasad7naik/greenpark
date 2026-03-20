"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ParallaxImageProps {
  src: string;
  alt: string;
  priority?: boolean;
}

export default function ParallaxImage({ src, alt, priority = false }: ParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!wrapperRef.current || !imageRef.current) {
        return;
      }

      if (prefersReducedMotion) {
        gsap.set(imageRef.current, { clearProps: "transform" });
        return;
      }

      gsap.fromTo(
        imageRef.current,
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 10,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: wrapperRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <div ref={wrapperRef} className="relative h-full min-h-[440px] overflow-hidden rounded-[2rem]">
      <div ref={imageRef} className="absolute inset-0 will-change-transform">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
      </div>
    </div>
  );
}
