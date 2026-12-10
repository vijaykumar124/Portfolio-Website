import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useLoading } from "../../context/LoadingProvider";
import { setProgress } from "../Loading";
import { setCharTimeline, setAllTimeline } from "../utils/GsapScroll";

const Scene = () => {
  const portraitRef = useRef<HTMLImageElement | null>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    let disposed = false;
    const progress = setProgress((value) => {
      if (!disposed) setLoading(value);
    });

    let introTimer: ReturnType<typeof setTimeout> | undefined;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const handleLoaded = () => {
      if (disposed) return;
      setCharTimeline();
      setAllTimeline();
      progress.loaded().then(() => {
        if (disposed) return;
        introTimer = setTimeout(() => {
          if (disposed) return;
          gsap.to(".character-rim", {
            y: "55%",
            opacity: 1,
            delay: 0.2,
            duration: 2,
          });
          gsap.fromTo(
            ".character-portrait",
            { opacity: 0, y: 28, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" }
          );
        }, 400);
      });
    };

    const img = portraitRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      handleLoaded();
    } else if (img) {
      img.addEventListener("load", handleLoaded, { once: true });
      img.addEventListener("error", handleLoaded, { once: true });
    }

    const onMouseMove = (e: MouseEvent) => {
      if (disposed || !portraitRef.current || window.innerWidth <= 1024) return;
      if (window.scrollY > window.innerHeight * 0.6) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      gsap.to(portraitRef.current, {
        x: nx * 12,
        y: ny * 8,
        rotationY: nx * 4,
        rotationX: -ny * 3,
        duration: 0.6,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (disposed) return;
        setCharTimeline();
        setAllTimeline();
      }, 150);
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      clearTimeout(introTimer);
      clearTimeout(resizeTimer);
      img?.removeEventListener("load", handleLoaded);
      img?.removeEventListener("error", handleLoaded);
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, [setLoading]);

  return (
    <div className="character-container">
      <div className="character-model">
        <div className="character-rim"></div>
        <img
          ref={portraitRef}
          src="/images/vijay-hero.png?v=2"
          alt="Vijay Kumar - Shopify Developer"
          className="character-portrait"
          decoding="async"
        />
      </div>
    </div>
  );
};

export default Scene;
