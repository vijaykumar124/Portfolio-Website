import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { projects } from "../data/projects";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Work = () => {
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

    return () => {
      mm.revert();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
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
                      >
                        {project.name}
                      </a>
                    </h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Scope & Highlights</h4>
                <p>{project.features}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.name}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
