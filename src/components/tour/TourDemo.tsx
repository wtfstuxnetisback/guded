"use client";

import { ArrowsLeftRight, ArrowsOutSimple, Info } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { TourRoom } from "@/src/types/portfolio";

type TourDemoProps = {
  rooms: TourRoom[];
  label?: string;
};

export function TourDemo({ rooms, label = "Prévia de navegação" }: TourDemoProps) {
  const [activeRoomId, setActiveRoomId] = useState(rooms[0]?.id ?? "");
  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pan, setPan] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragX = useRef(0);

  const activeRoom = useMemo(
    () => rooms.find((room) => room.id === activeRoomId) ?? rooms[0],
    [activeRoomId, rooms],
  );

  useEffect(() => {
    const element = frameRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (!activeRoom) {
    return (
      <div className="tour-fallback" role="status">
        O tour será conectado aqui quando o projeto real estiver pronto.
      </div>
    );
  }

  function startDrag(clientX: number) {
    setIsDragging(true);
    dragX.current = clientX;
  }

  function moveDrag(clientX: number) {
    if (!isDragging) return;
    const delta = clientX - dragX.current;
    dragX.current = clientX;
    setPan((current) => Math.max(-42, Math.min(42, current + delta * 0.08)));
  }

  function stopDrag() {
    setIsDragging(false);
  }

  async function requestFullscreen() {
    await frameRef.current?.requestFullscreen?.();
  }

  return (
    <div className="tour-shell" ref={frameRef}>
      <div className="tour-toolbar">
        <span>{label}</span>
        <button type="button" onClick={requestFullscreen} aria-label="Abrir demonstração em tela cheia">
          <ArrowsOutSimple aria-hidden="true" size={18} weight="bold" />
        </button>
      </div>

      <div
        className={`tour-stage ${isDragging ? "is-dragging" : ""}`}
        role="application"
        aria-label={`Demonstração 360: ${activeRoom.name}`}
        tabIndex={0}
        onPointerDown={(event) => startDrag(event.clientX)}
        onPointerMove={(event) => moveDrag(event.clientX)}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") setPan((current) => Math.max(-42, current - 8));
          if (event.key === "ArrowRight") setPan((current) => Math.min(42, current + 8));
        }}
      >
        {isVisible ? (
          <Image
            src={activeRoom.image}
            alt={`Ambiente do tour: ${activeRoom.name}`}
            fill
            sizes="(max-width: 720px) 100vw, 1160px"
            style={{ transform: `translateX(${pan}px) scale(1.08)` }}
          />
        ) : (
        <div className="tour-loading">Preparando visualização 360...</div>
        )}

        {isVisible
          ? activeRoom.hotspots.map((hotspot) => (
              <button
                key={`${activeRoom.id}-${hotspot.label}`}
                className="hotspot"
                type="button"
                style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                onClick={(event) => {
                  event.stopPropagation();
                  if (hotspot.targetRoomId) setActiveRoomId(hotspot.targetRoomId);
                }}
              >
                <span>{hotspot.label}</span>
              </button>
            ))
          : null}

        <div className="tour-hint">
          <ArrowsLeftRight aria-hidden="true" size={18} weight="bold" />
          <span>Arraste ou use as setas para explorar</span>
        </div>
      </div>

      <div className="tour-meta">
        <div>
          <strong>{activeRoom.name}</strong>
          <p>{activeRoom.note}</p>
        </div>
        <div className="room-tabs" role="tablist" aria-label="Ambientes do tour">
          {rooms.map((room) => (
            <button
              key={room.id}
              type="button"
              className={room.id === activeRoom.id ? "is-active" : ""}
              onClick={() => {
                setActiveRoomId(room.id);
                setPan(0);
              }}
            >
              {room.name}
            </button>
          ))}
        </div>
      </div>

      <p className="tour-disclaimer">
        <Info aria-hidden="true" size={16} weight="bold" />
        Na entrega final, o tour pode reforçar a ficha do Google, apoiar o Google Maps e ser enviado direto no atendimento por WhatsApp.
      </p>
    </div>
  );
}
