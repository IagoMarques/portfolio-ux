'use client';

import { useEffect, useRef } from 'react';
import { site } from '@/lib/site';
import { useLang } from '@/lib/i18n';

type Props = {
  accent: string;
};

// Camadas do terreno, de trás para a frente. Cada uma é uma faixa de relevo com superfície preta
// (esconde o que está atrás) e wireframe por cima. No scroll, cada camada sobe numa velocidade:
// a da frente sobe mais rápido e passa por cima das de trás e do título.
type Layer = {
  front: number; // z da borda da frente (mais perto da câmera = maior)
  depth: number; // profundidade da faixa
  base: number; // altura do "chão" da camada
  amp: number; // altura das cristas
  seed: number; // muda o formato do relevo
  lift: number; // quanto sobe por pixel de scroll (unidades 3D)
  opacity: number; // opacidade das linhas
  stations: [number, number][]; // estações [x, z] dentro desta camada
};

const LAYERS: Layer[] = [
  { front: -62, depth: 70, base: -1.2, amp: 2.0, seed: 3.7, lift: 0.002, opacity: 0.26, stations: [[44, -92], [-52, -104]] },
  { front: -30, depth: 50, base: -0.6, amp: 1.45, seed: 1.9, lift: 0.007, opacity: 0.4, stations: [[-38, -50], [24, -58]] },
  { front: 8, depth: 44, base: 0, amp: 1.0, seed: 0, lift: 0.014, opacity: 0.6, stations: [[-14, -18], [30, -10], [6, -30]] },
];
// Largura das faixas: cobre telas ultrawide (aspecto ~4:1). A densidade da malha é a mesma
// do layout original (96 divisões a cada 160 unidades).
const SX = 400;
const NX = 240; // divisões na largura
const NZ = 26; // divisões na profundidade (por camada)

function height(x: number, z: number, t: number, L: Layer) {
  const xx = x + L.seed * 37;
  const zz = z + t * 1.6 + L.seed * 11;
  // relevo mais baixo na borda da frente, mais alto no fundo da faixa
  const k = L.amp * (0.45 + 0.95 * Math.min(1, Math.max(0, (L.front - z) / L.depth)));
  let h =
    3.2 * Math.sin(0.09 * xx + 0.6) * Math.cos(0.07 * zz) +
    2.2 * Math.sin(0.15 * xx - 0.11 * zz) +
    1.4 * Math.sin(0.23 * zz + 0.05 * xx) +
    0.6 * Math.sin(0.41 * xx + 0.37 * zz);
  h = Math.max(0, h + 3.2);
  return L.base + h * k;
}

export default function Hero({ accent }: Props) {
  const { lang } = useLang();
  const headline = site.headline[lang];
  const roleLines = site.roleLines[lang];
  const locationLines = site.locationLines[lang];
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Reduz o título só o necessário para a linha mais longa caber na largura da tela
  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    const fit = () => {
      const lines = Array.from(title.querySelectorAll<HTMLElement>('.hero-line'));
      const current = parseFloat(title.style.getPropertyValue('--fit')) || 1;
      const natural = Math.max(...lines.map((l) => l.getBoundingClientRect().width)) / current;
      // Celular: o título ocupa a coluna entre as margens. Desktop: a janela menos 40px de cada lado.
      const mobile = window.matchMedia('(max-width: 760px)').matches;
      const available = mobile ? title.clientWidth : document.documentElement.clientWidth - 80;
      title.style.setProperty('--fit', String(natural > 0 ? Math.min(1, available / natural) : 1));
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [lang]);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import('three');
      const canvas = canvasRef.current;
      const section = sectionRef.current;
      const title = titleRef.current;
      if (disposed || !canvas || !section || !title) return;

      // Celular: malha ~7x mais leve, sem antialias e com menos pixels. Recalcular a malha cheia a cada
      // quadro travava a rolagem no iPhone.
      const lite = window.matchMedia('(max-width: 760px)').matches;
      const gSX = lite ? 120 : SX;
      const gNX = lite ? 48 : NX;
      const gNZ = lite ? 18 : NZ;
      let renderer: import('three').WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: !lite, alpha: true, powerPreference: 'high-performance' });
      } catch {
        return; // sem WebGL: o título continua visível, o hero fica só tipográfico
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2));
      renderer.setClearColor(0x000000, 0);
      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x000000, 55, 175);
      // FOV vertical fixo: em telas mais largas o enquadramento central não muda, só aparece mais terreno nas laterais
      const camera = new THREE.PerspectiveCamera(30, 1462 / 822, 0.1, 400);
      // Celular: canvas em retrato; um FOV maior mostra mais relevo sem a grade virar ruído
      const mobileQuery = window.matchMedia('(max-width: 760px)');
      const resize = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.fov = mobileQuery.matches ? 40 : 30;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
      const camBase = new THREE.Vector3(0, 20, 30);
      const look = new THREE.Vector3(0, 0, -30);
      // Celular: câmera mais baixa e mais perto, para as cristas encherem o retrato
      const camMobile = new THREE.Vector3(0, 26, 24);
      const lookMobile = new THREE.Vector3(0, 0, -40);
      camera.position.copy(camBase);
      camera.lookAt(look);

      const xs: number[] = [];
      for (let i = 0; i <= gNX; i++) xs.push(-gSX / 2 + (gSX * i) / gNX);
      const disposables: { dispose: () => void }[] = [];

      const layers = LAYERS.map((L, li) => {
        const group = new THREE.Group();
        scene.add(group);
        const zs: number[] = [];
        for (let j = 0; j <= gNZ; j++) zs.push(L.front - (L.depth * j) / gNZ);

        // Superfície preta: esconde o título e as camadas de trás
        const solidGeo = new THREE.PlaneGeometry(gSX, L.depth, gNX, gNZ);
        solidGeo.rotateX(-Math.PI / 2);
        solidGeo.translate(0, 0, L.front - L.depth / 2);
        const solidMat = new THREE.MeshBasicMaterial({
          color: 0x000000, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
        });
        const solid = new THREE.Mesh(solidGeo, solidMat);
        solid.renderOrder = li;
        group.add(solid);

        // Wireframe só com linhas de grade (sem diagonais)
        const segCount = (gNZ + 1) * gNX + (gNX + 1) * gNZ;
        const linePos = new Float32Array(segCount * 6);
        const lineGeo = new THREE.BufferGeometry();
        lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
        const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: L.opacity });
        group.add(new THREE.LineSegments(lineGeo, lineMat));

        // Estações
        const stPos = new Float32Array(L.stations.length * 6);
        const stGeo = new THREE.BufferGeometry();
        stGeo.setAttribute('position', new THREE.BufferAttribute(stPos, 3));
        const stMat = new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.5 + L.opacity * 0.7 });
        group.add(new THREE.LineSegments(stGeo, stMat));
        const tipPos = new Float32Array(L.stations.length * 3);
        const tipGeo = new THREE.BufferGeometry();
        tipGeo.setAttribute('position', new THREE.BufferAttribute(tipPos, 3));
        const tipMat = new THREE.PointsMaterial({ color: accent, size: 4 + 4 * L.opacity, sizeAttenuation: false });
        group.add(new THREE.Points(tipGeo, tipMat));

        disposables.push(solidGeo, lineGeo, stGeo, tipGeo, solidMat, lineMat, stMat, tipMat);

        const hs = new Float32Array((gNX + 1) * (gNZ + 1));
        const sp = solidGeo.attributes.position as import('three').BufferAttribute;
        const update = (t: number, scrolled: number) => {
          group.position.y = scrolled * L.lift;
          for (let j = 0; j <= gNZ; j++)
            for (let i = 0; i <= gNX; i++) {
              const idx = j * (gNX + 1) + i;
              const h = height(xs[i], zs[j], t, L);
              hs[idx] = h;
              sp.setY(idx, h);
            }
          sp.needsUpdate = true;
          let p = 0;
          const put = (i: number, j: number) => {
            linePos[p++] = xs[i];
            linePos[p++] = hs[j * (gNX + 1) + i];
            linePos[p++] = zs[j];
          };
          for (let j = 0; j <= gNZ; j++) for (let i = 0; i < gNX; i++) { put(i, j); put(i + 1, j); }
          for (let i = 0; i <= gNX; i++) for (let j = 0; j < gNZ; j++) { put(i, j); put(i, j + 1); }
          lineGeo.attributes.position.needsUpdate = true;
          L.stations.forEach(([x, z], n) => {
            const g = height(x, z, t, L);
            const top = g + 4 + 0.6 * Math.sin(t * 1.3 + n + li * 2);
            stPos.set([x, g, z, x, top, z], n * 6);
            tipPos.set([x, top, z], n * 3);
          });
          stGeo.attributes.position.needsUpdate = true;
          tipGeo.attributes.position.needsUpdate = true;
        };
        return { update };
      });
      const update = (t: number, scrolled: number) => layers.forEach((l) => l.update(t, scrolled));

      const target = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        target.x = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
        target.y = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
      };
      window.addEventListener('pointermove', onMove, { passive: true });

      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const t0 = performance.now();
      let raf = 0;

      const frame = () => {
        const r = section.getBoundingClientRect();
        const u = section.clientWidth / 1440;
        // Scroll parallax: o título desce na metade da velocidade, o terreno sobe e passa por cima dele
        const scrolled = Math.min(section.offsetHeight, Math.max(0, -r.top));
        const mobile = mobileQuery.matches;
        title.style.transform = `translate3d(0, ${(scrolled * (mobile ? 0.35 : 0.5)).toFixed(1)}px, 0)`;
        // O título vai se apagando com o scroll e some por completo em ~45% da altura do hero
        const fade = Math.min(1, scrolled / (section.offsetHeight * 0.45));
        title.style.opacity = (1 - fade).toFixed(3);
        // No celular o terreno já começa embaixo do título e sobe mais devagar (não briga com o dedo)
        canvas.style.transform = mobile
          ? `translate3d(0, ${(-scrolled * 0.3).toFixed(1)}px, 0)`
          : `translate3d(0, ${(300 * u - scrolled * 0.4).toFixed(1)}px, 0)`;

        if (r.bottom > 0 && r.top < window.innerHeight) {
          const t = (still ? 0 : (performance.now() - t0) / 1000) + scrolled * 0.006;
          update(t, scrolled);
          const base = mobile ? camMobile : camBase;
          camera.position.x += (base.x + target.x * 3 - camera.position.x) * 0.04;
          camera.position.y += (base.y - target.y * 1.2 - camera.position.y) * 0.04;
          camera.position.z = base.z;
          camera.lookAt(mobile ? lookMobile : look);
          renderer.render(scene, camera);
        }
        raf = requestAnimationFrame(frame);
      };
      frame();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        window.removeEventListener('pointermove', onMove);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [accent]);

  return (
    <section ref={sectionRef} className="hero" aria-label="Intro">
      <h1 ref={titleRef} className="display hero-title">
        <span className="hero-line">{headline[0].split(' ').map((w, j) => <span key={j} className="hero-word">{w} </span>)}</span>
        <span className="hero-line">{headline[1].split(' ').map((w, j) => <span key={j} className="hero-word">{w} </span>)}</span>
      </h1>
      <canvas
        ref={canvasRef}
        className="hero-canvas"
        role="img"
        aria-label="Layered wireframe terrain with environmental monitoring stations"
      />
      <div className="hero-fade" aria-hidden="true" />
      <p className="hero-meta hero-meta-left">
        {roleLines[0]}
        <br />
        {roleLines[1]}
      </p>
      <p className="hero-meta hero-meta-right">
        {locationLines[0]}
        <br />
        {locationLines[1]}
      </p>
    </section>
  );
}
