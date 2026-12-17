import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { VITALITY_ZONES, BRAND } from '../data/coachingData';
import { Sparkles, RotateCw, ArrowRight, MessageCircle } from 'lucide-react';

export default function VitalityGlobe3D({ theme, selectedZoneId, onSelectZone }) {
  const mountRef = useRef(null);
  const [projectedPins, setProjectedPins] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const selectedRef = useRef(selectedZoneId);
  selectedRef.current = selectedZoneId;

  const activeZone = VITALITY_ZONES.find((z) => z.id === selectedZoneId) || VITALITY_ZONES[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 500;
    let height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 5.1);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const goldLight = new THREE.PointLight(0xf4cf7b, 3.2, 12);
    goldLight.position.set(2.5, 2.5, 3);
    scene.add(goldLight);

    const emeraldLight = new THREE.PointLight(0x2fb373, 2.8, 12);
    emeraldLight.position.set(-2.5, -2.0, 2.5);
    scene.add(emeraldLight);

    // Root Group that user can rotate
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Stylized Sculptural Vitality Double-Helix Spine
    const helixGroup = new THREE.Group();
    rootGroup.add(helixGroup);

    const strandMatA = new THREE.MeshStandardMaterial({
      color: 0xe5b454,
      emissive: 0x8a6116,
      emissiveIntensity: 0.45,
      metalness: 0.65,
      roughness: 0.25,
    });
    const strandMatB = new THREE.MeshStandardMaterial({
      color: 0x2fb373,
      emissive: 0x114d31,
      emissiveIntensity: 0.45,
      metalness: 0.5,
      roughness: 0.3,
    });
    const rungMat = new THREE.MeshStandardMaterial({
      color: 0xd95d39,
      emissive: 0x5c1d0b,
      emissiveIntensity: 0.35,
      metalness: 0.4,
      roughness: 0.4,
      transparent: true,
      opacity: 0.8,
    });

    const nodeGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const rungGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.72, 8);

    for (let i = 0; i < 24; i++) {
      const t = (i / 23) * Math.PI * 3.2 - Math.PI * 1.6;
      const y = (i / 23) * 2.9 - 1.45;
      const r = 0.36;

      const x1 = Math.cos(t) * r;
      const z1 = Math.sin(t) * r;
      const x2 = Math.cos(t + Math.PI) * r;
      const z2 = Math.sin(t + Math.PI) * r;

      const s1 = new THREE.Mesh(nodeGeo, strandMatA);
      s1.position.set(x1, y, z1);
      helixGroup.add(s1);

      const s2 = new THREE.Mesh(nodeGeo, strandMatB);
      s2.position.set(x2, y, z2);
      helixGroup.add(s2);

      if (i % 2 === 0) {
        const rung = new THREE.Mesh(rungGeo, rungMat);
        rung.position.set(0, y, 0);
        rung.rotation.z = Math.PI / 2;
        rung.rotation.y = -t;
        helixGroup.add(rung);
      }
    }

    // 2. Wireframe Energy Aura Sphere + 3 Orbital Rings
    const auraGeo = new THREE.IcosahedronGeometry(1.55, 2);
    const auraMat = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? 0xe5b454 : 0x175c3c,
      wireframe: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.14 : 0.16,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    rootGroup.add(auraMesh);

    const ringConfigs = [
      { radius: 1.78, tube: 0.012, color: 0xe5b454, rx: 1.15, ry: 0.45 },
      { radius: 1.95, tube: 0.01, color: 0x2fb373, rx: -0.9, ry: 0.75 },
      { radius: 1.62, tube: 0.01, color: 0xd95d39, rx: 0.35, ry: -1.1 },
    ];
    const rings = ringConfigs.map((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 96);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.55,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(cfg.rx, cfg.ry, 0);
      rootGroup.add(mesh);
      return mesh;
    });

    // 3. Ambient Gold & Emerald Wellness Particles
    const particleCount = 130;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const rad = 1.7 + Math.random() * 1.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = rad * Math.cos(phi);
      pPositions[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: theme === 'dark' ? 0xf4cf7b : 0x175c3c,
      size: 0.038,
      transparent: true,
      opacity: 0.7,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    // 4. Interactive Body Vitality Zone Nodes
    const zoneMeshes = VITALITY_ZONES.map((zone) => {
      const group = new THREE.Group();
      group.position.set(...zone.position);
      group.userData = { zoneId: zone.id };

      const coreGeo = new THREE.SphereGeometry(0.11, 24, 24);
      const coreMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(zone.color),
        emissive: new THREE.Color(zone.color),
        emissiveIntensity: 0.75,
        metalness: 0.3,
        roughness: 0.2,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      core.userData = { zoneId: zone.id };
      group.add(core);

      const haloGeo = new THREE.RingGeometry(0.15, 0.19, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(zone.color),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      group.add(halo);

      rootGroup.add(group);
      return { id: zone.id, group, core, halo };
    });

    // Pointer drag & click raycasting
    let dragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let prevPointer = { x: 0, y: 0 };
    let rotVelY = 0.0035;
    let rotVelX = 0;

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();

    const onPointerDown = (e) => {
      dragging = true;
      setIsDragging(true);
      pointerDownPos = { x: e.clientX, y: e.clientY };
      prevPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - prevPointer.x;
      const dy = e.clientY - prevPointer.y;
      rootGroup.rotation.y += dx * 0.008;
      rootGroup.rotation.x = Math.max(-0.55, Math.min(0.55, rootGroup.rotation.x + dy * 0.006));
      rotVelY = dx * 0.0015;
      rotVelX = dy * 0.001;
      prevPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      setIsDragging(false);

      // Treat short movement as a click on 3D zone node
      const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moveDist < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(
          zoneMeshes.map((z) => z.core),
          false
        );
        if (hits.length > 0 && hits[0].object?.userData?.zoneId) {
          onSelectZone(hits[0].object.userData.zoneId);
        }
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      width = container.clientWidth || 500;
      height = container.clientHeight || 460;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    // Animation loop
    let animId = 0;
    let frameCount = 0;
    const tempVec = new THREE.Vector3();

    const animate = (time) => {
      animId = requestAnimationFrame(animate);
      const t = time * 0.001;

      if (!dragging) {
        rootGroup.rotation.y += rotVelY;
        rootGroup.rotation.x += rotVelX;
        // Gently return to steady auto-orbit velocity
        rotVelY += (0.0032 - rotVelY) * 0.03;
        rotVelX *= 0.94;
        rootGroup.rotation.x *= 0.985;
      }

      helixGroup.rotation.y = t * 0.35;
      auraMesh.rotation.y = -t * 0.12;
      particles.rotation.y = t * 0.08;

      rings[0].rotation.z = t * 0.35;
      rings[1].rotation.z = -t * 0.28;
      rings[2].rotation.x += 0.004;

      // Pulse active zone & face halos toward camera
      const pins = [];
      zoneMeshes.forEach((zm, idx) => {
        const isActive = zm.id === selectedRef.current;
        const pulse = isActive ? 1.32 + Math.sin(t * 5) * 0.15 : 0.95 + Math.sin(t * 2 + idx) * 0.08;
        zm.core.scale.setScalar(pulse);
        zm.halo.scale.setScalar(isActive ? 1.55 + Math.sin(t * 4) * 0.2 : 1.0);
        zm.halo.lookAt(camera.position);

        // Project 3D position to 2D container coordinates every 2 frames
        if (frameCount % 2 === 0) {
          zm.group.getWorldPosition(tempVec);
          const worldZ = tempVec.z;
          tempVec.project(camera);
          const x = (tempVec.x * 0.5 + 0.5) * width;
          const y = (-tempVec.y * 0.5 + 0.5) * height;
          pins.push({
            id: zm.id,
            x,
            y,
            visible: worldZ > -0.85,
            depthOpacity: Math.max(0.35, Math.min(1, (worldZ + 1.5) / 2.2)),
          });
        }
      });

      if (frameCount % 2 === 0) {
        setProjectedPins(pins);
      }
      frameCount++;

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
    };
  }, [theme, onSelectZone]);

  const waUrl = `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
    `Hello Neelam & Jitendra! I explored the 3D Vitality Map and want coaching for: ${activeZone.title} (${activeZone.services.join(', ')}).`
  )}`;

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-center">
      {/* 3D Interactive Canvas Container */}
      <div
        className="lg:col-span-7 relative h-[420px] sm:h-[490px] rounded-3xl border overflow-hidden select-none"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          boxShadow: '0 24px 60px -15px rgba(0,0,0,0.35)',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(circle at 50% 45%, rgba(229,180,84,0.12), rgba(47,179,115,0.08) 55%, transparent 78%)'
                : 'radial-gradient(circle at 50% 45%, rgba(23,92,60,0.1), rgba(198,141,35,0.08) 55%, transparent 78%)',
          }}
        />

        {/* Top Bar Hint */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border"
            style={{
              backgroundColor: theme === 'dark' ? 'rgba(16,18,20,0.72)' : 'rgba(255,255,255,0.82)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-gold)',
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Interactive 3D Vitality Core
          </span>
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-md border"
            style={{
              backgroundColor: theme === 'dark' ? 'rgba(16,18,20,0.72)' : 'rgba(255,255,255,0.82)',
              borderColor: 'var(--border-card)',
              color: 'var(--text-secondary)',
            }}
          >
            <RotateCw className="w-3 h-3" />
            {isDragging ? 'Rotating...' : 'Drag to Rotate • Click Nodes'}
          </span>
        </div>

        {/* Three.js Canvas Mount */}
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Projected 2D Interactive Zone Pins */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {projectedPins.map((pin) => {
            if (!pin.visible) return null;
            const zone = VITALITY_ZONES.find((z) => z.id === pin.id);
            if (!zone) return null;
            const isActive = pin.id === selectedZoneId;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => onSelectZone(pin.id)}
                style={{
                  transform: `translate(${pin.x}px, ${pin.y}px) translate(-50%, -135%)`,
                  opacity: isActive ? 1 : pin.depthOpacity,
                  backgroundColor: isActive
                    ? zone.color
                    : theme === 'dark'
                    ? 'rgba(20, 23, 27, 0.88)'
                    : 'rgba(255, 255, 255, 0.92)',
                  color: isActive ? '#101214' : 'var(--text-primary)',
                  borderColor: zone.color,
                }}
                className="pointer-events-auto absolute top-0 left-0 px-2.5 py-1 rounded-full text-[11px] font-bold border shadow-lg transition-colors whitespace-nowrap cursor-pointer hover:scale-105"
              >
                {zone.title.split(' & ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Zone Inspector Card */}
      <div className="lg:col-span-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {VITALITY_ZONES.map((zone) => {
            const active = zone.id === selectedZoneId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onSelectZone(zone.id)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer"
                style={{
                  backgroundColor: active ? zone.color : 'var(--bg-card)',
                  color: active ? '#101214' : 'var(--text-secondary)',
                  borderColor: active ? zone.color : 'var(--border-card)',
                }}
              >
                {zone.title.split(' & ')[0]}
              </button>
            );
          })}
        </div>

        <div
          className="p-6 rounded-3xl border space-y-4"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="w-3.5 h-3.5 rounded-full inline-block shrink-0"
              style={{ backgroundColor: activeZone.color, boxShadow: `0 0 12px ${activeZone.color}` }}
            />
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-gold)' }}>
              Focus Zone Selected
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-bold font-serif-display" style={{ color: 'var(--text-primary)' }}>
              {activeZone.title}
            </h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              {activeZone.subtitle}
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>
              Included Coaching Services
            </div>
            <div className="flex flex-wrap gap-2">
              {activeZone.services.map((srv) => (
                <span
                  key={srv}
                  className="px-3 py-1 rounded-lg text-xs font-semibold border"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-card)',
                    color: 'var(--text-primary)',
                  }}
                >
                  ◆ {srv}
                </span>
              ))}
            </div>
          </div>

          <div
            className="p-3.5 rounded-2xl text-xs leading-relaxed border"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-card)',
              color: 'var(--text-secondary)',
            }}
          >
            <strong style={{ color: 'var(--accent-emerald)' }}>Coach Tip: </strong>
            {activeZone.tip}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-transform hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #1b6b4a, #154d32)',
                color: '#ffffff',
              }}
            >
              <MessageCircle className="w-4 h-4" />
              Book For {activeZone.title.split(' & ')[0]}
            </a>
            <a
              href="#wellness-quiz"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              Take Smart Health Quiz
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
