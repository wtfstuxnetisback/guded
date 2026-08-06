"use client";

import Image from "next/image";
import { ArrowUpRight, Play, X } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { portfolioProjects, projectFilters } from "@/src/data/projects";
import type { PortfolioProject, ProjectCategory } from "@/src/types/portfolio";

type Filter = ProjectCategory | "Todos";

const iframeExtraProps = {
  allowvr: "yes",
  webkitallowfullscreen: "false",
  mozallowfullscreen: "false",
} as Record<string, string>;

function motionPayload(event: DeviceMotionEvent) {
  return {
    type: "devicemotion",
    deviceMotionEvent: {
      acceleration: {
        x: event.acceleration?.x ?? 0,
        y: event.acceleration?.y ?? 0,
        z: event.acceleration?.z ?? 0,
      },
      accelerationIncludingGravity: {
        x: event.accelerationIncludingGravity?.x ?? 0,
        y: event.accelerationIncludingGravity?.y ?? 0,
        z: event.accelerationIncludingGravity?.z ?? 0,
      },
      rotationRate: {
        alpha: event.rotationRate?.alpha ?? 0,
        beta: event.rotationRate?.beta ?? 0,
        gamma: event.rotationRate?.gamma ?? 0,
      },
      interval: event.interval,
      timeStamp: event.timeStamp,
    },
  };
}

export function PortfolioGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const projectsWithTour = useMemo(
    () => portfolioProjects.filter((project) => Boolean(project.tour.embedUrl)),
    [],
  );

  const availableFilters = useMemo(
    () => projectFilters.filter((item) => projectsWithTour.some((project) => project.category === item)),
    [projectsWithTour],
  );

  const visibleProjects = useMemo(() => {
    const filtered =
      filter === "Todos"
        ? projectsWithTour
        : projectsWithTour.filter((project) => project.category === filter);
    return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
  }, [filter, limit, projectsWithTour]);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    document.body.classList.add("modal-lock");

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("modal-lock");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject?.tour.embedUrl) {
      return;
    }

    const onDeviceMotion = (event: DeviceMotionEvent) => {
      const iframe = document.getElementById(
        `portfolio-tour-iframe-${selectedProject.slug}`,
      ) as HTMLIFrameElement | null;

      iframe?.contentWindow?.postMessage(motionPayload(event), "*");
    };

    window.addEventListener("devicemotion", onDeviceMotion);
    return () => window.removeEventListener("devicemotion", onDeviceMotion);
  }, [selectedProject]);

  return (
    <div className="portfolio-block">
      {!limit ? (
        <div className="portfolio-filters" aria-label="Filtros de portfólio">
          {(["Todos", ...availableFilters] as Filter[]).map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? "is-active" : ""}
              onClick={() => setFilter(item)}
            >
              {formatFilter(item)}
            </button>
          ))}
        </div>
      ) : null}

      <div className="portfolio-grid">
        {visibleProjects.map((project) => (
          <article className="project-card project-tour-card" id={project.slug} key={project.slug}>
            <div className="tour-preview">
              <Image
                src={project.coverImage}
                alt={`Preview visual do tour ${project.title}`}
                fill
                sizes="(max-width: 720px) 100vw, (max-width: 1060px) 50vw, 33vw"
              />
              <button
                type="button"
                className="tour-preview-open"
                aria-haspopup="dialog"
                aria-label={`Abrir tour ${project.title}`}
                onClick={() => setSelectedProject(project)}
              >
                <span className="tour-preview-play" aria-hidden="true">
                  <Play size={22} weight="fill" />
                </span>
                <span className="demo-badge">Tour 360</span>
                <span className="project-link">
                  Abrir tour
                  <ArrowUpRight aria-hidden="true" size={17} weight="bold" />
                </span>
              </button>
            </div>
            <button
              type="button"
              className="project-card-caption"
              aria-haspopup="dialog"
              aria-label={`Abrir tour ${project.title}`}
              onClick={() => setSelectedProject(project)}
            >
              <strong>{project.title}</strong>
              <span>{formatFilter(project.category)}</span>
            </button>
          </article>
        ))}
      </div>

      {selectedProject?.tour.embedUrl && typeof document !== "undefined"
        ? createPortal(
            <div
              className="portfolio-tour-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`Tour 360 - ${selectedProject.title}`}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  setSelectedProject(null);
                }
              }}
            >
              <div className="portfolio-tour-panel portfolio-tour-panel-simple">
                <button
                  type="button"
                  className="portfolio-tour-close"
                  aria-label="Fechar tour"
                  onClick={() => setSelectedProject(null)}
                  autoFocus
                >
                  <X aria-hidden="true" size={22} weight="bold" />
                </button>

                <iframe
                  id={`portfolio-tour-iframe-${selectedProject.slug}`}
                  name={selectedProject.title}
                  title={`Tour 360 - ${selectedProject.title}`}
                  src={selectedProject.tour.embedUrl}
                  frameBorder="0"
                  width="100%"
                  height="720"
                  scrolling="no"
                  allow="vr; xr; accelerometer; gyroscope; autoplay;"
                  allowFullScreen={false}
                  loading="eager"
                  className="portfolio-tour-frame"
                  {...iframeExtraProps}
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function formatFilter(value: Filter) {
  return value
    .replace("Comercio local", "Comércio local")
    .replace("Servicos", "Serviços")
    .replace("Imoveis", "Imóveis");
}
