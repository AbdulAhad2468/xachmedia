import { useEffect, useRef } from 'react';

export default function LightOrbit({ paused }) {
  const canvas = useRef(null);
  const phase = useRef(0);
  useEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false, frame, last = 0, compact;
    const tau = 2 * Math.PI;
    function draw() {
      const side = node.width;
      const t = phase.current;
      const tilt = .65 + .22 * Math.sin(t);
      const c = Math.cos(tilt), s = Math.sin(tilt);
      const strands = compact ? 14 : 27;
      const steps = compact ? 120 : 200;
      ctx.clearRect(0, 0, side, side);
      ctx.save();
      ctx.translate(side/2, side/2);
      ctx.rotate(t * .34 - .5);
      ctx.globalCompositeOperation = 'lighter';
      const ink = ctx.createLinearGradient(-side*.4,0,side*.4,0);
      ink.addColorStop(0,'#5a55ff');
      ink.addColorStop(.38,'#ba76ff');
      ink.addColorStop(.7,'#ff58df');
      ink.addColorStop(1,'#97eaff');
      ctx.strokeStyle = ink;
      for (let j=0; j<strands; j++) {
        ctx.beginPath();
        const v = tau*j/strands;
        for (let i=0; i<=steps; i++) {
          const u = tau*i/steps;
          const twist = 3*u + t + v;
          const radius = .34 + .05*Math.cos(twist);
          const x = radius*Math.cos(u), y = radius*Math.sin(u);
          const z = .125*Math.sin(3*u+t) + .05*Math.sin(twist);
          const scale = side/(1.08 - .48*(y*s+z*c));
          ctx.lineTo(x*scale, (y*c-z*s)*scale);
        }
        ctx.globalAlpha = j%7 ? .23 : .8;
        ctx.lineWidth = side*(j%7 ? .0009 : .0018);
        ctx.stroke();
      }
      ctx.restore();
    }
    function tick(now) {
      if (now-last >= (compact ? 48 : 32)) {
        phase.current += Math.min(75,now-last)*.00048;
        draw();
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !paused && !document.hidden && !reduce.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const resize = new ResizeObserver(() => {
      compact = node.clientWidth < 550;
      node.width = node.height = Math.min(1200, Math.round(node.clientWidth * Math.min(devicePixelRatio,2)));
      draw();
    });
    resize.observe(node);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(node);
    document.addEventListener('visibilitychange',sync);
    reduce.addEventListener('change',sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener('visibilitychange',sync);
      reduce.removeEventListener('change',sync);
    };
  }, [paused]);
  return <canvas className="light-orbit" ref={canvas} aria-hidden="true" />;
}
