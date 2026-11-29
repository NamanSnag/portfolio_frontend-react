import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Scene3DProps {
  isPaused: boolean;
}

export function Scene3D({ isPaused }: Scene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(isPaused);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = containerRef.current;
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

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting for sleek obsidian + cobalt/cyan/violet reflections
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 2.8);
    keyLight.position.set(5, 5, 6);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x818cf8, 2.4, 24);
    fillLight.position.set(-5, -3, 4);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x22d3ee, 2.0, 20);
    rimLight.position.set(3, -5, -4);
    scene.add(rimLight);

    // Main sculptural rig
    const rig = new THREE.Group();
    scene.add(rig);

    // 1. Glassmorphic / Iridescent TorusKnot core
    const knotGeo = new THREE.TorusKnotGeometry(1.45, 0.42, 180, 28, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      emissive: 0x0b1630,
      emissiveIntensity: 0.45,
      metalness: 0.35,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      iridescence: 0.85,
      iridescenceIOR: 1.4,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rig.add(knotMesh);

    // 2. Subtle architectural wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
    });
    const cageMesh = new THREE.LineSegments(cageEdges, cageMat);
    rig.add(cageMesh);

    // 3. Orbital rings & glowing microservice nodes
    const orbitGroup = new THREE.Group();
    rig.add(orbitGroup);

    const ringGeo = new THREE.TorusGeometry(2.85, 0.012, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.32,
    });

    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.set(Math.PI / 3, Math.PI / 6, 0);
    orbitGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat.clone());
    (ring2.material as THREE.MeshBasicMaterial).color.setHex(0x22d3ee);
    (ring2.material as THREE.MeshBasicMaterial).opacity = 0.24;
    ring2.scale.setScalar(1.16);
    ring2.rotation.set(-Math.PI / 4, Math.PI / 2.5, 0);
    orbitGroup.add(ring2);

    const nodeGeo = new THREE.SphereGeometry(0.085, 20, 20);
    const nodeColors = [0x38bdf8, 0x818cf8, 0x2dd4bf, 0xa855f7];
    const nodes: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; tilt: number }[] = [];

    nodeColors.forEach((hex, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 1.6,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      orbitGroup.add(mesh);
      nodes.push({
        mesh,
        radius: idx % 2 === 0 ? 2.85 : 3.3,
        speed: 0.45 + idx * 0.12,
        offset: (idx * Math.PI) / 2,
        tilt: idx % 2 === 0 ? 0.8 : -0.65,
      });
    });

    // 4. Subtle ambient particle field
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.038,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interactive state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };
    updateScroll();

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      if (pausedRef.current) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', onResize);

    // Initial placement for crisp static frame
    const isDesktop = window.innerWidth >= 900;
    rig.position.set(isDesktop ? 2.1 : 0, isDesktop ? 0.1 : 0.9, 0);
    renderer.render(scene, camera);

    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (pausedRef.current) {
        return;
      }

      // Smooth pointer lerp
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      // Scroll-choreographed rig position
      const desktop = window.innerWidth >= 900;
      const targetRigX = desktop
        ? Math.cos(scrollProgress * Math.PI * 1.5) * 2.15
        : 0;
      const targetRigY = desktop
        ? Math.sin(scrollProgress * Math.PI) * -0.45
        : 0.9 - scrollProgress * 0.6;
      const targetScale = desktop ? 1 - scrollProgress * 0.14 : 0.72;

      rig.position.x += (targetRigX - rig.position.x) * 0.06;
      rig.position.y += (targetRigY - rig.position.y) * 0.06;
      rig.scale.setScalar(rig.scale.x + (targetScale - rig.scale.x) * 0.06);

      // Gentle sculpture rotation + pointer parallax
      knotMesh.rotation.x = elapsed * 0.18 + pointer.y * 0.25 + scrollProgress * 1.4;
      knotMesh.rotation.y = elapsed * 0.26 + pointer.x * 0.35 + scrollProgress * 2.2;

      cageMesh.rotation.y = -elapsed * 0.12 + pointer.x * 0.2;
      cageMesh.rotation.z = elapsed * 0.08;

      orbitGroup.rotation.y = elapsed * 0.14 + scrollProgress * 0.8;
      orbitGroup.rotation.x = pointer.y * 0.15;

      nodes.forEach((n) => {
        const angle = elapsed * n.speed + n.offset;
        n.mesh.position.set(
          Math.cos(angle) * n.radius,
          Math.sin(angle) * n.radius * Math.sin(n.tilt),
          Math.sin(angle) * n.radius * Math.cos(n.tilt)
        );
      });

      particles.rotation.y = elapsed * 0.02 + pointer.x * 0.04;
      particles.rotation.x = pointer.y * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', onResize);

      knotGeo.dispose();
      knotMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      (ring2.material as THREE.Material).dispose();
      nodeGeo.dispose();
      nodes.forEach((n) => (n.mesh.material as THREE.Material).dispose());
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="scene-3d-canvas" aria-hidden="true" />;
}
