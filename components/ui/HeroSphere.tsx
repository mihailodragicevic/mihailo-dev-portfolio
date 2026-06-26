"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/animations";

/**
 * Wireframe icosahedron floating behind the hero text. The canvas covers
 * the WHOLE hero section (not a bounding box), so when the mesh scales
 * 1 → 2.5 on scroll it grows freely across the entire screen without
 * being clipped. Geometry, material and renderer are disposed on unmount.
 */
export default function HeroSphere() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const mount = mountRef.current!;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 9;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1.6, 1);
    const material = new THREE.MeshBasicMaterial({
      color: 0x4f8ef7,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Size the renderer to the full hero section and keep the mesh
    // parked on the right side of the visible area.
    const layout = () => {
      const w = Math.max(mount.clientWidth, 1);
      const h = Math.max(mount.clientHeight, 1);
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const visibleHalfH =
        Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const visibleHalfW = visibleHalfH * camera.aspect;
      mesh.position.x = visibleHalfW * 0.55;
      mesh.position.y = 0;
    };
    layout();

    let raf = 0;
    const animate = () => {
      mesh.rotation.x += 0.002;
      mesh.rotation.y += 0.003;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    // Scroll: grow across the whole screen and dissolve as the hero leaves
    const heroSection = mount.closest("section") ?? mount;
    const st = ScrollTrigger.create({
      trigger: heroSection,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const scale = 1 + self.progress * 1.5;
        mesh.scale.setScalar(scale);
        material.opacity = 0.12 * (1 - self.progress);
      },
    });

    window.addEventListener("resize", layout);

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(animate);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      st.kill();
      window.removeEventListener("resize", layout);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden lg:block"
    />
  );
}
