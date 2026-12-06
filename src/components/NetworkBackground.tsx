import { useEffect, useRef } from "react";
import "./NetworkBackground.css";

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface NetworkColors {
  muted: string;
  accent: string;
  alert: string;
}

const RADAR_RADIUS = 170;
const LINK_DISTANCE = 130;

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = canvas?.parentElement;
    const hero = wrapper?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero) return;
    if (!context) {
      console.error("Network background could not create a 2D canvas context.");
      return;
    }

    let width = 0;
    let height = 0;
    let nodes: NetworkNode[] = [];
    let frameId: number | null = null;
    let isVisible = false;
    let isTabVisible = !document.hidden;
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointer = { x: 0, y: 0, active: false };
    const colors: NetworkColors = {
      muted: "#94a3b8",
      accent: "#6366f1",
      alert: "#ff6a4d",
    };

    const resolveColor = (name: string, fallback: string) => {
      const probe = document.createElement("span");
      probe.style.color = `var(${name}, ${fallback})`;
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      hero.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color || fallback;
    };

    const readTheme = () => {
      colors.muted = resolveColor("--muted", "#94a3b8");
      colors.accent = resolveColor("--accent", "#6366f1");
      colors.alert = resolveColor("--alert", "#ff6a4d");
    };

    const createNodes = () => {
      const count = Math.min(72, Math.max(26, Math.round((width * height) / 15000)));
      nodes = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.12 + Math.random() * 0.32;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.5 + Math.random() * 1.5,
        };
      });
    };

    const render = (moveNodes: boolean) => {
      context.clearRect(0, 0, width, height);

      if (moveNodes) {
        nodes.forEach((node) => {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < node.radius || node.x > width - node.radius) {
            node.vx *= -1;
            node.x = Math.min(width - node.radius, Math.max(node.radius, node.x));
          }
          if (node.y < node.radius || node.y > height - node.radius) {
            node.vy *= -1;
            node.y = Math.min(height - node.radius, Math.max(node.radius, node.y));
          }
        });
      }

      context.lineWidth = 1;
      context.setLineDash([]);
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const first = nodes[i];
          const second = nodes[j];
          const distance = Math.hypot(first.x - second.x, first.y - second.y);
          if (distance >= LINK_DISTANCE) continue;

          context.globalAlpha = 0.55 * (1 - distance / LINK_DISTANCE);
          context.strokeStyle = colors.muted;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.stroke();
        }
      }

      nodes.forEach((node, index) => {
        const distance = pointer.active
          ? Math.hypot(node.x - pointer.x, node.y - pointer.y)
          : Number.POSITIVE_INFINITY;
        const inRadar = distance < RADAR_RADIUS;

        if (inRadar) {
          context.globalAlpha = 0.6 * (1 - distance / RADAR_RADIUS);
          context.strokeStyle = colors.accent;
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }

        context.globalAlpha = inRadar ? 1 : 0.9;
        context.fillStyle = inRadar ? colors.accent : colors.muted;
        context.beginPath();
        context.arc(node.x, node.y, node.radius + (inRadar ? 0.8 : 0), 0, Math.PI * 2);
        context.fill();

        if ((index + 1) % 7 === 0 && inRadar) {
          context.globalAlpha = Math.max(0.4, 1 - distance / RADAR_RADIUS);
          context.strokeStyle = colors.alert;
          context.lineWidth = 1;https://www.instagram.com/faham_fhm/
          context.beginPath();
          context.arc(node.x, node.y, 8, 0, Math.PI * 2);
          context.stroke();
        }
      });

      if (pointer.active) {
        context.globalAlpha = 0.38;
        context.strokeStyle = colors.accent;
        context.lineWidth = 1;
        context.setLineDash([4, 7]);
        context.beginPath();
        context.arc(pointer.x, pointer.y, RADAR_RADIUS, 0, Math.PI * 2);
        context.stroke();
        context.setLineDash([]);
      }

      context.globalAlpha = 1;
    };

    const stop = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const shouldAnimate = () => isVisible && isTabVisible && !reducedMotion;
    const tick = () => {
      frameId = null;
      if (!shouldAnimate()) return;
      render(true);
      frameId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (reducedMotion) {
        stop();
        if (isVisible && isTabVisible) render(false);
        return;
      }
      if (shouldAnimate() && frameId === null) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const bounds = hero.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      createNodes();
      render(false);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      pointer = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
        active: true,
      };
      if (reducedMotion && isVisible && isTabVisible) render(false);
    };

    const onPointerLeave = () => {
      pointer.active = false;
      if (reducedMotion && isVisible && isTabVisible) render(false);
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) start();
      else stop();
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stop();
        if (isVisible && isTabVisible) render(false);
      } else {
        start();
      }
    };

    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const onColorSchemeChange = () => {
      readTheme();
      render(false);
    };

    readTheme();
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(hero);
    window.addEventListener("resize", resize);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) start();
      else stop();
    });
    intersectionObserver.observe(hero);

    const themeObserver = new MutationObserver(() => {
      readTheme();
      render(false);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
    });
    if (document.body) {
      themeObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["class", "style", "data-theme"],
      });
    }

    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);
    colorSchemeQuery.addEventListener("change", onColorSchemeChange);

    return () => {
      stop();
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
      colorSchemeQuery.removeEventListener("change", onColorSchemeChange);
    };
  }, []);

  return (
    <div className="network-background">
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
