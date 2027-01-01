/* The refill moment: currency lands on the account */
(function(){
  const count = document.getElementById("diamondCount");
  const fill = document.getElementById("refillFill");
  const chip = document.getElementById("deliveredChip");
  if(!count || !fill || !chip) return;

  const TOTAL = 1060, CYCLE = 5200, FILL = 2100;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function settle(){
    count.textContent = TOTAL.toLocaleString();
    fill.style.width = "100%";
    chip.classList.add("show");
  }
  if(reduced){ settle(); return; }

  let start = null, visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(count);

  function frame(now){
    if(visible && !document.hidden){
      if(start === null) start = now;
      const t = (now - start) % CYCLE;
      if(t < FILL){
        const p = t / FILL;
        const eased = 1 - Math.pow(1 - p, 3);
        count.textContent = Math.round(TOTAL * eased).toLocaleString();
        fill.style.width = (eased * 100).toFixed(1) + "%";
        chip.classList.remove("show");
      } else {
        settle();
      }
    } else {
      start = null;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
