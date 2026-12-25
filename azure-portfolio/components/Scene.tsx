"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function initTechCore(container: HTMLElement): () => void {
  const width = container.clientWidth || 1;
  const height = container.clientHeight || 1;

  const scene = new THREE.Scene();
  // Kabut tipis warna navy gelap agar sisi belakang memudar alami
  scene.fog = new THREE.FogExp2(0x050b14, 0.14);

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.z = 5.2;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const group = new THREE.Group();
  scene.add(group);

  // 1. Inti Gelap (Solid Core)
  const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x071526,
    emissive: 0x004e7c,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.85,
    flatShading: true,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  group.add(coreMesh);

  // 2. Wireframe Luar Inti (Cyan Tajam)
  const wireGeo = new THREE.IcosahedronGeometry(1.18, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x00d8ff,
    wireframe: true,
    transparent: true,
    opacity: 0.45,
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  group.add(wireMesh);

  // 3. Cincin Orbital (Berputar berlawanan arah)
  const ring1Geo = new THREE.TorusGeometry(1.65, 0.014, 16, 100);
  const ring1Mat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.55,
  });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.x = Math.PI / 2.6;
  group.add(ring1);

  const ring2Geo = new THREE.TorusGeometry(1.92, 0.008, 16, 100);
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0x0284c7,
    transparent: true,
    opacity: 0.35,
  });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.x = -Math.PI / 3;
  ring2.rotation.y = Math.PI / 5;
  group.add(ring2);

  // 4. Titik Node Melayang di Sekitar Orbit
  const nodeGeo = new THREE.BufferGeometry();
  const nodeCount = 45;
  const positions = new Float32Array(nodeCount * 3);
  for (let i = 0; i < nodeCount; i++) {
    const radius = 1.6 + Math.random() * 0.85;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  nodeGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const nodeMat = new THREE.PointsMaterial({
    color: 0x7dd3fc,
    size: 0.045,
    transparent: true,
    opacity: 0.8,
  });
  const nodes = new THREE.Points(nodeGeo, nodeMat);
  group.add(nodes);

  // 5. Pencahayaan (Rim Light Biru)
  const ambientLight = new THREE.AmbientLight(0x0f172a, 1.5);
  scene.add(ambientLight);

  const rimLight = new THREE.PointLight(0x00d8ff, 3.5, 10);
  rimLight.position.set(3, 2, 3);
  scene.add(rimLight);

  const backLight = new THREE.PointLight(0x0284c7, 2.5, 10);
  backLight.position.set(-3, -2, -2);
  scene.add(backLight);

  // Interaksi Mouse Parallax Halus
  let mouseX = 0;
  let mouseY = 0;
  const onMouseMove = (e: MouseEvent) => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  container.addEventListener("mousemove", onMouseMove);

  // Resize Handler
  const onResize = () => {
    if (!container) return;
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener("resize", onResize);

  const resizeObserver =
    typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
  resizeObserver?.observe(container);

  // Loop Animasi
  let animId = 0;
  const clock = new THREE.Clock();
  const animate = () => {
    animId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Rotasi inti & wireframe
    coreMesh.rotation.y = t * 0.25;
    coreMesh.rotation.x = Math.sin(t * 0.4) * 0.12;
    wireMesh.rotation.y = -t * 0.18;
    wireMesh.rotation.z = t * 0.1;

    // Rotasi cincin berlawanan arah
    ring1.rotation.z = t * 0.3;
    ring2.rotation.z = -t * 0.2;
    nodes.rotation.y = t * 0.08;

    // Parallax mengikuti kursor dengan transisi lembut
    group.rotation.y += (mouseX * 0.35 - group.rotation.y) * 0.04;
    group.rotation.x += (mouseY * 0.25 - group.rotation.x) * 0.04;

    renderer.render(scene, camera);
  };
  animate();

  // Fungsi cleanup (penting jika dipakai di React/Next.js)
  return () => {
    cancelAnimationFrame(animId);
    container.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("resize", onResize);
    resizeObserver?.disconnect();
    coreGeo.dispose();
    coreMat.dispose();
    wireGeo.dispose();
    wireMat.dispose();
    ring1Geo.dispose();
    ring1Mat.dispose();
    ring2Geo.dispose();
    ring2Mat.dispose();
    nodeGeo.dispose();
    nodeMat.dispose();
    renderer.dispose();
    if (container.contains(renderer.domElement)) {
      container.removeChild(renderer.domElement);
    }
  };
}

export default function Scene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    return initTechCore(container);
  }, []);

  return (
    <div
      ref={containerRef}
      className="tech-core-wrapper"
      aria-hidden="true"
    />
  );
}
