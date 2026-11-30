import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Avatar3DProps {
  isSpeaking: boolean;
  isMotionPaused: boolean;
  audioLevelRef: React.MutableRefObject<number>;
  frequencyDataRef: React.MutableRefObject<Uint8Array | null>;
}

export function Avatar3D({
  isSpeaking,
  isMotionPaused,
  audioLevelRef,
  frequencyDataRef,
}: Avatar3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const speakingRef = useRef(isSpeaking);
  const pausedRef = useRef(isMotionPaused);

  useEffect(() => {
    speakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    pausedRef.current = isMotionPaused;
  }, [isMotionPaused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0.05, 4.9);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const rimCyan = new THREE.PointLight(0x38bdf8, 2.2, 12);
    rimCyan.position.set(2.2, 1.4, 2.5);
    scene.add(rimCyan);

    const rimIndigo = new THREE.PointLight(0x818cf8, 2.0, 12);
    rimIndigo.position.set(-2.2, -0.8, 2.2);
    scene.add(rimIndigo);

    const avatarGroup = new THREE.Group();
    scene.add(avatarGroup);

    // 1. Sculpted 3D curved portrait relief mesh
    const planeGeo = new THREE.PlaneGeometry(2.05, 2.78, 24, 24);
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Gentle cylindrical/spherical bust curvature so it feels 3D in perspective
      const normX = x / 1.025;
      const normY = y / 1.39;
      const zCurve = Math.max(0, 1 - normX * normX * 0.75 - normY * normY * 0.18) * 0.28;
      pos.setZ(i, zCurve);
    }
    planeGeo.computeVertexNormals();

    const textureLoader = new THREE.TextureLoader();
    const portraitTexture = textureLoader.load(
      `${import.meta.env.BASE_URL}naman-cutout.png`,
      () => {
        renderer.render(scene, camera);
      }
    );
    portraitTexture.colorSpace = THREE.SRGBColorSpace;

    const portraitMat = new THREE.MeshStandardMaterial({
      map: portraitTexture,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.45,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    const portraitMesh = new THREE.Mesh(planeGeo, portraitMat);
    portraitMesh.position.y = -0.05;
    avatarGroup.add(portraitMesh);

    // 2. Two 3D Holographic Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(1.48, 0.012, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.42,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 2.4, 0.25, 0);
    ring1.position.z = -0.15;
    avatarGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.66, 0.01, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.3,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 2.6, -0.35, 0);
    ring2.position.z = -0.2;
    avatarGroup.add(ring2);

    // 3. 3D Audio-Reactive Spectrum Halo (32 3D bars behind the bust)
    const barCount = 32;
    const barGeo = new THREE.BoxGeometry(0.032, 0.14, 0.032);
    const bars: THREE.Mesh[] = [];
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 0.15, -0.45);
    avatarGroup.add(haloGroup);

    for (let i = 0; i < barCount; i++) {
      const angle = (i / barCount) * Math.PI * 2;
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x38bdf8 : 0x2dd4bf,
        transparent: true,
        opacity: 0.55,
      });
      const bar = new THREE.Mesh(barGeo, mat);
      const radius = 1.32;
      bar.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      bar.rotation.z = angle - Math.PI / 2;
      haloGroup.add(bar);
      bars.push(bar);
    }

    // Pointer tracking inside the avatar container
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    const clock = new THREE.Clock();
    let animId = 0;
    let smoothedLevel = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (pausedRef.current) {
        return;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      const rawLevel = speakingRef.current ? audioLevelRef.current : 0;
      smoothedLevel += (rawLevel - smoothedLevel) * 0.25;

      // Subtle 3D head/bust follow + organic breathing + speaking nod
      const breatheY = Math.sin(t * 1.8) * 0.025;
      const speakNod = speakingRef.current ? Math.sin(t * 7.5) * 0.03 * (0.4 + smoothedLevel) : 0;
      avatarGroup.rotation.y = pointer.x * 0.26 + Math.sin(t * 0.8) * 0.04;
      avatarGroup.rotation.x = -pointer.y * 0.14 + speakNod;
      avatarGroup.position.y = breatheY;

      const speakScale = 1 + smoothedLevel * 0.035;
      portraitMesh.scale.setScalar(speakScale);

      // Orbital rings react to speech
      ring1.rotation.z = t * (speakingRef.current ? 0.55 : 0.18);
      ring2.rotation.z = -t * (speakingRef.current ? 0.42 : 0.14);
      ring1.scale.setScalar(1 + smoothedLevel * 0.06);
      ring2.scale.setScalar(1 + smoothedLevel * 0.08);
      ringMat1.opacity = 0.35 + smoothedLevel * 0.5;

      // 3D spectrum bars react to frequency data
      haloGroup.rotation.z = t * 0.12;
      const freq = frequencyDataRef.current;
      bars.forEach((bar, idx) => {
        let boost = 0.25;
        if (speakingRef.current && freq && freq.length > 0) {
          const bin = Math.floor((idx / barCount) * (freq.length * 0.6));
          boost = 0.3 + (freq[bin] / 255) * 2.1;
        } else if (speakingRef.current) {
          boost = 0.4 + Math.abs(Math.sin(t * 8 + idx * 0.5)) * 1.2;
        }
        bar.scale.y += (boost - bar.scale.y) * 0.3;
        (bar.material as THREE.MeshBasicMaterial).opacity =
          speakingRef.current ? 0.45 + Math.min(boost * 0.25, 0.55) : 0.25;
      });

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);

      planeGeo.dispose();
      portraitTexture.dispose();
      portraitMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      barGeo.dispose();
      bars.forEach((b) => (b.material as THREE.Material).dispose());
      renderer.dispose();

      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [audioLevelRef, frequencyDataRef]);

  return <div ref={mountRef} className="avatar-3d-canvas" aria-label="Interactive 3D Avatar of Naman Suresh Nag" />;
}
