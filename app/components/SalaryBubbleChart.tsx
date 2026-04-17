"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { professions, type Profession } from "@/lib/salaryData";

const INDUSTRY_COLORS: Record<string, number> = {
  tech: 0x10b981,
  finance: 0xf59e0b,
  healthcare: 0x3b82f6,
  education: 0x6b7280,
  legal: 0x8b5cf6,
  engineering: 0xf97316,
  government: 0xef4444,
  business: 0x14b8a6,
  media: 0xec4899,
  agriculture: 0x84cc16,
};

const INDUSTRY_HEX: Record<string, string> = {
  tech: "#10b981", finance: "#f59e0b", healthcare: "#3b82f6",
  education: "#6b7280", legal: "#8b5cf6", engineering: "#f97316",
  government: "#ef4444", business: "#14b8a6", media: "#ec4899", agriculture: "#84cc16",
};

const INDUSTRY_LABELS: Record<string, string> = {
  tech: "Tech", finance: "Finance", healthcare: "Healthcare",
  education: "Education", legal: "Legal", engineering: "Engineering",
  government: "Government", business: "Business", media: "Media", agriculture: "Agri & Other",
};

type Bubble = { mesh: THREE.Mesh; prof: Profession; baseY: number; phase: number; speed: number };
type Tooltip = { visible: boolean; x: number; y: number; prof: Profession | null };
type Props = { activeIndustry: string | null };

function fmt(n: number) {
  return n >= 1000000 ? `KES ${(n / 1000000).toFixed(1)}M` : `KES ${(n / 1000).toFixed(0)}K`;
}

export default function SalaryBubbleChart({ activeIndustry }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);
  const activeRef = useRef(activeIndustry);
  const bubblesRef = useRef<Bubble[]>([]);
  const [tooltip, setTooltip] = useState<Tooltip>({ visible: false, x: 0, y: 0, prof: null });
  const router = useRouter();

  // Keep active industry in sync without re-running init effect
  useEffect(() => {
    activeRef.current = activeIndustry;
    bubblesRef.current.forEach(({ mesh, prof }) => {
      const mat = mesh.material as THREE.MeshStandardMaterial;
      const match = activeIndustry === null || prof.industry === activeIndustry;
      mat.opacity = match ? 1 : 0.08;
      mesh.scale.setScalar(match ? 1 : 0.9);
    });
  }, [activeIndustry]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let bubbles: Bubble[] = [];
    let mouseX = 0, mouseY = 0, orbitAngle = 0;
    let hoveredMesh: THREE.Mesh | null = null;
    let initialized = false;

    const init = (w: number, h: number) => {
      if (initialized || w === 0 || h === 0) return;
      initialized = true;

      // Renderer — solid dark background so it's always visible
      renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      renderer.setClearColor(0x0a0a0f, 1);
      mount.appendChild(renderer.domElement);

      // Scene + Camera
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000);
      camera.position.set(0, 0, 30);

      // Lighting
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const dir = new THREE.DirectionalLight(0xffffff, 1.4);
      dir.position.set(10, 20, 15);
      scene.add(dir);

      // Bubbles
      const MIN = Math.min(...professions.map((p) => p.avgSalary));
      const MAX = Math.max(...professions.map((p) => p.avgSalary));

      bubbles = professions.map((prof, i) => {
        const t = (prof.avgSalary - MIN) / (MAX - MIN);
        const r = 0.45 + t * 2.1;
        const geo = new THREE.SphereGeometry(r, 32, 32);
        const col = INDUSTRY_COLORS[prof.industry] ?? 0x10b981;
        const mat = new THREE.MeshStandardMaterial({
          color: col, transparent: true, opacity: 1,
          roughness: 0.35, metalness: 0.1,
          emissive: col, emissiveIntensity: 0.08,
        });
        const mesh = new THREE.Mesh(geo, mat);

        // Fibonacci sphere distribution
        const phi = Math.acos(-1 + (2 * i) / professions.length);
        const theta = Math.sqrt(professions.length * Math.PI) * phi;
        const sr = 11 + Math.random() * 3;
        mesh.position.set(
          sr * Math.sin(phi) * Math.cos(theta),
          sr * Math.cos(phi),
          sr * Math.sin(phi) * Math.sin(theta) * 0.6
        );
        scene.add(mesh);

        return { mesh, prof, baseY: mesh.position.y, phase: Math.random() * Math.PI * 2, speed: 0.3 + Math.random() * 0.4 };
      });

      bubblesRef.current = bubbles;

      // Raycaster
      const raycaster = new THREE.Raycaster();
      const mouse2D = new THREE.Vector2();

      const onMouseMove = (e: MouseEvent) => {
        const rect = mount.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        mouse2D.set(mouseX, mouseY);
        raycaster.setFromCamera(mouse2D, camera);
        const hits = raycaster.intersectObjects(bubbles.map((b) => b.mesh));

        if (hits.length > 0) {
          const b = bubbles.find((b) => b.mesh === hits[0].object);
          if (b) {
            if (hoveredMesh !== b.mesh) {
              if (hoveredMesh) {
                const m = hoveredMesh.material as THREE.MeshStandardMaterial;
                m.emissiveIntensity = 0.08;
                hoveredMesh.scale.setScalar(activeRef.current === null || bubbles.find((bx) => bx.mesh === hoveredMesh)?.prof.industry === activeRef.current ? 1 : 0.9);
              }
              hoveredMesh = b.mesh;
              (hoveredMesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.4;
              hoveredMesh.scale.setScalar(1.3);
            }
            mount.style.cursor = "pointer";
            setTooltip({ visible: true, x: e.clientX - rect.left, y: e.clientY - rect.top, prof: b.prof });
          }
        } else {
          if (hoveredMesh) {
            (hoveredMesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.08;
            const b = bubbles.find((bx) => bx.mesh === hoveredMesh);
            hoveredMesh.scale.setScalar(activeRef.current === null || b?.prof.industry === activeRef.current ? 1 : 0.9);
            hoveredMesh = null;
          }
          mount.style.cursor = "default";
          setTooltip({ visible: false, x: 0, y: 0, prof: null });
        }
      };

      const onClick = (e: MouseEvent) => {
        const rect = mount.getBoundingClientRect();
        mouse2D.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
        raycaster.setFromCamera(mouse2D, camera);
        const hits = raycaster.intersectObjects(bubbles.map((b) => b.mesh));
        if (hits.length > 0) {
          const b = bubbles.find((b) => b.mesh === hits[0].object);
          if (b) router.push(`/salaries/${b.prof.slug}`);
        }
      };

      mount.addEventListener("mousemove", onMouseMove);
      mount.addEventListener("click", onClick);

      // Visibility pause
      const onVisibility = () => {
        if (document.hidden) cancelAnimationFrame(frameRef.current);
        else animate();
      };
      document.addEventListener("visibilitychange", onVisibility);

      let t = 0;
      const animate = () => {
        frameRef.current = requestAnimationFrame(animate);
        t += 0.008;
        orbitAngle += 0.0015;

        // Parallax camera drift
        camera.position.x += (mouseX * 3 - camera.position.x) * 0.04;
        camera.position.y += (mouseY * 2 - camera.position.y) * 0.04;

        // Auto orbit + mouse parallax
        scene.rotation.y = orbitAngle + mouseX * 0.26;
        scene.rotation.x = mouseY * 0.15;

        // Sine float
        bubbles.forEach((b) => {
          b.mesh.position.y = b.baseY + Math.sin(t * b.speed + b.phase) * 0.4;
        });

        renderer.render(scene, camera);
      };
      animate();

      // Cleanup stored so ResizeObserver can call it
      (mount as HTMLDivElement & { __cleanup?: () => void }).__cleanup = () => {
        cancelAnimationFrame(frameRef.current);
        mount.removeEventListener("mousemove", onMouseMove);
        mount.removeEventListener("click", onClick);
        document.removeEventListener("visibilitychange", onVisibility);
        renderer.dispose();
        if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      };
    };

    const resize = () => {
      if (!initialized || !renderer) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    // Use ResizeObserver so we init as soon as the container has real dimensions
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (!initialized && width > 0 && height > 0) {
        init(width, height);
      } else {
        resize();
      }
    });
    ro.observe(mount);

    // Also try immediately in case the element already has dimensions
    init(mount.clientWidth, mount.clientHeight);

    window.addEventListener("resize", resize);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", resize);
      const cleanup = (mount as HTMLDivElement & { __cleanup?: () => void }).__cleanup;
      if (cleanup) cleanup();
    };
  }, [router]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div ref={mountRef} style={{ width: "100%", height: "100%" }} />

      {tooltip.visible && tooltip.prof && (
        <div
          className="pointer-events-none absolute z-20 px-4 py-3 rounded-xl"
          style={{
            left: tooltip.x > 220 ? tooltip.x - 190 : tooltip.x + 16,
            top: Math.max(tooltip.y - 70, 8),
            background: "rgba(10,10,20,0.95)",
            border: `1px solid ${INDUSTRY_HEX[tooltip.prof.industry] ?? "#10b981"}45`,
            backdropFilter: "blur(12px)",
            minWidth: 170,
          }}
        >
          <p className="text-sm font-bold mb-0.5" style={{ color: "#f1f5f9" }}>{tooltip.prof.name}</p>
          <p className="text-xs mb-1.5" style={{ color: INDUSTRY_HEX[tooltip.prof.industry] ?? "#10b981" }}>
            {INDUSTRY_LABELS[tooltip.prof.industry]}
          </p>
          <p className="text-base font-bold" style={{ color: "#10b981" }}>{fmt(tooltip.prof.avgSalary)}/mo</p>
          <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>Click to view full profile →</p>
        </div>
      )}
    </div>
  );
}
