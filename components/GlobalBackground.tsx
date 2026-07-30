"use client";

import dynamic from "next/dynamic";

const HeroWebGLBackground = dynamic(
  () => import("@/components/HeroWebGLBackground"),
  { ssr: false }
);

export default function GlobalBackground() {
  return <GlobalBackgroundInner />;
}

// Separate component to ensure proper dynamic load structure
const GlobalBackgroundInner = () => {
  return <HeroWebGLBackground />;
};
