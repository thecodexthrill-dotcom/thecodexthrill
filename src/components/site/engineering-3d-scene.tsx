"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/motion/use-reduced-motion";

export function Engineering3DFallback({ className = "" }: { className?: string }) {
  return (
    <div
      aria-label="3D Architecture Core Blueprint"
      className={`eng-3d-fallback ${className}`}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        minHeight: "280px",
        position: "relative",
      }}
    >
      <svg
        width="220"
        height="220"
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.85 }}
      >
        {/* Outer Orbital Ring */}
        <circle
          cx="110"
          cy="110"
          r="92"
          stroke="var(--gold-soft)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        {/* Tilted Ellipse Ring */}
        <ellipse
          cx="110"
          cy="110"
          rx="98"
          ry="44"
          transform="rotate(-28 110 110)"
          stroke="color-mix(in srgb, var(--gold) 45%, var(--line))"
          strokeWidth="1.2"
        />
        {/* Hexagonal Polyhedral Lattice */}
        <polygon
          points="110,35 175,72 175,148 110,185 45,148 45,72"
          stroke="var(--gold-ink)"
          strokeWidth="1.5"
          fill="color-mix(in srgb, var(--gold) 8%, var(--surface))"
        />
        {/* Internal Facet Edges */}
        <line x1="110" y1="35" x2="110" y2="185" stroke="var(--line-strong)" strokeWidth="1" />
        <line x1="45" y1="72" x2="175" y2="148" stroke="var(--line-strong)" strokeWidth="1" />
        <line x1="45" y1="148" x2="175" y2="72" stroke="var(--line-strong)" strokeWidth="1" />
        <polygon
          points="110,60 150,85 150,135 110,160 70,135 70,85"
          stroke="var(--gold)"
          strokeWidth="1"
          fill="color-mix(in srgb, var(--gold) 15%, transparent)"
        />
        {/* Telemetry Nodes */}
        <circle cx="110" cy="35" r="3.5" fill="var(--gold)" />
        <circle cx="175" cy="72" r="3.5" fill="var(--gold)" />
        <circle cx="175" cy="148" r="3.5" fill="var(--gold)" />
        <circle cx="110" cy="185" r="3.5" fill="var(--gold)" />
        <circle cx="45" cy="148" r="3.5" fill="var(--gold)" />
        <circle cx="45" cy="72" r="3.5" fill="var(--gold)" />
        <circle cx="110" cy="110" r="4.5" fill="#10b981" />
      </svg>
      <div style={{ marginTop: "12px", textAlign: "center" }}>
        <span
          style={{
            fontFamily: "ui-monospace, monospace",
            fontSize: "11px",
            color: "var(--gold-ink)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          ENGINEERING ARCHITECTURE CORE
        </span>
      </div>
    </div>
  );
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const testCanvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export default function Engineering3DScene({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglSupported] = useState<boolean>(() => checkWebGLSupport());
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!webglSupported) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // 1. WebGL Support Verification
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    if (!renderer) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 280;
    renderer.setSize(width, height);

    // 2. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    // 3. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf5cb79, 3.2); // Warm gold key
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.8); // Cool edge rim
    rimLight.position.set(-4, -3, -2);
    scene.add(rimLight);

    // 4. Construct Engineering Geometric Composition
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // A. Inner Solid Faceted Polyhedron
    const innerGeom = new THREE.IcosahedronGeometry(1.35, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x121415,
      metalness: 0.88,
      roughness: 0.22,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerMesh);

    // B. Outer Wireframe Cage with Gold Accents
    const wireGeom = new THREE.IcosahedronGeometry(1.68, 0);
    const wireEdges = new THREE.WireframeGeometry(wireGeom);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xdfb15b,
      transparent: true,
      opacity: 0.72,
    });
    const wireframe = new THREE.LineSegments(wireEdges, wireMat);
    coreGroup.add(wireframe);

    // C. Vertex Telemetry Indicators (Nodes)
    const nodeGeom = new THREE.SphereGeometry(0.045, 8, 8);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xf5d070 });
    const positions = wireGeom.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const node = new THREE.Mesh(nodeGeom, nodeMat);
      node.position.set(positions.getX(i) * 1.68, positions.getY(i) * 1.68, positions.getZ(i) * 1.68);
      coreGroup.add(node);
    }

    // D. Orbiting Orbital Rings
    const ringGeom1 = new THREE.TorusGeometry(2.35, 0.015, 12, 64);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xc9964b,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeom1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    scene.add(ring1);

    const ringGeom2 = new THREE.TorusGeometry(2.6, 0.012, 12, 64);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ringGeom2, ringMat2);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = Math.PI / 4;
    scene.add(ring2);

    // 5. Interaction Tracking (Damped tilt with pointer)
    let targetRotationX = 0.2;
    let targetRotationY = 0.3;
    let mouseX = 0;
    let mouseY = 0;
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const deltaX = e.clientX - prevPointerX;
        const deltaY = e.clientY - prevPointerY;
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;

        targetRotationY += deltaX * 0.008;
        targetRotationX += deltaY * 0.008;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // 6. Intersection Observer (Pause rendering when off-screen)
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    visibilityObserver.observe(container);

    // 7. Animation Loop with requestAnimationFrame
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      animationFrameId = requestAnimationFrame(renderLoop);

      if (!isVisible) return;

      const delta = clock.getDelta();

      if (!prefersReduced) {
        // Continuous ambient rotation
        if (!isDragging) {
          targetRotationY += (0.45 + mouseX * 0.1) * delta;
          targetRotationX = Math.sin(clock.getElapsedTime() * 0.6) * 0.15 + mouseY * 0.3;
        }

        // Smooth Lerp Damping
        coreGroup.rotation.y += (targetRotationY - coreGroup.rotation.y) * 0.08;
        coreGroup.rotation.x += (targetRotationX - coreGroup.rotation.x) * 0.08;

        // Counter-rotating rings
        ring1.rotation.z += 0.25 * delta;
        ring2.rotation.z -= 0.18 * delta;
      } else {
        // Static dignified angle for reduced motion
        coreGroup.rotation.set(0.3, 0.45, 0);
      }

      renderer.render(scene, camera);
    };

    renderLoop();

    // 8. Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newWidth = entry.contentRect.width || 360;
        const newHeight = entry.contentRect.height || 280;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
      }
    });
    resizeObserver.observe(container);

    // 9. Cleanup & Memory Disposal
    return () => {
      cancelAnimationFrame(animationFrameId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);

      innerGeom.dispose();
      innerMat.dispose();
      wireGeom.dispose();
      wireEdges.dispose();
      wireMat.dispose();
      nodeGeom.dispose();
      nodeMat.dispose();
      ringGeom1.dispose();
      ringMat1.dispose();
      ringGeom2.dispose();
      ringMat2.dispose();
      renderer.dispose();
    };
  }, [prefersReduced, webglSupported]);

  if (!webglSupported) {
    return <Engineering3DFallback className={className} />;
  }

  return (
    <div
      ref={containerRef}
      className={`eng-3d-scene-wrap ${className}`}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "280px",
        cursor: "grab",
        userSelect: "none",
        touchAction: "none",
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
      {/* Dynamic Telemetry HUD Overlay */}
      <div
        style={{
          position: "absolute",
          bottom: "10px",
          left: "14px",
          right: "14px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "10px",
          fontFamily: "ui-monospace, monospace",
          color: "var(--console-subtle)",
          pointerEvents: "none",
          borderTop: "1px solid rgba(223, 177, 91, 0.12)",
          paddingTop: "6px",
        }}
      >
        <span style={{ color: "var(--console-gold)", fontWeight: 600 }}>
          WebGL2 · DAMPED MOMENTUM
        </span>
        <span>DRAG TO ROTATE · VERTICES: 60</span>
      </div>
    </div>
  );
}
