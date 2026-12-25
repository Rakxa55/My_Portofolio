"use client";

import { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";

export default function HologramProfile() {
  const ref = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const torusRef = useRef<THREE.Mesh | null>(null);
  const profilePlaneRef = useRef<THREE.Mesh | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const glowRingRef = useRef<THREE.Mesh | null>(null);
  const hologramLinesRef = useRef<THREE.Group | null>(null);
  const scanLineRef = useRef<THREE.Mesh | null>(null);

  const clockRef = useRef<THREE.Clock | null>(null);
  const rimLightRef = useRef<THREE.PointLight | null>(null);
  const beamsRef = useRef<THREE.Group | null>(null);

  const targetRotationRef = useRef({ x: 0, y: 0 });
  const currentRotationRef = useRef({ x: 0, y: 0 });
  const autoRotateRef = useRef(true);
  const rotationSpeedRef = useRef(0.3);

  const elementRotations = useRef({
    torus: { x: 0, y: 0, z: 0, speedX: 0.5, speedY: 0.3, speedZ: 0.1 },
    profile: { x: 0, y: 0, z: 0, speedX: 0, speedY: 0.15, speedZ: 0 },
    particles: { x: 0, y: 0, z: 0, speedX: 0.03, speedY: 0.05, speedZ: 0.02 },
    glowRing: { x: 0, y: 0, z: 0, speedX: 0, speedY: -0.2, speedZ: 0 },
    hologramLines: { x: 0, y: 0, z: 0, speedX: 0.08, speedY: 0.12, speedZ: 0.05 },
    scanLine: { x: 0, y: 0, z: 0, speedX: 0, speedY: 0, speedZ: 0 },
  });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    targetRotationRef.current = {
      x: y * 0.5,
      y: x * 0.5,
    };
    autoRotateRef.current = false;
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!ref.current || e.touches.length === 0) return;

    const rect = ref.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((touch.clientY - rect.top) / rect.height) * 2 + 1;

    targetRotationRef.current = {
      x: y * 0.5,
      y: x * 0.5,
    };
    autoRotateRef.current = false;
  }, []);

  const handleMouseLeave = useCallback(() => {
    autoRotateRef.current = true;
    targetRotationRef.current = { x: 0, y: 0 };
  }, []);

  const handleMouseDown = useCallback(() => {
    autoRotateRef.current = false;
  }, []);

  const handleMouseUp = useCallback(() => {
    autoRotateRef.current = true;
  }, []);

  useEffect(() => {
    if (!ref.current) return;

    const container = ref.current;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030712);
    scene.fog = new THREE.FogExp2(0x030712, 0.08);
    sceneRef.current = scene;

    const containerWidth = ref.current.clientWidth || 180;
    const containerHeight = ref.current.clientHeight || 180;

    const camera = new THREE.PerspectiveCamera(
      50,
      containerWidth / containerHeight,
      0.1,
      100
    );
    const cameraDistance = Math.max(3, Math.min(5, containerWidth * 0.025));
    camera.position.set(0, 1.2, cameraDistance);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    renderer.setSize(containerWidth, containerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;

    ref.current.appendChild(renderer.domElement);

    ref.current.addEventListener("mousemove", handleMouseMove);
    ref.current.addEventListener("touchmove", handleTouchMove, { passive: true });
    ref.current.addEventListener("mouseleave", handleMouseLeave);
    ref.current.addEventListener("mousedown", handleMouseDown);
    ref.current.addEventListener("mouseup", handleMouseUp);
    ref.current.addEventListener("touchstart", handleMouseDown);
    ref.current.addEventListener("touchend", handleMouseUp);

    const textureLoader = new THREE.TextureLoader();
    const profileTexture = textureLoader.load("/assets/glih-profile.jpeg", (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = true;
    });
    profileTexture.wrapS = THREE.ClampToEdgeWrapping;
    profileTexture.wrapT = THREE.ClampToEdgeWrapping;

    const hologramMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: profileTexture },
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color(0x00d4ff) },
        uColor2: { value: new THREE.Color(0x7c3aed) },
        uColor3: { value: new THREE.Color(0x06b6d4) },
        uScanLine: { value: 0 },
        uGlitch: { value: 0 },
        uIntensity: { value: 1.2 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vWorldPosition;

        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform float uTime;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        uniform vec3 uColor3;
        uniform float uScanLine;
        uniform float uGlitch;
        uniform float uIntensity;

        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vWorldPosition;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);

          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));

          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
          float value = 0.0;
          float amplitude = 0.5;
          for (int i = 0; i < 4; i++) {
            value += amplitude * noise(p);
            p *= 2.0;
            amplitude *= 0.5;
          }
          return value;
        }

        void main() {
          vec4 texColor = texture2D(uTexture, vUv);

          float scanline = sin(vUv.y * 800.0 + uTime * 10.0) * 0.03;
          float scanline2 = sin(vUv.y * 400.0 - uTime * 5.0) * 0.02;
          float interference = sin(vUv.y * 50.0 + uTime * 3.0) * 0.1;

          float glitchOffset = 0.0;
          if (uGlitch > 0.5) {
            glitchOffset = hash(vec2(uTime * 10.0, vUv.y * 10.0)) * 0.02;
          }
          vec2 glitchUv = vUv + vec2(glitchOffset, 0.0);

          float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 2.0);

          vec3 hologramColor = mix(uColor1, uColor2, vUv.y) + uColor3 * fresnel * 0.5;

          vec3 color = texColor.rgb * uIntensity;
          color = mix(color, hologramColor * texColor.a, 0.3 + fresnel * 0.4);

          color += vec3(scanline + scanline2 + interference) * uColor1;

          color += fresnel * uColor1 * 0.8;

          float alpha = texColor.a * (0.7 + fresnel * 0.5 + sin(uTime * 2.0) * 0.05);

          if (hash(vec2(uTime, vUv.y * 100.0)) < 0.001) {
            color = vec3(1.0, 0.0, 1.0) * 0.5;
          }

          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const wireframeMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color(0x00d4ff) },
        uColor2: { value: new THREE.Color(0x7c3aed) },
        uColor3: { value: new THREE.Color(0x06b6d4) },
        uOpacity: { value: 0.6 },
      },
      vertexShader: `
        varying vec3 vPosition;
        varying vec3 vNormal;
        varying vec2 vUv;

        void main() {
          vPosition = position;
          vNormal = normalize(normalMatrix * normal);
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        uniform vec3 uColor3;
        uniform float uOpacity;

        varying vec3 vPosition;
        varying vec3 vNormal;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        void main() {
          float flow = sin(vPosition.y * 3.0 + uTime * 2.0) * 0.5 + 0.5;
          float pulse = sin(uTime * 3.0) * 0.3 + 0.7;

          float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 1.5);

          vec3 color = mix(uColor1, uColor2, flow) + uColor3 * fresnel;

          float opacity = uOpacity * pulse * (0.5 + fresnel * 0.8);

          float scan = step(0.5, fract(vPosition.y * 10.0 + uTime));
          opacity *= mix(0.3, 1.0, scan);

          gl_FragColor = vec4(color, opacity);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const glowRingMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color(0x00d4ff) },
        uColor2: { value: new THREE.Color(0x7c3aed) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        varying vec2 vUv;

        void main() {
          float dist = length(vUv - 0.5);
          float ring = smoothstep(0.45, 0.5, dist) - smoothstep(0.5, 0.55, dist);
          float pulse = sin(uTime * 2.0) * 0.3 + 0.7;
          float rotate = sin(uTime + vUv.x * 10.0) * 0.1;

          vec3 color = mix(uColor1, uColor2, vUv.y + rotate);
          float alpha = ring * pulse * 0.8;

          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    });

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x00d4ff,
      size: 0.08,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const scanLineMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0x00d4ff) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        varying vec2 vUv;

        void main() {
          float scan = sin(vUv.y * 20.0 - uTime * 5.0);
          float alpha = smoothstep(0.0, 0.1, scan) * smoothstep(0.1, 0.0, sin(vUv.y * 20.0 - uTime * 5.0 + 0.5));
          gl_FragColor = vec4(uColor, alpha * 0.4);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const planeGeometry = new THREE.PlaneGeometry(1.2, 1.6, 32, 32);
    const profilePlane = new THREE.Mesh(planeGeometry, hologramMaterial);
    profilePlane.position.y = 0.15;
    profilePlane.rotation.x = -0.05;
    scene.add(profilePlane);
    profilePlaneRef.current = profilePlane;

    const torusGeometry = new THREE.TorusKnotGeometry(0.8, 0.18, 64, 16);
    const torusKnot = new THREE.Mesh(torusGeometry, wireframeMaterial);
    torusKnot.position.y = -0.1;
    scene.add(torusKnot);
    torusRef.current = torusKnot;

    const ringGeometry = new THREE.RingGeometry(1.0, 1.1, 64);
    const glowRing = new THREE.Mesh(ringGeometry, glowRingMaterial);
    glowRing.rotation.x = -Math.PI / 2;
    glowRing.position.y = -0.25;
    scene.add(glowRing);
    glowRingRef.current = glowRing;

    const hologramLines = new THREE.Group();

    for (let i = 0; i < 5; i++) {
      const ringGeo = new THREE.RingGeometry(0.5 + i * 0.15, 0.55 + i * 0.15, 64);
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.15 - i * 0.02,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -0.25 + i * 0.12;
      hologramLines.add(ring);
    }

    for (let i = 0; i < 3; i++) {
      const ringGeo = new THREE.RingGeometry(0.5, 1.3, 64);
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
        color: 0x7c3aed,
        transparent: true,
        opacity: 0.1,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }));
      ring.rotation.y = (i / 3) * Math.PI;
      ring.position.y = -0.1;
      hologramLines.add(ring);
    }

    scene.add(hologramLines);
    hologramLinesRef.current = hologramLines;

    const scanGeometry = new THREE.PlaneGeometry(1.5, 2);
    const scanLine = new THREE.Mesh(scanGeometry, scanLineMaterial);
    scanLine.position.set(0, 0.15, -0.8);
    scene.add(scanLine);
    scanLineRef.current = scanLine;

    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 400;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);
    const particleColors = new Float32Array(particleCount * 3);
    const particleVelocities = new Float32Array(particleCount * 3);
    const particleLifetimes = new Float32Array(particleCount);
    const particlePhases = new Float32Array(particleCount);

    const color1 = new THREE.Color(0x00d4ff);
    const color2 = new THREE.Color(0x7c3aed);
    const color3 = new THREE.Color(0x06b6d4);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 1.0 + Math.random() * 1.0;

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) + 0.1;
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);

      particleSizes[i] = Math.random() * 0.08 + 0.03;

      const colorMix = Math.random();
      let pColor: THREE.Color;
      if (colorMix < 0.33) pColor = color1;
      else if (colorMix < 0.66) pColor = color2;
      else pColor = color3;

      particleColors[i * 3] = pColor.r;
      particleColors[i * 3 + 1] = pColor.g;
      particleColors[i * 3 + 2] = pColor.b;

      particleVelocities[i * 3] = (Math.random() - 0.5) * 0.01;
      particleVelocities[i * 3 + 1] = (Math.random() - 0.5) * 0.01;
      particleVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01;

      particleLifetimes[i] = Math.random() * 100;
      particlePhases[i] = Math.random() * Math.PI * 2;
    }

    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particlesGeometry.setAttribute("size", new THREE.BufferAttribute(particleSizes, 1));
    particlesGeometry.setAttribute("aColor", new THREE.BufferAttribute(particleColors, 3));
    particlesGeometry.setAttribute("velocity", new THREE.BufferAttribute(particleVelocities, 3));
    particlesGeometry.setAttribute("lifetime", new THREE.BufferAttribute(particleLifetimes, 1));
    particlesGeometry.setAttribute("phase", new THREE.BufferAttribute(particlePhases, 1));

    const particleShaderMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        attribute float size;
        attribute vec3 aColor;
        attribute float lifetime;
        attribute float phase;
        attribute vec3 velocity;

        uniform float uTime;
        uniform float uPixelRatio;

        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vColor = aColor;

          float t = uTime + phase;
          vec3 pos = position;

          pos.x += sin(t * 0.5 + phase) * 0.3;
          pos.y += cos(t * 0.3 + phase) * 0.2;
          pos.z += sin(t * 0.4 + phase) * 0.3;

          float pulse = sin(t * 2.0 + phase) * 0.5 + 0.5;

          float life = mod(lifetime + uTime * 0.5, 100.0) / 100.0;
          vAlpha = pulse * (1.0 - life) * 0.8;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * pulse * (300.0 / -mvPosition.z) * uPixelRatio;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          float dist = length(gl_PointCoord - 0.5);
          if (dist > 0.5) discard;

          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particlesGeometry, particleShaderMaterial);
    scene.add(particles);
    particlesRef.current = particles;

    const beamGeometry = new THREE.ConeGeometry(0.12, 1.5, 8, 1, true);
    const beamMaterial = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.04,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const beams = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const beam = new THREE.Mesh(beamGeometry, beamMaterial);
      beam.position.y = 0.7;
      beam.rotation.y = (i / 4) * Math.PI * 2;
      beam.rotation.x = Math.PI;
      beams.add(beam);
    }
    scene.add(beams);
    beamsRef.current = beams;

    const ambientLight = new THREE.AmbientLight(0x101828, 0.4);
    scene.add(ambientLight);

    const rimLight = new THREE.PointLight(0x00d4ff, 3, 15);
    rimLight.position.set(3, 2, 3);
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    const warmLight = new THREE.PointLight(0x7c3aed, 2, 12);
    warmLight.position.set(-3, 1, -3);
    scene.add(warmLight);

    const backLight = new THREE.PointLight(0x06b6d4, 1.5, 10);
    backLight.position.set(0, -2, -4);
    scene.add(backLight);

    const accentLight = new THREE.PointLight(0xffffff, 1, 8);
    accentLight.position.set(0, 3, 2);
    scene.add(accentLight);

    const hemisphericLight = new THREE.HemisphereLight(0x00d4ff, 0x060d1b, 0.2);
    scene.add(hemisphericLight);

    const clock = new THREE.Clock();
    clockRef.current = clock;

    let glitchTimer = 0;
    let glitchActive = false;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const delta = clock.getDelta();

      currentRotationRef.current.x += (targetRotationRef.current.x - currentRotationRef.current.x) * 0.05;
      currentRotationRef.current.y += (targetRotationRef.current.y - currentRotationRef.current.y) * 0.05;

      if (autoRotateRef.current) {
        targetRotationRef.current.y += delta * 0.15 * rotationSpeedRef.current;
        targetRotationRef.current.x = Math.sin(elapsed * 0.3) * 0.15;
      }

      const baseRotX = currentRotationRef.current.x;
      const baseRotY = currentRotationRef.current.y;

      hologramMaterial.uniforms.uTime.value = elapsed;
      wireframeMaterial.uniforms.uTime.value = elapsed;
      glowRingMaterial.uniforms.uTime.value = elapsed;
      scanLineMaterial.uniforms.uTime.value = elapsed;
      particleShaderMaterial.uniforms.uTime.value = elapsed;

      glitchTimer += delta;
      if (glitchTimer > 3 + Math.random() * 5) {
        glitchActive = true;
        glitchTimer = 0;
      }
      if (glitchActive) {
        hologramMaterial.uniforms.uGlitch.value = 1;
        glitchActive = false;
      } else {
        hologramMaterial.uniforms.uGlitch.value = 0;
      }

      if (torusRef.current) {
        const rot = elementRotations.current.torus;
        rot.x += rot.speedX * delta;
        rot.y += rot.speedY * delta;
        rot.z += rot.speedZ * delta;

        torusRef.current.rotation.x = rot.x + baseRotX * 0.5;
        torusRef.current.rotation.y = rot.y + baseRotY;
        torusRef.current.rotation.z = rot.z;

        const pulse = 1 + Math.sin(elapsed * 1.5) * 0.05;
        torusRef.current.scale.setScalar(pulse);
      }

      if (profilePlaneRef.current) {
        const rot = elementRotations.current.profile;
        rot.y += rot.speedY * delta;

        profilePlaneRef.current.rotation.y = rot.y + baseRotY * 0.3;
        profilePlaneRef.current.rotation.x = baseRotX * 0.2 - 0.05;

        const breath = 1 + Math.sin(elapsed * 1.2) * 0.02;
        profilePlaneRef.current.scale.y = breath;
        profilePlaneRef.current.scale.x = breath;
      }

      if (particlesRef.current) {
        const rot = elementRotations.current.particles;
        rot.x += rot.speedX * delta;
        rot.y += rot.speedY * delta;
        rot.z += rot.speedZ * delta;

        particlesRef.current.rotation.x = rot.x + baseRotX * 0.1;
        particlesRef.current.rotation.y = rot.y + baseRotY * 0.2;
        particlesRef.current.rotation.z = rot.z;
      }

      if (glowRingRef.current) {
        const rot = elementRotations.current.glowRing;
        rot.y += rot.speedY * delta;

        glowRingRef.current.rotation.z = rot.y + baseRotY * 0.5;
        glowRingRef.current.rotation.x = baseRotX * 0.1;
      }

      if (hologramLinesRef.current) {
        const rot = elementRotations.current.hologramLines;
        rot.x += rot.speedX * delta;
        rot.y += rot.speedY * delta;
        rot.z += rot.speedZ * delta;

        hologramLinesRef.current.rotation.x = rot.x + baseRotX * 0.3;
        hologramLinesRef.current.rotation.y = rot.y + baseRotY * 0.5;
        hologramLinesRef.current.rotation.z = rot.z;
      }

      if (scanLineRef.current) {
        scanLineRef.current.rotation.y = baseRotY * 0.2;
        scanLineRef.current.rotation.x = baseRotX * 0.1;
        scanLineRef.current.position.y = 0.15 + Math.sin(elapsed * 0.8) * 0.3;
      }

      if (beamsRef.current) {
        beamsRef.current.rotation.y = elapsed * 0.08 + baseRotY * 0.3;
        beamsRef.current.rotation.x = baseRotX * 0.1;
      }

      if (rimLightRef.current) {
        rimLightRef.current.position.x = Math.sin(elapsed * 0.4) * 4 + baseRotY * 2;
        rimLightRef.current.position.z = Math.cos(elapsed * 0.3) * 4;
        rimLightRef.current.position.y = 2 + Math.sin(elapsed * 0.7) * 1;
        rimLightRef.current.intensity = 2.5 + Math.sin(elapsed * 2) * 0.5;
      }

      if (cameraRef.current) {
        cameraRef.current.position.x = Math.sin(elapsed * 0.15) * 0.3 + baseRotY * 0.5;
        cameraRef.current.position.y = 1.2 + Math.cos(elapsed * 0.1) * 0.2 + baseRotX * 0.3;
        cameraRef.current.lookAt(0, 0.3, 0);
      }

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (cameraRef.current && rendererRef.current && ref.current) {
        const containerWidth = ref.current.clientWidth || 180;
        const containerHeight = ref.current.clientHeight || 180;
        cameraRef.current.aspect = containerWidth / containerHeight;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(containerWidth, containerHeight);
        particleShaderMaterial.uniforms.uPixelRatio.value = rendererRef.current.getPixelRatio();
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      container?.removeEventListener("mousemove", handleMouseMove);
      container?.removeEventListener("touchmove", handleTouchMove);
      container?.removeEventListener("mouseleave", handleMouseLeave);
      container?.removeEventListener("mousedown", handleMouseDown);
      container?.removeEventListener("mouseup", handleMouseUp);
      container?.removeEventListener("touchstart", handleMouseDown);
      container?.removeEventListener("touchend", handleMouseUp);
      window.removeEventListener("resize", handleResize);

      rendererRef.current?.dispose();

      planeGeometry.dispose();
      torusGeometry.dispose();
      ringGeometry.dispose();
      scanGeometry.dispose();
      particlesGeometry.dispose();
      beamGeometry.dispose();

      hologramMaterial.dispose();
      wireframeMaterial.dispose();
      glowRingMaterial.dispose();
      scanLineMaterial.dispose();
      particleShaderMaterial.dispose();
      beamMaterial.dispose();
      lineMaterial.dispose();
      particleMaterial.dispose();

      profileTexture.dispose();
    };
  }, [handleMouseMove, handleTouchMove, handleMouseLeave, handleMouseDown, handleMouseUp]);

  return (
    <div
      ref={ref}
      className="hologram-canvas-container"
      style={{ width: "100%", height: "100%", position: "relative" }}
    >
      <div className="hologram-ui-overlay">
        <div>◈ HOLOGRAM PROFILE v2.0 ◈</div>
        <div>
          <span>☷ DRAG TO ROTATE 360°</span>
          <span>⌘ AUTO-ROTATE</span>
          <span>⟳ INFINITE SPIN</span>
        </div>
      </div>

      <div className="holo-corner top-left" />
      <div className="holo-corner top-right" />
      <div className="holo-corner bottom-left" />
      <div className="holo-corner bottom-right" />
    </div>
  );
}