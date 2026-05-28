"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Props {
  mouseX: number;
  mouseY: number;
}

export default function AstronautCanvas({ mouseX, mouseY }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef  = useRef({ x: mouseX, y: mouseY });
  const frameRef  = useRef<number>(0);

  useEffect(() => {
    mouseRef.current = { x: mouseX, y: mouseY };
  }, [mouseX, mouseY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    /* ── Lights ─────────────────────────────── */
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const key = new THREE.DirectionalLight(0xa78bfa, 3.2);
    key.position.set(3, 4, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0x38bdf8, 2.4);
    rim.position.set(-4, -1, 2); scene.add(rim);
    const fill = new THREE.DirectionalLight(0xfda4af, 1.5);
    fill.position.set(0, -3, 3); scene.add(fill);

    /* ── Materials ──────────────────────────── */
    const suit   = new THREE.MeshStandardMaterial({ color: 0xeeeef8, roughness: 0.38, metalness: 0.04 });
    const visor  = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.08, metalness: 0.7, transparent: true, opacity: 0.82 });
    const accent = new THREE.MeshStandardMaterial({ color: 0xa78bfa, roughness: 0.28, metalness: 0.12 });
    const detail = new THREE.MeshStandardMaterial({ color: 0xd8d8f0, roughness: 0.45 });
    const glowM  = new THREE.MeshStandardMaterial({ color: 0xfda4af, roughness: 0.5, transparent: true, opacity: 0.65, emissive: 0xfda4af, emissiveIntensity: 0.5 });

    /* ── Astronaut ──────────────────────────── */
    const astro = new THREE.Group();
    scene.add(astro);

    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.72, 40, 40), suit);
    torso.scale.set(1, 1.18, 0.9); torso.position.y = -0.12; astro.add(torso);

    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.58, 40, 40), suit);
    helm.position.y = 0.86; astro.add(helm);

    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.45, 40, 40), visor);
    lens.position.set(0.07, 0.86, 0.2); lens.scale.set(0.9, 0.74, 0.52); astro.add(lens);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.048, 18, 56), accent);
    ring.position.y = 0.86; ring.rotation.x = Math.PI * 0.06; astro.add(ring);

    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.58, 0.22), detail);
    pack.position.set(0, -0.1, -0.72); astro.add(pack);
    for (let i = -1; i <= 1; i++) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.46, 0.04), accent);
      l.position.set(i * 0.15, -0.1, -0.61); astro.add(l);
    }

    const makeArm = () => new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.68, 14), suit);
    const lArm = makeArm(); lArm.position.set(-0.9, -0.04, 0.1); lArm.rotation.set(0.2, 0, 0.52);  astro.add(lArm);
    const rArm = makeArm(); rArm.position.set( 0.9,  0.0,  0.1); rArm.rotation.set(-0.15, 0, -0.48); astro.add(rArm);

    const geoG = new THREE.SphereGeometry(0.21, 18, 18);
    const lGlove = new THREE.Mesh(geoG, accent); lGlove.position.set(-1.16, -0.36, 0.16); lGlove.scale.set(1, 0.84, 0.84); astro.add(lGlove);
    const rGlove = new THREE.Mesh(geoG, glowM);  rGlove.position.set( 1.16, -0.32, 0.16); rGlove.scale.set(1, 0.84, 0.84); astro.add(rGlove);

    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.045, 32), accent);
    badge.position.set(0.26, 0.15, 0.68); badge.rotation.x = Math.PI / 2; astro.add(badge);

    [-0.75, 0.75].forEach((x) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 24), glowM);
      p.position.set(x, 0.32, 0.36); p.rotation.x = Math.PI / 2; astro.add(p);
    });

    const tube = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 10, 22, Math.PI * 0.85), detail);
    tube.position.set(-0.32, 0.44, -0.28); tube.rotation.set(0.58, 0.42, 0.32); astro.add(tube);

    /* ── Gold sparks ────────────────────────── */
    const spPos = new Float32Array([-1.7,1.3,.5, 1.9,.9,.3, -1.3,-1.1,.4, 1.5,-1.4,.2, -.7,1.9,.6, .9,1.7,.3, 2.,-.3,.1, -1.9,.1,.5]);
    const spGeo = new THREE.BufferGeometry();
    spGeo.setAttribute("position", new THREE.BufferAttribute(spPos, 3));
    const spMat = new THREE.PointsMaterial({ color: 0xffd700, size: 0.09, transparent: true, opacity: 0.9 });
    astro.add(new THREE.Points(spGeo, spMat));

    astro.position.set(0.2, 0, 0);

    /* ── Moon ───────────────────────────────── */
    const moonGrp = new THREE.Group();
    moonGrp.position.set(0.2, 0, 0);
    scene.add(moonGrp);
    const moon = new THREE.Mesh(new THREE.SphereGeometry(0.22, 28, 28), new THREE.MeshStandardMaterial({ color: 0xcccce0, roughness: 0.75 }));
    moonGrp.add(moon);
    [[.06,.1,.22],[-.08,-.05,.21],[.12,-.1,.2]].forEach(([cx,cy,cz]) => {
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), new THREE.MeshStandardMaterial({ color: 0xaaaacc, roughness: 0.9 }));
      c.position.set(cx, cy, cz); moonGrp.add(c);
    });

    /* ── Starfield ──────────────────────────── */
    const sArr = new Float32Array(1400 * 3);
    for (let i = 0; i < 1400; i++) {
      sArr[i*3]   = (Math.random()-.5)*44;
      sArr[i*3+1] = (Math.random()-.5)*44;
      sArr[i*3+2] = (Math.random()-.5)*22 - 6;
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute("position", new THREE.BufferAttribute(sArr, 3));
    scene.add(new THREE.Points(sGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, transparent: true, opacity: 0.7, sizeAttenuation: true })));

    /* ── Animation ──────────────────────────── */
    let t = 0;
    const tick = () => {
      frameRef.current = requestAnimationFrame(tick);
      t += 0.012;
      const { x: mx, y: my } = mouseRef.current;

      astro.position.y      = Math.sin(t * 0.85) * 0.13;
      astro.rotation.y      = Math.sin(t * 0.38) * 0.1  + mx * 0.2;
      astro.rotation.x      = Math.sin(t * 0.28) * 0.06 - my * 0.12;
      astro.rotation.z      = Math.sin(t * 0.55) * 0.04;

      moon.position.set(
        Math.cos(t * 0.65) * 1.8,
        Math.sin(t * 0.45) * 0.55,
        Math.sin(t * 0.65) * 1.15
      );

      spMat.opacity  = 0.55 + Math.sin(t * 2.8) * 0.35;
      camera.position.x =  mx * 0.22;
      camera.position.y = -my * 0.14;
      camera.lookAt(0.2, 0, 0);

      renderer.render(scene, camera);
    };
    tick();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(frameRef.current);
      ro.disconnect();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
