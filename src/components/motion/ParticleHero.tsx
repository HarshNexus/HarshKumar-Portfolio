import { useEffect, useRef } from "react";
import { isMobile } from "../../lib/motion";

const VERT = /* glsl */ `
uniform float uScatter;
uniform float uSize;
uniform float uSpread;
attribute vec3 aColor;
attribute float aSeed;
varying vec3 vColor;
varying float vA;
varying float vS;
void main() {
  float s = pow(uScatter, 4.0);
  vec3 dir = vec3(cos(aSeed * 40.0), sin(aSeed * 37.0), sin(aSeed * 23.0));
  vec3 p = position;
  p.xy += dir.xy * s * uSpread * (0.35 + aSeed);
  p.y += s * uSpread * 0.45;
  vColor = aColor;
  vA = 1.0 - s;
  vS = s;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uSize * (1.0 - 0.55 * s);
}`;

const FRAG = /* glsl */ `
uniform float uDim;
varying vec3 vColor;
varying float vA;
varying float vS;
void main() {
  vec2 q = abs(gl_PointCoord - vec2(0.5));
  // square tiles at rest (so the dots read as the photo), round dots once they scatter
  float d = vS > 0.001 ? length(q) : max(q.x, q.y);
  if (d > 0.5) discard;
  gl_FragColor = vec4(vColor * uDim, vA);
}`;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}

interface Props {
  src: string;
  alt: string;
}

/**
 * At rest this is just the profile photo (same as the motion-off version).
 * As soon as you scroll, the photo breaks into its own coloured dots (Three.js points)
 * that scatter and fade away.
 */
const ParticleHero: React.FC<Props> = ({ src, alt }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const imgEl = useRef<HTMLImageElement>(null);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      try {
        const THREE = await import("three");
        const img = await loadImage(src);
        const el = wrap.current;
        const canvasHost = host.current;
        const still = imgEl.current;
        if (disposed || !el || !canvasHost || !still) return;

        const mobile = isMobile();
        const pr = 1;
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
        renderer.setPixelRatio(pr);
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block;";
        renderer.domElement.setAttribute("aria-hidden", "true");
        canvasHost.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
        const mat = new THREE.ShaderMaterial({
          vertexShader: VERT,
          fragmentShader: FRAG,
          transparent: true,
          depthWrite: false,
          uniforms: {
            uScatter: { value: 0 },
            uSize: { value: 3 },
            uSpread: { value: 600 },
            uDim: { value: 0.7 }, // matches the opacity-70 of the still photo
          },
        });
        let points: InstanceType<typeof THREE.Points> | null = null;

        // one dot per ~step px of the container; colours come from the photo (object-fit: cover, centred)
        const build = () => {
          const W = el.clientWidth;
          const H = el.clientHeight;
          if (!W || !H) return;
          const step = Math.max(mobile ? 5 : 3, Math.sqrt((W * H) / (mobile ? 5000 : 8000)));
          const cols = Math.ceil(W / step);
          const rows = Math.ceil(H / step);
          const c = document.createElement("canvas");
          c.width = cols;
          c.height = rows;
          const ctx = c.getContext("2d", { willReadFrequently: true })!;
          const k = Math.max(cols / img.width, rows / img.height);
          const dw = img.width * k;
          const dh = img.height * k;
          ctx.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);
          const data = ctx.getImageData(0, 0, cols, rows).data;

          const pos = new Float32Array(cols * rows * 3);
          const col = new Float32Array(cols * rows * 3);
          const seed = new Float32Array(cols * rows);
          let n = 0;
          for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++, n++) {
              pos[n * 3] = ((x + 0.5) / cols - 0.5) * W;
              pos[n * 3 + 1] = (0.5 - (y + 0.5) / rows) * H;
              const i = n * 4;
              col[n * 3] = data[i] / 255;
              col[n * 3 + 1] = data[i + 1] / 255;
              col[n * 3 + 2] = data[i + 2] / 255;
              seed[n] = Math.random();
            }
          }
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
          geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
          geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
          if (points) {
            scene.remove(points);
            points.geometry.dispose();
          }
          points = new THREE.Points(geo, mat);
          scene.add(points);

          renderer.setSize(W, H, false);
          camera.left = -W / 2;
          camera.right = W / 2;
          camera.top = H / 2;
          camera.bottom = -H / 2;
          camera.updateProjectionMatrix();
          mat.uniforms.uSize.value = (W / cols) * pr * 1.05; // slight overlap so tiles leave no gaps
          mat.uniforms.uSpread.value = H * 0.9;
          end = window.scrollY + el.getBoundingClientRect().bottom;
          dirty = true;
        };

        let end = 1;
        let dirty = true;
        let timer = 0;
        build();
        const ro = new ResizeObserver(() => {
          window.clearTimeout(timer);
          timer = window.setTimeout(build, 150);
        });
        ro.observe(el);

        let visible = true;
        const io = new IntersectionObserver(([en]) => {
          visible = en.isIntersecting;
          if (visible && !raf) loop();
        });
        io.observe(el);

        let raf = 0;
        const loop = () => {
          raf = 0;
          if (disposed || !visible || document.hidden) return;
          // 0 at the top -> 1 exactly when the photo's bottom edge leaves the screen
          const target = Math.min(1, Math.max(0, window.scrollY / end));
          const u = mat.uniforms.uScatter;
          // Lenis already smooths the scroll, so no extra easing here
          const moving = Math.abs(target - u.value) > 0.0004;
          u.value = target;
          if (moving || dirty) {
            renderer.render(scene, camera);
            // keep the sharp photo until ~20% of the scroll, then crossfade to dots (barely scattered by then)
            const a = Math.min(1, Math.max(0, (u.value - 0.2) / 0.25));
            canvasHost.style.opacity = String(a);
            still.style.opacity = a > 0 ? String(0.7 * (1 - a)) : "";
            dirty = false;
          }
          raf = requestAnimationFrame(loop);
        };
        const onVis = () => {
          if (!document.hidden && visible && !raf) loop();
        };
        document.addEventListener("visibilitychange", onVis);
        loop();

        cleanup = () => {
          window.clearTimeout(timer);
          if (raf) cancelAnimationFrame(raf);
          io.disconnect();
          ro.disconnect();
          document.removeEventListener("visibilitychange", onVis);
          points?.geometry.dispose();
          mat.dispose();
          renderer.dispose();
          renderer.domElement.remove();
          canvasHost.style.opacity = "0";
          still.style.opacity = "";
        };
      } catch {
        /* WebGL unavailable: the still photo simply stays */
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [src]);

  return (
    <div ref={wrap} className="relative w-full h-full">
      <img
        ref={imgEl}
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover opacity-70"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
      <div ref={host} className="absolute inset-0 pointer-events-none" style={{ opacity: 0 }} />
    </div>
  );
};

export default ParticleHero;
