"use client";

import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  swayPhase: number;
};

type Tree = {
  x: number;
  baseY: number;
  height: number;
  width: number;
  levels: number;
  snow: Float32Array;
};

const createFlake = (width: number, height: number): Flake => ({
  x: Math.random() * width,
  y: Math.random() * height,
  radius: 1.5 + Math.random() * 2.5,
  vx: -0.3 + Math.random() * 0.6,
  vy: 0.6 + Math.random() * 1.4,
  swayPhase: Math.random() * Math.PI * 2,
});

const MAX_GROUND_DEPTH = 60;

const resolveTriangleHit = (
  flake: Flake,
  tree: Tree,
  level: number,
  canvasWidth: number,
) => {
  const levelHeight = tree.height / tree.levels;
  const topY = tree.baseY - levelHeight * (level + 1);
  const bottomY = tree.baseY - levelHeight * level;
  if (flake.y < topY || flake.y > bottomY) {
    return false;
  }

  const progress = (flake.y - topY) / (bottomY - topY);
  const halfWidth =
    (tree.width / 2) * (1 - level / tree.levels) * (0.75 + 0.25 * progress);
  const centerX = tree.x * canvasWidth;
  const leftX = centerX - halfWidth;
  const rightX = centerX + halfWidth;
  if (flake.x < leftX || flake.x > rightX) {
    return false;
  }

  const densityBoost = 0.8 + Math.random() * 0.4;
  tree.snow[level] = Math.min(
    tree.snow[level] + flake.radius * densityBoost,
    levelHeight * 0.45,
  );

  const resetX = Math.random() * canvasWidth;
  flake.x = resetX;
  flake.y = -Math.random() * 50;
  flake.vx = -0.3 + Math.random() * 0.6;
  flake.vy = 0.6 + Math.random() * 1.4;
  flake.swayPhase = Math.random() * Math.PI * 2;
  return true;
};

export const SnowfallCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      return;
    }

    let width = 0;
    let height = 0;
    let groundSegments = 0;
    let groundBase = 0;
    let flakes: Flake[] = [];
    let groundAccumulation = new Float32Array(1);

    const trees: Tree[] = [
      { x: 0.2, baseY: 0, height: 0, width: 0, levels: 5, snow: new Float32Array(5) },
      { x: 0.5, baseY: 0, height: 0, width: 0, levels: 6, snow: new Float32Array(6) },
      { x: 0.8, baseY: 0, height: 0, width: 0, levels: 5, snow: new Float32Array(5) },
    ];

    const setupScene = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.scale(dpr, dpr);

      groundSegments = Math.max(64, Math.floor(width / 6));
      groundBase = height * 0.82;
      groundAccumulation = new Float32Array(groundSegments);
      flakes = Array.from({ length: Math.floor(width / 2) + 200 }, () =>
        createFlake(width, height),
      );

      trees.forEach((tree) => {
        tree.baseY = groundBase - 40 + Math.random() * 20;
        tree.height = height * (0.25 + Math.random() * 0.04);
        tree.width = width * 0.14;
        tree.snow = new Float32Array(tree.levels);
      });
    };

    setupScene();

    let lastTime = performance.now();

    const drawBackground = () => {
      const gradient = context.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "rgba(2, 6, 23, 0)");
      gradient.addColorStop(0.7, "rgba(15, 23, 42, 0.35)");
      gradient.addColorStop(1, "rgba(15, 23, 42, 0.85)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
    };

    const updateGround = (flake: Flake) => {
      const segmentWidth = width / groundSegments;
      const idx = Math.floor(flake.x / segmentWidth);
      if (idx < 0 || idx >= groundSegments) {
        return false;
      }
      const densityBoost = 1 + Math.random() * 0.4;
      groundAccumulation[idx] = Math.min(
        groundAccumulation[idx] + flake.radius * densityBoost,
        MAX_GROUND_DEPTH,
      );
      return true;
    };

    const drawGround = () => {
      const segmentWidth = width / groundSegments;
      context.beginPath();
      context.moveTo(0, height);
      context.lineTo(0, groundBase);

      let prevHeight = groundBase;
      for (let i = 0; i < groundSegments; i++) {
        const x = i * segmentWidth;
        const acc = groundAccumulation[i];
        const targetY = groundBase - acc;
        const smoothY = prevHeight * 0.6 + targetY * 0.4;
        prevHeight = smoothY;
        context.quadraticCurveTo(x, smoothY, x + segmentWidth, smoothY);
      }

      context.lineTo(width, height);
      context.closePath();

      const snowGradient = context.createLinearGradient(
        0,
        groundBase - MAX_GROUND_DEPTH,
        0,
        groundBase + 80,
      );
      snowGradient.addColorStop(0, "rgba(248, 250, 252, 0.92)");
      snowGradient.addColorStop(1, "rgba(226, 232, 240, 0.2)");

      context.fillStyle = snowGradient;
      context.fill();
    };

    const drawTree = (tree: Tree) => {
      const centerX = tree.x * width;
      context.save();
      context.translate(centerX, tree.baseY);
      context.fillStyle = "rgba(15, 35, 30, 0.95)";

      for (let i = 0; i < tree.levels; i++) {
        const segmentHeight = tree.height / tree.levels;
        const topY = -segmentHeight * (i + 1);
        const bottomY = -segmentHeight * i;
        const baseWidth = tree.width * (1 - i / tree.levels);

        context.beginPath();
        context.moveTo(0, topY - 20);
        context.lineTo(-baseWidth / 2, bottomY);
        context.lineTo(baseWidth / 2, bottomY);
        context.closePath();
        context.fill();

        if (tree.snow[i] > 0.3) {
          const snowDepth = Math.min(tree.snow[i], segmentHeight * 0.5);
          context.beginPath();
          context.moveTo(0, topY - 16);
          context.bezierCurveTo(
            -baseWidth * 0.25,
            topY - 4,
            -baseWidth * 0.4,
            bottomY - snowDepth,
            -baseWidth * 0.32,
            bottomY - snowDepth * 0.6,
          );
          context.bezierCurveTo(
            0,
            bottomY - snowDepth * 0.2,
            baseWidth * 0.32,
            bottomY - snowDepth * 0.6,
            baseWidth * 0.32,
            bottomY - snowDepth,
          );
          context.bezierCurveTo(
            baseWidth * 0.4,
            bottomY - snowDepth * 1.1,
            baseWidth * 0.25,
            topY - 4,
            0,
            topY - 16,
          );
          const snowGradient = context.createLinearGradient(
            -baseWidth / 2,
            topY - 20,
            baseWidth / 2,
            bottomY,
          );
          snowGradient.addColorStop(0, "rgba(236, 245, 255, 0.95)");
          snowGradient.addColorStop(1, "rgba(226, 232, 240, 0.7)");
          context.fillStyle = snowGradient;
          context.fill();
        }
      }

      context.fillStyle = "rgba(56, 38, 23, 0.9)";
      context.fillRect(-12, 0, 24, 36);

      context.restore();
    };

    const updateScene = (timestamp: number) => {
      const delta = Math.min(0.05, (timestamp - lastTime) / 1000);
      lastTime = timestamp;

      context.clearRect(0, 0, width, height);

      drawBackground();

      flakes.forEach((flake) => {
        flake.swayPhase += delta;
        const sway = Math.sin(flake.swayPhase) * 0.4;
        flake.x += (flake.vx + sway) * 60 * delta;
        flake.y += flake.vy * 60 * delta;

        if (flake.x < -20) flake.x = width + 20;
        if (flake.x > width + 20) flake.x = -20;

        let deposited = false;
        if (
          flake.y >=
          groundBase -
            groundAccumulation[
              Math.min(
                groundSegments - 1,
                Math.max(0, Math.floor((flake.x / width) * groundSegments)),
              )
            ] -
            4
        ) {
          deposited = updateGround(flake);
        } else {
          for (const tree of trees) {
            for (let level = 0; level < tree.levels; level++) {
              if (resolveTriangleHit(flake, tree, level, width)) {
                deposited = true;
                break;
              }
            }
            if (deposited) break;
          }
        }

        if (deposited) {
          return;
        }

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }

        context.beginPath();
        context.fillStyle = "rgba(248, 250, 252, 0.92)";
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
      });

      trees.forEach(drawTree);

      drawGround();

      animationRef.current = requestAnimationFrame(updateScene);
    };

    animationRef.current = requestAnimationFrame(updateScene);

    const handleResize = () => {
      context.setTransform(1, 0, 0, 1, 0, 0);
      setupScene();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};

export default SnowfallCanvas;
