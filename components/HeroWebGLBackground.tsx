"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Fixed full-screen Three.js canvas layer.
 * - Alpha-enabled WebGL renderer (transparent background)
 * - Low-poly wireframe icosahedron using WireframeGeometry + LineSegments
 * - Custom ShaderMaterial that fades edges near the mouse (spotlight effect)
 * - Resize listener keeps camera + renderer in sync
 * - Touch events reuse the same mouse-tracking uniform
 */
export default function HeroWebGLBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ── Renderer ───────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    // ── Scene + Camera ─────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 0.75;

    // ── Mouse (NDC -1…1, starts off-screen) ───────────────────────────────
    const mouseNDC = new THREE.Vector2(9999, 9999);

    // ── Shader for LineSegments ────────────────────────────────────────────
    // ShaderMaterial automatically injects projectionMatrix, modelViewMatrix,
    // position attribute, etc. so we can use them directly.
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uMouse: { value: mouseNDC },
        uTime: { value: 0.0 },
      },
      vertexShader: /* glsl */ `
        uniform vec2 uMouse;

        // Pass the NDC position to fragment shader so we can measure distance
        varying vec2 vNDC;

        void main() {
          vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          // Perspective divide to NDC
          vNDC = clip.xy / clip.w;
          gl_Position = clip;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec2 uMouse;
        uniform float uTime;

        varying vec2 vNDC;

        void main() {
          // Distance from this edge fragment to the cursor (NDC space)
          float d = length(vNDC - uMouse);

          // Spotlight: full brightness near cursor, dark elsewhere
          float spotRadius = 0.6;
          float feather    = 0.5;
          float spotlight  = 1.0 - smoothstep(spotRadius - feather, spotRadius + feather, d);

          // Accent blue: #064ce2
          vec3 color = vec3(0.024, 0.298, 0.886);

          // Base opacity dim; cursor region brightens it
          float alpha = 0.10 + spotlight * 0.60;

          // Subtle pulse
          alpha *= 0.88 + 0.12 * sin(uTime * 1.4);

          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    // ── Geometry: IcosahedronGeometry → WireframeGeometry → LineSegments ──
    const icoGeo = new THREE.IcosahedronGeometry(1.2, 1); // detail=1 → low-poly
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const mesh = new THREE.LineSegments(wireGeo, material);
    scene.add(mesh);

    // ── Mouse / Touch tracking ─────────────────────────────────────────────
    const toNDC = (cx: number, cy: number) => {
      mouseNDC.x = (cx / window.innerWidth) * 2 - 1;
      mouseNDC.y = -(cy / window.innerHeight) * 2 + 1;
    };

    const onMouseMove = (e: MouseEvent) => toNDC(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) toNDC(t.clientX, t.clientY);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    // ── Resize ─────────────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // ── Animation loop ─────────────────────────────────────────────────────
    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mesh.rotation.y = t * 0.05;
      mesh.rotation.x = t * 0.09;

      material.uniforms.uTime.value = t;

      renderer.render(scene, camera);
    };
    animate();

    // ── Cleanup ────────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);
      icoGeo.dispose();
      wireGeo.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
        transition: "opacity 0.15s linear",
      }}
    />
  );
}
