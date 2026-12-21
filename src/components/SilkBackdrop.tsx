"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function createMicroWeaveNormalMap(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#8080FF";
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 30000; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      if (i % 2 === 0) {
        const r = Math.floor(128 + (Math.random() - 0.5) * 40);
        ctx.fillStyle = `rgb(${r}, 128, 255)`;
        ctx.fillRect(x, y, 6, 1);
      } else {
        const g = Math.floor(128 + (Math.random() - 0.5) * 40);
        ctx.fillStyle = `rgb(128, ${g}, 255)`;
        ctx.fillRect(x, y, 1, 6);
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(25, 25);
  return texture;
}

export function SilkBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment map for soft glossy clearcoat reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      200
    );
    camera.position.set(0, 0, 5);

    // Exact showroom lighting rig
    const ambient = new THREE.AmbientLight("#F2EBE1", 1.1);
    scene.add(ambient);

    const dirLight1 = new THREE.DirectionalLight("#FFFFFF", 1.8);
    dirLight1.position.set(10, 20, 15);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight("#C8B89A", 1.2);
    dirLight2.position.set(-15, 5, -15);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight("#E8DDD0", 1);
    pointLight.position.set(0, 0, 10);
    scene.add(pointLight);

    // Displaced 3D silk cloth mesh
    const geometry = new THREE.PlaneGeometry(80, 50, 128, 128);
    const pos = geometry.attributes.position;
    const baseXY = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      baseXY[i * 2] = pos.getX(i);
      baseXY[i * 2 + 1] = pos.getY(i);
    }

    const normalMap = createMicroWeaveNormalMap();

    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#D9CAB4"),
      emissive: new THREE.Color("#B09878"),
      emissiveIntensity: 0.15,
      roughness: 0.25,
      metalness: 0.15,
      clearcoat: 1,
      clearcoatRoughness: 0.15,
      normalMap,
      normalScale: new THREE.Vector2(0.5, 0.5),
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, -2, -15);
    mesh.rotation.x = -Math.PI / 6;
    scene.add(mesh);

    const pointer = { x: 0, y: 0 };
    const smoothedPointer = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const t = prefersReduced ? 1.5 : clock.getElapsedTime();

      // 6-layer organic cloth wave displacement
      for (let i = 0; i < pos.count; i++) {
        const x = baseXY[i * 2];
        const y = baseXY[i * 2 + 1];

        let z = 0;
        z += Math.sin(x * 0.08 + t * 0.25) * 5;
        z += Math.cos(y * 0.08 + t * 0.2) * 5;
        z += Math.sin(x * 0.15 - y * 0.1 + t * 1.5) * 1.8;
        z += Math.cos(x * 0.2 + y * 0.15 + t * 1.2) * 1.4;
        z += Math.sin(x * 0.4 + y * 0.4 - t * 3) * 0.5;
        z += Math.cos(x * 0.6 - y * 0.5 + t * 4) * 0.3;

        pos.setZ(i, z);
      }

      pos.needsUpdate = true;
      geometry.computeVertexNormals();

      // Gentle vertical bobbing + damped pointer tilt
      mesh.position.y = -2 + Math.sin(t * 0.5) * 1.5;

      const targetX = pointer.y * (Math.PI / 10);
      const targetY = pointer.x * (Math.PI / 10);
      smoothedPointer.x += (targetX - smoothedPointer.x) * 0.02;
      smoothedPointer.y += (targetY - smoothedPointer.y) * 0.02;

      mesh.rotation.x = -Math.PI / 6 + smoothedPointer.x;
      mesh.rotation.y = smoothedPointer.y;

      renderer.render(scene, camera);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      normalMap.dispose();
      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background: "var(--aurora)",
        filter: "opacity(0.9)",
        transform: "scale(1.05)",
      }}
    />
  );
}
