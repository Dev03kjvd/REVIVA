// Jets d'eau animés en fond de l'en-tête
(() => {
  const c = document.getElementById("eau"), x = c.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let w, h, drops = [], visible = true;
  const resize = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
  addEventListener("resize", resize); resize();
  new IntersectionObserver(e => visible = e[0].isIntersecting).observe(c);
  function jet(px, dir) {
    for (let i = 0; i < 4; i++)
      drops.push({ x: px, y: h - 30, vx: dir * (1 + Math.random() * 3),
        vy: -Math.sqrt(h) * (.45 + Math.random() * .13), r: 1.5 + Math.random() * 3.5 });
  }
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    x.clearRect(0, 0, w, h);
    jet(0, 1); jet(w, -1);
    x.strokeStyle = "rgba(170,232,255,.55)"; x.lineCap = "round";
    drops = drops.filter(d => d.y < h && d.x > -10 && d.x < w + 10);
    for (const d of drops) {
      d.x += d.vx; d.y += d.vy; d.vy += .15;
      x.lineWidth = d.r;
      x.beginPath(); x.moveTo(d.x, d.y); x.lineTo(d.x - d.vx * 2, d.y - d.vy * 2); x.stroke();
    }
  }
  frame();
})();
