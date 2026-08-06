"use client";

import { Compass, Info } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useMemo, useRef } from "react";

export type PanoeeTourItem = {
  id: string;
  title: string;
  embedUrl: string;
  note?: string;
};

type PanoeeTourEmbedProps = {
  tours: readonly PanoeeTourItem[];
  label?: string;
};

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

export function PanoeeTourEmbed({ tours, label = "Tour 360 funcional" }: PanoeeTourEmbedProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const activeTour = useMemo(() => tours[0], [tours]);

  useEffect(() => {
    const onDeviceMotion = (event: DeviceMotionEvent) => {
      iframeRef.current?.contentWindow?.postMessage(motionPayload(event), "*");
    };

    window.addEventListener("devicemotion", onDeviceMotion);
    return () => window.removeEventListener("devicemotion", onDeviceMotion);
  }, [activeTour?.id]);

  if (!activeTour) {
    return (
      <div className="tour-fallback" role="status">
        O tour será conectado aqui quando o projeto estiver pronto.
      </div>
    );
  }

  return (
    <div className="panoee-shell">
      <div className="tour-toolbar panoee-toolbar">
        <span>{label}</span>
        <strong>{activeTour.title}</strong>
      </div>

      <div className="panoee-frame-wrap">
        <iframe
          ref={iframeRef}
          id={`tour-embeded-${activeTour.id}`}
          name={activeTour.title}
          title={`Tour 360 - ${activeTour.title}`}
          src={activeTour.embedUrl}
          frameBorder="0"
          width="100%"
          height="620"
          scrolling="no"
          allow="vr; xr; accelerometer; gyroscope; autoplay;"
          allowFullScreen={false}
          loading="eager"
          className="panoee-frame"
          {...iframeExtraProps}
        />
      </div>

      <div className="panoee-meta panoee-meta-single">
        <div>
          <span>
            <Compass aria-hidden="true" size={16} weight="bold" />
            Tour aberto
          </span>
          <strong>{activeTour.title}</strong>
          {activeTour.note ? <p>{activeTour.note}</p> : null}
        </div>
      </div>

      <p className="tour-disclaimer">
        <Info aria-hidden="true" size={16} weight="bold" />
        Este é um tour real incorporado ao site, no mesmo formato que pode apoiar a ficha do Google, o Google Maps e o atendimento por WhatsApp.
      </p>
    </div>
  );
}
