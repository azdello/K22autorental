"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
/** 0 -> 1 -> 0 pulse centred on c */
const bump = (p: number, c: number, rise: number, hold: number) =>
  smooth((p - (c - hold - rise)) / rise) * (1 - smooth((p - (c + hold)) / rise));

export default function SuvShowcase() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup: () => void = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import(
        "three/examples/jsm/environments/RoomEnvironment.js"
      );
      const { RoundedBoxGeometry } = await import(
        "three/examples/jsm/geometries/RoundedBoxGeometry.js"
      );
      if (disposed) return;
      const host = hostRef.current;
      const wrap = wrapRef.current;
      const stick = stickRef.current;
      if (!host || !wrap || !stick) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      host.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 80);

      const key = new THREE.DirectionalLight(0xfff3e0, 2.4);
      key.position.set(4, 7, 5);
      const rim = new THREE.DirectionalLight(0xff9d2e, 3.2);
      rim.position.set(-6, 3, -5);
      const fill = new THREE.DirectionalLight(0x7fb2ff, 0.9);
      fill.position.set(-5, 2, 6);
      scene.add(key, rim, fill);

      /* ---------- materials ---------- */
      const paint = new THREE.MeshPhysicalMaterial({
        color: 0xd9dde3, metalness: 0.85, roughness: 0.27, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.35,
      });
      const glass = new THREE.MeshPhysicalMaterial({
        color: 0x04070b, metalness: 0.1, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.4,
      });
      const plastic = new THREE.MeshStandardMaterial({ color: 0x0a0b0d, roughness: 0.55, metalness: 0.2 });
      const chrome = new THREE.MeshStandardMaterial({ color: 0xe4e8ed, metalness: 1, roughness: 0.16 });
      const tireM = new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.88 });
      const rimM = new THREE.MeshStandardMaterial({ color: 0xb4bac2, metalness: 1, roughness: 0.2 });
      const brakeM = new THREE.MeshStandardMaterial({ color: 0x17181b, roughness: 0.6, metalness: 0.6 });
      const headM = new THREE.MeshBasicMaterial({ color: 0xfff6dc });
      const tailM = new THREE.MeshBasicMaterial({ color: 0xff2a18 });
      const amber = new THREE.MeshBasicMaterial({ color: 0xff9d2e });

      const turn = new THREE.Group();
      scene.add(turn);
      const car = new THREE.Group();
      turn.add(car);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const add = (geo: any, mat: InstanceType<typeof THREE.Material>, x: number, y: number, z: number, parent: InstanceType<typeof THREE.Object3D> = car) => {
        const m = new THREE.Mesh(geo, mat);
        m.position.set(x, y, z);
        parent.add(m);
        return m;
      };

      /* ---------- lower body: side profile with wheel arches, extruded ---------- */
      const AX_R = -1.3;
      const AX_F = 1.55;
      const ARCH = 0.62;
      const bodyShape = new THREE.Shape();
      bodyShape.moveTo(-2.33, 0.34);
      const arch = (cx: number) => {
        const dy = 0.34 - 0.375;
        const dx = Math.sqrt(ARCH * ARCH - dy * dy);
        const a0 = Math.atan2(dy, -dx);
        const a1 = Math.atan2(dy, dx);
        const start = a0 < 0 ? a0 + TAU : a0;
        const n = 28;
        for (let i = 0; i <= n; i++) {
          const a = start + (a1 - start) * (i / n);
          bodyShape.lineTo(cx + ARCH * Math.cos(a), 0.375 + ARCH * Math.sin(a));
        }
      };
      arch(AX_R);
      arch(AX_F);
      bodyShape.lineTo(2.33, 0.34);
      bodyShape.lineTo(2.36, 0.55);
      bodyShape.lineTo(2.33, 0.78);
      bodyShape.lineTo(2.2, 0.88);
      bodyShape.lineTo(1.0, 0.96);
      bodyShape.lineTo(-2.2, 0.96);
      bodyShape.lineTo(-2.33, 0.88);
      bodyShape.lineTo(-2.35, 0.55);
      bodyShape.closePath();
      const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
        depth: 1.7, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 6, curveSegments: 24,
      });
      bodyGeo.translate(0, 0, -0.85);
      {
        const pos = bodyGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          const end = smooth((Math.abs(x) - 1.7) / 0.7);
          const low = 1 - 0.05 * smooth((0.55 - y) / 0.4);
          pos.setZ(i, pos.getZ(i) * (1 - 0.16 * end) * low);
        }
        bodyGeo.computeVertexNormals();
      }
      add(bodyGeo, paint, 0, 0, 0);

      /* ---------- greenhouse ---------- */
      const ghShape = new THREE.Shape();
      ghShape.moveTo(1.0, 1.08);
      ghShape.lineTo(0.5, 1.68);
      ghShape.lineTo(-1.75, 1.72);
      ghShape.lineTo(-2.3, 1.38);
      ghShape.lineTo(-2.36, 1.08);
      ghShape.closePath();
      const ghGeo = new THREE.ExtrudeGeometry(ghShape, {
        depth: 1.4, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.03, bevelSegments: 3,
      });
      ghGeo.translate(0, 0, -0.7);
      {
        const pos = ghGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const y = pos.getY(i);
          pos.setZ(i, pos.getZ(i) * (1 - 0.1 * clamp((y - 1.08) / 0.64)));
        }
        ghGeo.computeVertexNormals();
      }
      add(ghGeo, glass, 0, 0, 0);

      const roof = new RoundedBoxGeometry(2.4, 0.08, 1.56, 3, 0.03);
      add(roof, paint, -0.67, 1.745, 0);
      const spoiler = new RoundedBoxGeometry(0.34, 0.05, 1.4, 3, 0.02);
      add(spoiler, paint, -2.22, 1.46, 0).rotation.z = 0.5;

      const pillar = (len: number, x: number, y: number, ang: number, w = 0.09) => {
        for (const s of [-1, 1]) {
          const m = add(new THREE.BoxGeometry(len, 0.07, w), paint, x, y, s * 0.77);
          m.rotation.z = ang;
        }
      };
      pillar(0.79, 0.75, 1.38, Math.atan2(0.6, -0.5)); // A pillar
      pillar(0.64, -0.15, 1.4, Math.PI / 2, 0.1); // B
      pillar(0.64, -1.2, 1.4, Math.PI / 2, 0.1); // C
      pillar(0.9, -2.05, 1.42, Math.atan2(0.64, 0.6) + Math.PI, 0.12); // D

      for (const s of [-1, 1]) {
        add(new THREE.BoxGeometry(3.3, 0.028, 0.02), chrome, -0.6, 1.1, s * 0.975);
        add(new THREE.CylinderGeometry(0.017, 0.017, 2.2, 10), plastic, -0.65, 1.8, s * 0.72).rotation.z = Math.PI / 2;
        add(new THREE.BoxGeometry(2.3, 0.02, 0.05), chrome, -0.65, 1.745, s * 0.78);
      }

      /* ---------- front and rear ---------- */
      add(new THREE.BoxGeometry(0.06, 0.2, 0.9), plastic, 2.43, 0.78, 0);
      add(new THREE.BoxGeometry(0.07, 0.015, 0.9), chrome, 2.445, 0.9, 0);
      add(new THREE.BoxGeometry(0.06, 0.12, 1.3), plastic, 2.4, 0.45, 0);
      for (const s of [-1, 1]) {
        add(new THREE.BoxGeometry(0.05, 0.085, 0.42), headM, 2.4, 0.97, s * 0.66);
        add(new THREE.BoxGeometry(0.05, 0.05, 0.14), headM, 2.4, 0.5, s * 0.78);
        add(new THREE.BoxGeometry(0.05, 0.12, 0.36), tailM, -2.42, 1.0, s * 0.68);
      }
      add(new THREE.BoxGeometry(0.04, 0.025, 1.0), tailM, -2.43, 1.0, 0);
      add(new THREE.BoxGeometry(0.03, 0.14, 0.42), new THREE.MeshStandardMaterial({ color: 0xe8e6d8, roughness: 0.5 }), -2.45, 0.62, 0);
      add(new THREE.BoxGeometry(0.1, 0.08, 1.7), plastic, -2.32, 0.3, 0);

      /* ---------- wheels ---------- */
      const makeWheel = (x: number, z: number) => {
        const g = new THREE.Group();
        g.position.set(x, 0.375, z);
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.375, 0.375, 0.27, 48), tireM);
        tire.rotation.x = Math.PI / 2;
        g.add(tire);
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.265, 0.2, 40), brakeM);
        disc.rotation.x = Math.PI / 2;
        g.add(disc);
        const side = Math.sign(z) || 1;
        const zf = side * 0.135;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.03, 12, 48), rimM);
        ring.position.z = zf;
        g.add(ring);
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * TAU;
          const sp = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.23, 0.04, 2, 0.012), rimM);
          sp.position.set(Math.sin(a) * 0.13, Math.cos(a) * 0.13, zf);
          sp.rotation.z = -a;
          g.add(sp);
        }
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 24), rimM);
        cap.rotation.x = Math.PI / 2;
        cap.position.z = zf;
        g.add(cap);
        car.add(g);
        return g;
      };
      const wheels = [makeWheel(AX_F, 0.74), makeWheel(AX_F, -0.74), makeWheel(AX_R, 0.74), makeWheel(AX_R, -0.74)];

      /* ---------- interior texture shown through open doors ---------- */
      const cv = document.createElement("canvas");
      cv.width = 512;
      cv.height = 320;
      const cx = cv.getContext("2d");
      if (cx) {
        const bg = cx.createLinearGradient(0, 0, 0, 320);
        bg.addColorStop(0, "#1b1713");
        bg.addColorStop(1, "#070606");
        cx.fillStyle = bg;
        cx.fillRect(0, 0, 512, 320);
        cx.fillStyle = "#7d6040";
        cx.beginPath();
        cx.roundRect(150, 70, 210, 190, 34);
        cx.fill();
        cx.fillStyle = "#94724b";
        cx.beginPath();
        cx.roundRect(170, 20, 150, 120, 40);
        cx.fill();
        cx.fillStyle = "#2a2623";
        cx.fillRect(0, 262, 512, 58);
        cx.fillStyle = "#3a3733";
        cx.fillRect(420, 90, 70, 150);
      }
      const intTex = new THREE.CanvasTexture(cv);
      intTex.colorSpace = THREE.SRGBColorSpace;
      const intMat = new THREE.MeshStandardMaterial({ map: intTex, roughness: 0.9 });

      /* ---------- doors (both sides) ---------- */
      const doors: { g: InstanceType<typeof THREE.Group>; side: number }[] = [];
      for (const s of [-1, 1]) {
        const recess = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.66), intMat);
        recess.position.set(0.42, 0.78, s * 0.978);
        if (s < 0) recess.rotation.y = Math.PI;
        car.add(recess);

        const hinge = new THREE.Group();
        hinge.position.set(0.9, 0, s * 1.0);
        car.add(hinge);
        const panel = new RoundedBoxGeometry(1.0, 0.64, 0.06, 4, 0.025);
        add(panel, paint, -0.5, 0.77, 0, hinge);
        add(new THREE.BoxGeometry(0.9, 0.58, 0.02), glass, -0.5, 1.4, -s * 0.0, hinge);
        add(new THREE.BoxGeometry(0.98, 0.03, 0.05), chrome, -0.5, 1.1, s * 0.005, hinge);
        add(new THREE.BoxGeometry(0.18, 0.035, 0.05), chrome, -0.78, 0.98, s * 0.04, hinge);
        add(new RoundedBoxGeometry(0.13, 0.1, 0.2, 3, 0.03), paint, -0.05, 1.17, s * 0.13, hinge);
        doors.push({ g: hinge, side: s });
      }


      /* ---------- detail: grille, mirrors, handles, plates, shut lines ---------- */
      const grille = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.2, 0.86, 3, 0.02), plastic);
      grille.position.set(2.43, 0.74, 0);
      car.add(grille);
      for (let i = 0; i < 5; i++) add(new THREE.BoxGeometry(0.02, 0.012, 0.8), chrome, 2.46, 0.67 + i * 0.04, 0);
      add(new THREE.BoxGeometry(0.075, 0.05, 0.2), chrome, 2.47, 0.76, 0);
      add(new THREE.BoxGeometry(0.04, 0.07, 0.34), new THREE.MeshStandardMaterial({ color: 0xf2f2f0, roughness: 0.6 }), 2.44, 0.33, 0);
      add(new THREE.BoxGeometry(0.1, 0.06, 1.2), chrome, 2.4, 0.27, 0);
      for (const s of [-1, 1]) {
        add(new RoundedBoxGeometry(0.2, 0.12, 0.09, 3, 0.03), plastic, 0.95, 1.12, s * 1.0);
        add(new THREE.BoxGeometry(0.02, 0.5, 0.012), plastic, 1.18 - 0.0, 0.7, s * 1.0).visible = false;
        add(new THREE.BoxGeometry(0.012, 0.6, 0.01), brakeM, -0.1, 0.8, s * 0.985);
        add(new THREE.BoxGeometry(0.012, 0.6, 0.01), brakeM, -1.15, 0.8, s * 0.985);
        add(new THREE.BoxGeometry(0.12, 0.03, 0.04), chrome, -0.3, 0.98, s * 1.0);
        add(new THREE.BoxGeometry(0.12, 0.03, 0.04), chrome, -1.35, 0.98, s * 1.0);
        add(new THREE.BoxGeometry(0.5, 0.05, 0.08), plastic, 0.2, 0.2, s * 0.9);
        add(new THREE.BoxGeometry(0.5, 0.05, 0.08), plastic, -0.4, 0.2, s * 0.9);
      }
      add(new THREE.BoxGeometry(0.02, 0.1, 0.34), new THREE.MeshStandardMaterial({ color: 0xf5f5f0, roughness: 0.5 }), -2.47, 0.5, 0);
      const badge = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 24), amber);
      badge.rotation.y = Math.PI / 2;
      badge.position.set(-2.46, 0.85, 0);
      car.add(badge);

      /* ---------- tailgate that lifts ---------- */
      const hatch = new THREE.Group();
      hatch.position.set(-1.78, 1.72, 0);
      car.add(hatch);
      const hl = 0.86;
      const hang = Math.atan2(-0.64, -0.58);
      const hm = new THREE.Group();
      hm.rotation.z = hang;
      hatch.add(hm);
      add(new THREE.BoxGeometry(hl, 0.035, 1.26), glass, hl / 2, 0.02, 0, hm);
      add(new THREE.BoxGeometry(hl, 0.05, 0.07), paint, hl / 2, 0.025, 0.66, hm);
      add(new THREE.BoxGeometry(hl, 0.05, 0.07), paint, hl / 2, 0.025, -0.66, hm);
      add(new THREE.BoxGeometry(0.07, 0.05, 1.26), paint, hl - 0.03, 0.025, 0, hm);

      /* ---------- headlight beams ---------- */
      const beamMat = new THREE.MeshBasicMaterial({ color: 0xfff2cc, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
      const beams: InstanceType<typeof THREE.Mesh>[] = [];
      for (const s of [-1, 1]) {
        const b = new THREE.Mesh(new THREE.ConeGeometry(0.5, 3.2, 24, 1, true), beamMat);
        b.rotation.z = -Math.PI / 2;
        b.position.set(2.45 + 1.6, 0.9, s * 0.66);
        car.add(b);
        beams.push(b);
      }

      /* ---------- turntable ---------- */
      const plat = new THREE.Mesh(
        new THREE.CylinderGeometry(3.7, 3.75, 0.14, 96),
        new THREE.MeshStandardMaterial({ color: 0x15171b, metalness: 0.8, roughness: 0.38, envMapIntensity: 0.9 })
      );
      plat.position.y = -0.07;
      turn.add(plat);
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.02, 8, 160), amber);
      ringA.rotation.x = Math.PI / 2;
      ringA.position.y = 0.004;
      turn.add(ringA);
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.01, 8, 160), new THREE.MeshBasicMaterial({ color: 0x6b4a1c }));
      ringB.rotation.x = Math.PI / 2;
      ringB.position.y = 0.004;
      turn.add(ringB);
      const ticks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.01, 0.2), amber, 72);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * TAU;
        dummy.position.set(Math.cos(a) * 3.3, 0.005, Math.sin(a) * 3.3);
        dummy.rotation.y = -a;
        dummy.scale.set(1, 1, i % 6 === 0 ? 1.8 : 1);
        dummy.updateMatrix();
        ticks.setMatrixAt(i, dummy.matrix);
      }
      turn.add(ticks);

      const sc = document.createElement("canvas");
      sc.width = 256;
      sc.height = 256;
      const sx = sc.getContext("2d");
      if (sx) {
        const g = sx.createRadialGradient(128, 128, 4, 128, 128, 126);
        g.addColorStop(0, "rgba(0,0,0,0.75)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        sx.fillStyle = g;
        sx.fillRect(0, 0, 256, 256);
      }
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(7.4, 3.4),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.01;
      turn.add(shadow);

      /* ---------- sizing ---------- */
      const size = () => {
        const w = stick.clientWidth;
        const h = stick.clientHeight;
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = w / h;
        const hfov = 2 * Math.atan(Math.tan((camera.fov * Math.PI) / 360) * camera.aspect);
        const needW = w < 700 ? 9.6 : 13;
        turn.position.x = w >= 900 ? 1.7 : 0;
        const dist = Math.max(needW / 2 / Math.tan(hfov / 2), 11);
        camera.userData.dist = dist;
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(stick);

      /* ---------- scroll driven ---------- */
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let target = reduce ? 0.14 : 0;
      let cur = target;
      const readScroll = () => {
        if (reduce) return;
        const r = wrap.getBoundingClientRect();
        const total = wrap.offsetHeight - stick.offsetHeight;
        target = clamp(-r.top / Math.max(total, 1));
      };
      readScroll();
      cur = target;
      window.addEventListener("scroll", readScroll, { passive: true });
      window.addEventListener("resize", readScroll);

      let visible = true;
      const io = new IntersectionObserver((e) => {
        visible = e[0].isIntersecting;
      });
      io.observe(wrap);

      let last = performance.now();
      let raf = 0;
      let lastStep = -1;
      let roll = 0;
      let prevCur = cur;
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (!visible) {
          last = now;
          return;
        }
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        cur += (target - cur) * (1 - Math.exp(-dt * 7));
        if (Math.abs(target - cur) < 0.0001) cur = target;

        turn.rotation.y = -0.9 + cur * TAU;
        const open1 = bump(cur, 0.143, 0.05, 0.05);
        const open2 = bump(cur, 0.643, 0.05, 0.05);
        doors.forEach((d) => {
          const o = d.side > 0 ? open1 : open2;
          d.g.rotation.y = d.side * o * 1.1;
        });
        const hOpen = bump(cur, 0.4, 0.05, 0.08);
        hatch.rotation.z = -hOpen * 1.15;
        beamMat.opacity = 0.07 * bump(cur, 0.5, 0.2, 0.15) + 0.03 * bump(cur, 0.14, 0.05, 0.05);
        roll += (cur - prevCur) * 70;
        prevCur = cur;
        wheels.forEach((w) => (w.rotation.z = -roll));
        car.position.y = Math.sin(cur * 90) * 0.004 * Math.min(1, Math.abs(target - cur) * 60);
        car.rotation.z = (open1 + open2) * -0.004;
        const dist = (camera.userData.dist as number) || 12;
        const dolly = 1 - 0.1 * Math.sin(cur * Math.PI);
        camera.position.set(0, 2.5 + Math.sin(cur * TAU) * 0.5, dist * dolly);
        camera.lookAt(0, 1.35, 0);
        renderer.render(scene, camera);

        const step = cur < 0.3 ? 0 : cur < 0.62 ? 1 : 2;
        if (step !== lastStep) {
          lastStep = step;
          wrap.dataset.step = String(step);
        }
        wrap.style.setProperty("--p", cur.toFixed(4));
      };
      raf = requestAnimationFrame(frame);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("scroll", readScroll);
        window.removeEventListener("resize", readScroll);
        ro.disconnect();
        io.disconnect();
        renderer.dispose();
        pmrem.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <section className="suvWrap" ref={wrapRef} data-step="0" aria-label="Scroll to turn the SUV around">
      <div className="suvStick" ref={stickRef}>
        <div className="suvCanvas" ref={hostRef} />

        <div className="suvStats tft">
          <ul>
            <li className="s0">
              <b>Family size</b>
              <span>Room for the whole crew</span>
            </li>
            <li className="s1">
              <b>Sedan or SUV</b>
              <span>Tell us the job and we match the car</span>
            </li>
            <li className="s2">
              <b>Cairnlea</b>
              <span>Pickup point, ready when you are</span>
            </li>
          </ul>
          <div className="suvBar" aria-hidden="true">
            <i />
          </div>
        </div>

        <div className="suvCopy">
          <h2 className="display secTitle">Room for everyone, ready to roll.</h2>
          <p className="lead">Scroll to turn the car around. Call with your dates and we confirm the SUV on the spot.</p>
          <Link href="/enquiry?type=SUV%20%2F%207-seat" className="btnSignal">
            Enquire about the SUV
          </Link>
        </div>
      </div>
    </section>
  );
}
