"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { useLiveShopOpen } from "@/lib/site-content/use-live-shop-open";

import type { VisitControls } from "./canvas/visit-canvas";
import type { VisitFacts } from "./scenes/visit";
import { useThreeEnabled } from "./use-three-enabled";

const VisitCanvas = dynamic(() => import("./canvas/visit-canvas"), {
  ssr: false,
});

const noSubscription = () => () => {};

/**
 * Hanging OPEN / CLOSED sign and a small street model of Abellera St. The
 * hours stay as real text beside it; the sign turns to OPEN or CLOSED from
 * the POS hours and Closed today switch, and the flip button lets a visitor
 * turn it over by hand. Without WebGL (or
 * with reduced motion) the sign is plain type set straight on the page.
 */
export function VisitStage({
  facts,
  className = "",
}: Readonly<{ facts: VisitFacts; className?: string }>) {
  const enabled = useThreeEnabled();
  // false while the server's HTML hydrates, before the page knows whether
  // this browser draws the 3D sign
  const hydrated = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [showingClosed, setShowingClosed] = useState(false);
  const controls = useRef<VisitControls>(null);
  const three = enabled && !failed;
  const pending = !hydrated;
  // The POS's hours and Closed today switch, read live: the sign turns to the
  // side that is true right now, and the visitor can still flip it.
  const liveOpen = useLiveShopOpen();
  const closedNow = liveOpen === false;
  useEffect(() => {
    if (!ready || liveOpen === null) return;
    setShowingClosed(controls.current?.show(!liveOpen) ?? false);
  }, [ready, liveOpen]);

  // The sign's box and the button under it hold their space from the first
  // paint, so the text beside or under the sign doesn't jump when the 3D
  // scene appears. Before hydration both versions are in the HTML, and CSS
  // shows the one this visitor will get (the plain one for reduced motion).
  return (
    <div
      className={`visit-stage${pending ? " visit-stage--pending" : ""} ${className}`}
    >
      {pending || !three ? (
        <div className="visit-stage__fallback" aria-hidden="true">
          {closedNow ? (
            <>
              <b>CLOSED</b>
              <span>
                {facts.hours ? facts.closed || "After hours" : "For now"}
              </span>
              {facts.hours ? (
                <small>
                  Open {facts.days} {facts.hours}
                </small>
              ) : null}
            </>
          ) : (
            <>
              <b>{facts.hours ? "OPEN" : "OPENING"}</b>
              <span>{facts.hours || "Soon"}</span>
              {facts.days ? <small>{facts.days}</small> : null}
              {facts.others ? <small>{facts.others}</small> : null}
            </>
          )}
        </div>
      ) : null}
      {pending || three ? (
        <>
          <div className={`visit-stage__canvas${ready ? " is-ready" : ""}`}>
            {three ? (
              <VisitCanvas
                facts={facts}
                controlsRef={controls}
                onReady={() => setReady(true)}
                onError={() => setFailed(true)}
              />
            ) : null}
          </div>
          <button
            type="button"
            className={`visit-stage__flip button-ghost mt-4${ready ? "" : " invisible"}`}
            aria-pressed={showingClosed}
            disabled={!ready}
            onClick={() =>
              setShowingClosed(controls.current?.toggle() ?? false)
            }
          >
            {showingClosed ? "Show the open side" : "Flip the sign"}
          </button>
        </>
      ) : null}
    </div>
  );
}
