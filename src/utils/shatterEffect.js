import html2canvas from "html2canvas";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function random(min, max) {
  return min + Math.random() * (max - min);
}

function trianglePoints(width, height, cols, rows, pieces) {
  const points = [];

  for (let row = 0; row <= rows; row += 1) {
    points[row] = [];
    for (let col = 0; col <= cols; col += 1) {
      const baseX = (col / cols) * width;
      const baseY = (row / rows) * height;
      const edge = col === 0 || col === cols || row === 0 || row === rows;

      points[row][col] = {
        x: edge ? baseX : baseX + random(-width / cols * 0.28, width / cols * 0.28),
        y: edge ? baseY : baseY + random(-height / rows * 0.28, height / rows * 0.28),
      };
    }
  }

  const triangles = [];
  for (let row = 0; row < rows && triangles.length < pieces; row += 1) {
    for (let col = 0; col < cols && triangles.length < pieces; col += 1) {
      const topLeft = points[row][col];
      const topRight = points[row][col + 1];
      const bottomLeft = points[row + 1][col];
      const bottomRight = points[row + 1][col + 1];

      if (Math.random() > 0.5) {
        triangles.push([topLeft, topRight, bottomLeft]);
        if (triangles.length < pieces) triangles.push([topRight, bottomRight, bottomLeft]);
      } else {
        triangles.push([topLeft, topRight, bottomRight]);
        if (triangles.length < pieces) triangles.push([topLeft, bottomRight, bottomLeft]);
      }
    }
  }

  return triangles;
}

function createCrackOverlay(rect, impactX, impactY) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.position = "fixed";
  svg.style.left = `${rect.left}px`;
  svg.style.top = `${rect.top}px`;
  svg.style.width = `${rect.width}px`;
  svg.style.height = `${rect.height}px`;
  svg.style.pointerEvents = "none";
  svg.style.zIndex = "10001";
  svg.style.filter = "drop-shadow(0 0 2px rgba(255,255,255,.9))";

  const localX = impactX - rect.left;
  const localY = impactY - rect.top;

  for (let i = 0; i < 16; i += 1) {
    const angle = (Math.PI * 2 * i) / 16 + random(-0.12, 0.12);
    const distance = Math.max(rect.width, rect.height) * random(0.55, 0.9);
    const endX = localX + Math.cos(angle) * distance;
    const endY = localY + Math.sin(angle) * distance;

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", localX);
    line.setAttribute("y1", localY);
    line.setAttribute("x2", endX);
    line.setAttribute("y2", endY);
    line.setAttribute("stroke", "rgba(255,255,255,.92)");
    line.setAttribute("stroke-width", random(0.8, 1.8).toFixed(1));
    line.setAttribute("vector-effect", "non-scaling-stroke");
    svg.appendChild(line);

    if (i % 2 === 0) {
      const branchAngle = angle + random(-0.7, 0.7);
      const branchStart = 0.45;
      const branchLength = distance * random(0.18, 0.32);
      const branch = document.createElementNS("http://www.w3.org/2000/svg", "line");
      branch.setAttribute("x1", localX + Math.cos(angle) * distance * branchStart);
      branch.setAttribute("y1", localY + Math.sin(angle) * distance * branchStart);
      branch.setAttribute("x2", localX + Math.cos(angle) * distance * branchStart + Math.cos(branchAngle) * branchLength);
      branch.setAttribute("y2", localY + Math.sin(angle) * distance * branchStart + Math.sin(branchAngle) * branchLength);
      branch.setAttribute("stroke", "rgba(255,255,255,.72)");
      branch.setAttribute("stroke-width", "0.8");
      svg.appendChild(branch);
    }
  }

  document.body.appendChild(svg);
  return svg;
}

export async function shatter(element, options = {}) {
  if (!element) return;

  const {
    x,
    y,
    pieces = 42,
    duration = 1500,
    reassemble = true,
    reassembleDelay = 350,
    onComplete,
  } = options;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const animation = element.animate(
      [{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }],
      { duration: 220, easing: "ease-out" },
    );
    await animation.finished.catch(() => {});
    onComplete?.();
    return;
  }

  const rect = element.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const impactX = clamp(x ?? rect.left + rect.width / 2, rect.left, rect.right);
  const impactY = clamp(y ?? rect.top + rect.height / 2, rect.top, rect.bottom);

  let screenshot;
  try {
    screenshot = await html2canvas(element, {
      backgroundColor: null,
      scale: Math.min(window.devicePixelRatio || 1, 2),
      useCORS: true,
      logging: false,
    });
  } catch (error) {
    console.warn("Glass shatter capture failed:", error);
    onComplete?.();
    return;
  }

  const imageUrl = screenshot.toDataURL("image/png");
  const crack = createCrackOverlay(rect, impactX, impactY);
  const crackAnimation = crack.animate(
    [{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }],
    { duration: 220, easing: "ease-out", fill: "forwards" },
  );

  const overlay = document.createElement("div");
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.position = "fixed";
  overlay.style.left = `${rect.left}px`;
  overlay.style.top = `${rect.top}px`;
  overlay.style.width = `${rect.width}px`;
  overlay.style.height = `${rect.height}px`;
  overlay.style.zIndex = "10000";
  overlay.style.pointerEvents = "none";
  overlay.style.perspective = "1000px";
  overlay.style.transformStyle = "preserve-3d";
  document.body.appendChild(overlay);

  const shardCount = clamp(Math.round(pieces), 30, 60);
  const ratio = rect.width / rect.height;
  const cols = clamp(Math.round(Math.sqrt((shardCount / 2) * ratio)), 4, 10);
  const rows = clamp(Math.ceil(shardCount / (cols * 2)), 4, 8);
  const triangles = trianglePoints(rect.width, rect.height, cols, rows, shardCount);

  element.style.opacity = "0";
  element.style.pointerEvents = "none";

  const animations = [];
  triangles.forEach((triangle, index) => {
    const centroidX = triangle.reduce((sum, point) => sum + point.x, 0) / 3;
    const centroidY = triangle.reduce((sum, point) => sum + point.y, 0) / 3;
    const distance = Math.hypot(centroidX - (impactX - rect.left), centroidY - (impactY - rect.top));
    const maxDistance = Math.hypot(rect.width, rect.height);
    const normalizedDistance = distance / maxDistance;

    const shard = document.createElement("div");
    shard.className = "glass-shard";
    shard.style.position = "absolute";
    shard.style.inset = "0";
    shard.style.backgroundImage = `url(${imageUrl})`;
    shard.style.backgroundSize = `${rect.width}px ${rect.height}px`;
    shard.style.backgroundPosition = "0 0";
    shard.style.backdropFilter = "blur(0.35px)";
    shard.style.border = "0.5px solid rgba(255,255,255,.24)";
    shard.style.boxShadow = "inset 0 0 1px rgba(255,255,255,.7)";
    shard.style.clipPath = `polygon(${triangle.map((point) => `${(point.x / rect.width) * 100}% ${(point.y / rect.height) * 100}%`).join(",")})`;
    shard.style.willChange = "transform, opacity";
    shard.style.transformStyle = "preserve-3d";
    shard.style.transformOrigin = `${(centroidX / rect.width) * 100}% ${(centroidY / rect.height) * 100}%`;
    overlay.appendChild(shard);

    const directionX = (centroidX - (impactX - rect.left)) / (distance || 1);
    const directionY = (centroidY - (impactY - rect.top)) / (distance || 1);
    const delay = 220 + normalizedDistance * 650;

    animations.push(
      shard.animate(
        [
          { transform: "translate3d(0,0,0) rotateX(0deg) rotateY(0deg) rotateZ(0deg)", opacity: 1 },
          {
            transform: `translate3d(${directionX * random(18, 70)}px, ${directionY * random(12, 48) - 12}px, ${random(12, 45)}px) rotateX(${random(-28, 28)}deg) rotateY(${random(-32, 32)}deg) rotateZ(${random(-18, 18)}deg)`,
            opacity: 1,
            offset: 0.28,
          },
          {
            transform: `translate3d(${directionX * random(55, 180)}px, ${random(180, 420)}px, ${random(-20, 90)}px) rotateX(${random(-95, 95)}deg) rotateY(${random(-110, 110)}deg) rotateZ(${random(-160, 160)}deg)`,
            opacity: 0,
            easing: "ease-in",
          },
        ],
        {
          duration,
          delay,
          fill: "forwards",
          easing: "linear",
        },
      ),
    );
  });

  await crackAnimation.finished.catch(() => {});

  await Promise.allSettled(animations.map((animation) => animation.finished));
  crack.remove();
  overlay.remove();

  if (reassemble) {
    await new Promise((resolve) => window.setTimeout(resolve, reassembleDelay));
    element.style.visibility = "visible";
    element.style.pointerEvents = "";
    const reveal = element.animate(
      [{ opacity: 0, filter: "blur(4px)" }, { opacity: 1, filter: "blur(0px)" }],
      { duration: 420, easing: "ease-out", fill: "forwards" },
    );
    await reveal.finished.catch(() => {});
  } else {
    element.style.visibility = "hidden";
  }

  onComplete?.();
}
