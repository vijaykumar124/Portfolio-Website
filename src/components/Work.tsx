import { useEffect, useRef, useState } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { projects } from "../data/projects";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MdKeyboardArrowDown } from "react-icons/md";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Work = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth <= 900 : false
  );
  const activeIndexRef = useRef<number | null>(null);
  const lockUntilRef = useRef<number>(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const onChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
      if (!e.matches) setActiveIndex(null);
    };
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 340);
    return () => clearTimeout(timer);
  }, [activeIndex, isMobile]);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      const getTranslateX = () => {
        const box = document.getElementsByClassName("work-box");
        const flex = document.querySelector(".work-flex") as HTMLElement | null;
        const container = document.querySelector(
          ".work-container"
        ) as HTMLElement | null;
        if (!box.length || !flex || !container) return 0;

        const lastBox = box[box.length - 1] as HTMLElement;
        const marginLeft =
          parseFloat(window.getComputedStyle(flex).marginLeft) || 0;
        const totalWidth = marginLeft + lastBox.offsetLeft + lastBox.offsetWidth;
        return Math.max(0, totalWidth - container.clientWidth);
      };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: true,
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
          id: "work",
        },
      });

      timeline.to(".work-flex", {
        x: () => -getTranslateX(),
        ease: "none",
      });

      return () => {
        timeline.kill();
      };
    });

    mm.add("(max-width: 900px)", () => {
      const updateActiveOnScroll = () => {
        if (Date.now() < lockUntilRef.current) return;
        const boxes = document.querySelectorAll<HTMLElement>(".work-box");
        if (!boxes.length) return;

        const focusY = window.innerHeight * 0.46;
        let matched: number | null = null;

        boxes.forEach((box, idx) => {
          const rect = box.getBoundingClientRect();
          if (rect.top <= focusY && rect.bottom >= focusY) {
            matched = idx;
          }
        });

        if (matched !== activeIndexRef.current) {
          lockUntilRef.current = Date.now() + 450;
          activeIndexRef.current = matched;
          setActiveIndex(matched);
        }
      };

      const scrollWatch = ScrollTrigger.create({
        id: "work-mobile-watch",
        trigger: ".work-flex",
        start: "top 80%",
        end: "bottom 20%",
        onUpdate: updateActiveOnScroll,
        onEnter: updateActiveOnScroll,
        onEnterBack: updateActiveOnScroll,
        onLeave: () => {
          if (Date.now() < lockUntilRef.current) return;
          activeIndexRef.current = null;
          setActiveIndex(null);
        },
        onLeaveBack: () => {
          if (Date.now() < lockUntilRef.current) return;
          activeIndexRef.current = null;
          setActiveIndex(null);
        },
      });

      return () => {
        scrollWatch.kill();
      };
    });

    return () => {
      mm.revert();
      ScrollTrigger.getById("work")?.kill();
      ScrollTrigger.getById("work-mobile-watch")?.kill();
    };
  }, []);

  const handleCardTap = (index: number) => {
    if (!isMobile) return;
    lockUntilRef.current = Date.now() + 900;
    setActiveIndex((prev) => {
      const next = prev === index ? null : index;
      activeIndexRef.current = next;
      return next;
    });
  };

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => {
            const isOpen = isMobile && activeIndex === index;
            return (
              <div
                className={`work-box ${isOpen ? "work-box-open" : ""}`}
                key={project.name}
                onClick={() => handleCardTap(index)}
                role={isMobile ? "button" : undefined}
                tabIndex={isMobile ? 0 : undefined}
                aria-expanded={isMobile ? isOpen : undefined}
                onKeyDown={(e) => {
                  if (isMobile && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    handleCardTap(index);
                  }
                }}
              >
                <div className="work-info">
                  <div className="work-title">
                    <h3>{String(index + 1).padStart(2, "0")}</h3>

                    <div>
                      <h4>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="disable"
                          onClick={(e) => {
                            if (isMobile) {
                              e.preventDefault();
                            }
                          }}
                        >
                          {project.name}
                        </a>
                      </h4>
                      <p>{project.category}</p>
                    </div>
                  </div>
                  <h4>Scope & Highlights</h4>
                  <p>{project.features}</p>
                  <div className="work-mobile-hint">
                    <span>{isOpen ? "Preview open" : "Preview"}</span>
                    <MdKeyboardArrowDown className="work-mobile-chevron" />
                  </div>
                </div>
                <div
                  className="work-accordion-body"
                  onClick={(e) => {
                    if (isMobile && isOpen) e.stopPropagation();
                  }}
                >
                  <div className="work-accordion-inner">
                    <WorkImage
                      image={project.image}
                      alt={project.name}
                      link={project.link}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Work;
