import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function MacroOrbit3D({ activePlan, theme }) {
  const mountRef = useRef(null);
  const planRef = useRef(activePlan);
  planRef.current = activePlan;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 360;
    let height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 4.4);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf4cf7b, 2.2);
    keyLight.position.set(3, 4, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2fb373, 1.8);
    rimLight.position.set(-3, -2, 3);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // Core wellness crystal / capsule
    const coreGeo = new THREE.OctahedronGeometry(0.68, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(activePlan.palette[0]),
      emissive: new THREE.Color(activePlan.palette[1]),
      emissiveIntensity: 0.35,
      metalness: 0.45,
      roughness: 0.22,
      flatShading: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // 3 Macro Torus Rings (Protein, Carbs, Healthy Fats)
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.08, 0.045, 16, 80),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(activePlan.palette[0]),
        metalness: 0.55,
        roughness: 0.25,
      })
    );
    ring1.rotation.set(0.95, 0.2, 0);
    group.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.038, 16, 80),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(activePlan.palette[1]),
        metalness: 0.5,
        roughness: 0.28,
      })
    );
    ring2.rotation.set(-0.75, 0.85, 0.3);
    group.add(ring2);

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.03, 16, 80),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(activePlan.palette[2]),
        metalness: 0.45,
        roughness: 0.3,
      })
    );
    ring3.rotation.set(0.35, -1.05, 0.5);
    group.add(ring3);

    // Orbiting nutrient spheres
    const satellites = [];
    const satGeo = new THREE.SphereGeometry(0.09, 16, 16);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(activePlan.palette[i % 3]),
        emissive: new THREE.Color(activePlan.palette[i % 3]),
        emissiveIntensity: 0.5,
      });
      const sat = new THREE.Mesh(satGeo, mat);
      group.add(sat);
      satellites.push({ mesh: sat, radius: 1.15 + (i % 3) * 0.2, speed: 0.7 + i * 0.14, offset: i * 1.05 });
    }

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      width = container.clientWidth || 360;
      height = container.clientHeight || 320;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    let animId = 0;
    const animate = (time) => {
      animId = requestAnimationFrame(animate);
      const t = time * 0.001;
      const p = planRef.current;

      // Smoothly tint rings to match selected meal plan
      coreMat.color.lerp(new THREE.Color(p.palette[0]), 0.06);
      coreMat.emissive.lerp(new THREE.Color(p.palette[1]), 0.06);
      ring1.material.color.lerp(new THREE.Color(p.palette[0]), 0.06);
      ring2.material.color.lerp(new THREE.Color(p.palette[1]), 0.06);
      ring3.material.color.lerp(new THREE.Color(p.palette[2]), 0.06);

      core.rotation.y = t * 0.55;
      core.rotation.x = Math.sin(t * 0.8) * 0.2;
      ring1.rotation.z = t * 0.5;
      ring2.rotation.z = -t * 0.42;
      ring3.rotation.x += 0.007;

      satellites.forEach((s, idx) => {
        const angle = t * s.speed + s.offset;
        s.mesh.position.set(
          Math.cos(angle) * s.radius,
          Math.sin(angle * 1.3) * 0.45,
          Math.sin(angle) * s.radius
        );
        s.mesh.material.color.lerp(new THREE.Color(p.palette[idx % 3]), 0.06);
      });

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div
      className="relative h-[300px] sm:h-[340px] rounded-3xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div ref={mountRef} className="w-full h-full" />
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap justify-center gap-2 pointer-events-none">
        {[
          { label: 'Protein', val: activePlan.macros.protein, color: activePlan.palette[0] },
          { label: 'Smart Carbs', val: activePlan.macros.carbs, color: activePlan.palette[1] },
          { label: 'Healthy Fats', val: activePlan.macros.fats, color: activePlan.palette[2] },
          { label: 'Fiber', val: activePlan.macros.fiber, color: '#94a3b8' },
        ].map((m) => (
          <span
            key={m.label}
            className="px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-md border flex items-center gap-1.5"
            style={{
              backgroundColor: theme === 'dark' ? 'rgba(16,18,20,0.78)' : 'rgba(255,255,255,0.88)',
              borderColor: 'var(--border-card)',
              color: 'var(--text-primary)',
            }}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
            {m.label} {m.val}%
          </span>
        ))}
      </div>
    </div>
  );
}
