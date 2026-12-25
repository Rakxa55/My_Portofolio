"use client";

import dynamic from "next/dynamic";

export const Scene = dynamic(() => import("@/components/Scene"), {
  ssr: false,
  loading: () => (
    <div className="tech-core-wrapper" aria-hidden="true" />
  ),
});

export const HologramProfile = dynamic(() => import("@/components/HologramProfile"), {
  ssr: false,
  loading: () => (
    <div
      className="hologram-canvas-container"
      style={{ width: "100%", height: "100%", position: "relative" }}
      aria-hidden="true"
    />
  ),
});

export function DynamicComponents() {
  return (
    <>
      <Scene />
      <HologramProfile />
    </>
  );
}
