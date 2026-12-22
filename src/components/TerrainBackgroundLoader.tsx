"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

// `three` weighs several hundred KB and only drives the background: it is
// removed from the initial bundle and never loaded server-side (the render is
// pure WebGL). `ssr: false` requires a Client Component, hence this wrapper.
const TerrainBackground = dynamic(() => import("./TerrainBackground"), {
  ssr: false,
});

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onStoreChange: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", onStoreChange);
  return () => mql.removeEventListener("change", onStoreChange);
}

const getReducedMotionSnapshot = () =>
  window.matchMedia(REDUCED_MOTION_QUERY).matches;

// No media query on the server: assume motion is allowed, the client decides
// right after hydration (before `three` is ever loaded).
const getServerReducedMotionSnapshot = () => false;

export default function TerrainBackgroundLoader() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  if (prefersReducedMotion) return null;

  return <TerrainBackground />;
}
