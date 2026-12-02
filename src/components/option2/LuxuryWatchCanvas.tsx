import { useEffect, useRef } from 'react';

export default function LuxuryWatchCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerRef.current.targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointerRef.current.targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    const drawSubdial = (
      sx: number,
      sy: number,
      sr: number,
      handAngle: number,
      ticks: number,
      accentGold: string,
      labels?: string[]
    ) => {
      ctx.save();
      ctx.translate(sx, sy);

      const wellGrad = ctx.createRadialGradient(-sr * 0.25, -sr * 0.25, sr * 0.1, 0, 0, sr);
      wellGrad.addColorStop(0, '#161616');
      wellGrad.addColorStop(0.75, '#090909');
      wellGrad.addColorStop(1, '#000000');
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.fillStyle = wellGrad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(218, 192, 140, 0.42)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      for (let i = 0; i < ticks; i++) {
        const a = (i / ticks) * Math.PI * 2 - Math.PI / 2;
        const major = i % (ticks / 4) === 0;
        const inner = sr * (major ? 0.72 : 0.82);
        const outer = sr * 0.92;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
        ctx.strokeStyle = major ? 'rgba(240, 224, 190, 0.85)' : 'rgba(200, 208, 204, 0.35)';
        ctx.lineWidth = major ? 1.2 : 0.7;
        ctx.stroke();
      }

      if (labels) {
        ctx.fillStyle = 'rgba(225, 215, 195, 0.7)';
        ctx.font = `600 ${Math.max(7, sr * 0.22)}px Montserrat, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const coords = [
          [0, -sr * 0.52],
          [sr * 0.52, 0],
          [0, sr * 0.52],
          [-sr * 0.52, 0],
        ];
        labels.forEach((lbl, idx) => {
          if (coords[idx]) ctx.fillText(lbl, coords[idx][0], coords[idx][1]);
        });
      }

      ctx.save();
      ctx.rotate(handAngle);
      ctx.beginPath();
      ctx.moveTo(-sr * 0.18, 0);
      ctx.lineTo(sr * 0.74, 0);
      ctx.strokeStyle = accentGold;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(0, 0, Math.max(2.2, sr * 0.1), 0, Math.PI * 2);
      ctx.fillStyle = '#E5D3AC';
      ctx.fill();

      ctx.restore();
    };

    const drawFrame = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w <= 0 || h <= 0) {
        animationFrameId = requestAnimationFrame(drawFrame);
        return;
      }

      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.06;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.06;
      const px = pointerRef.current.x - 0.5;
      const py = pointerRef.current.y - 0.5;

      ctx.clearRect(0, 0, w, h);
      const bgGrad = ctx.createRadialGradient(
        w * 0.62,
        h * 0.48,
        w * 0.04,
        w * 0.55,
        h * 0.5,
        Math.max(w, h) * 0.85
      );
      bgGrad.addColorStop(0, '#141414');
      bgGrad.addColorStop(0.35, '#0A0A0A');
      bgGrad.addColorStop(0.7, '#040404');
      bgGrad.addColorStop(1, '#000000');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const cx = w >= 768 ? w * 0.61 + px * 10 : w * 0.68 + px * 6;
      const cy = h * 0.49 + py * 8;
      const watchScale =
        w >= 1024
          ? Math.min(h * 0.365, 205)
          : w >= 640
            ? Math.min(h * 0.34, 175)
            : Math.min(w * 0.34, 140);

      const haloGrad = ctx.createRadialGradient(cx, cy, watchScale * 0.4, cx, cy, watchScale * 2.15);
      haloGrad.addColorStop(0, 'rgba(205, 172, 114, 0.18)');
      haloGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.04)');
      haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = haloGrad;
      ctx.fillRect(0, 0, w, h);

      const drawBracelet = (dir: -1 | 1) => {
        const linkWidth = watchScale * 0.92;
        const linkHeight = watchScale * 0.21;
        for (let i = 0; i < 7; i++) {
          const yCenter = cy + dir * (watchScale * 1.18 + i * (linkHeight + 2.5));
          const taper = Math.max(0.74, 1 - i * 0.036);
          const lw = linkWidth * taper;
          const left = cx - lw / 2;
          const top = yCenter - linkHeight / 2;

          ctx.fillStyle = '#050608';
          ctx.fillRect(left - 1, top - 2, lw + 2, linkHeight + 4);

          const outerSteel = ctx.createLinearGradient(left, top, left + lw, top);
          outerSteel.addColorStop(0, '#2A2D32');
          outerSteel.addColorStop(0.14, '#7E848E');
          outerSteel.addColorStop(0.28, '#B8BEC7');
          outerSteel.addColorStop(0.72, '#B8BEC7');
          outerSteel.addColorStop(0.86, '#747A84');
          outerSteel.addColorStop(1, '#26292E');
          ctx.fillStyle = outerSteel;
          ctx.beginPath();
          ctx.roundRect(left, top, lw, linkHeight, 3);
          ctx.fill();

          const centerSpan = lw * 0.38;
          const centerLeft = cx - centerSpan / 2;
          const mirrorSteel = ctx.createLinearGradient(centerLeft, top, centerLeft + centerSpan, top);
          mirrorSteel.addColorStop(0, '#6A6E75');
          mirrorSteel.addColorStop(0.2, '#E9EDF2');
          mirrorSteel.addColorStop(0.5, '#FFFFFF');
          mirrorSteel.addColorStop(0.8, '#D2D7DF');
          mirrorSteel.addColorStop(1, '#585D64');
          ctx.fillStyle = mirrorSteel;
          ctx.fillRect(centerLeft, top + 0.5, centerSpan, linkHeight - 1);

          ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
          ctx.fillRect(left + 2, top + 1, lw - 4, 1.2);
        }
      };

      drawBracelet(-1);
      drawBracelet(1);

      ctx.save();
      ctx.translate(cx, cy);

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
      ctx.shadowBlur = 42;
      ctx.shadowOffsetX = -10;
      ctx.shadowOffsetY = 18;
      ctx.beginPath();
      ctx.arc(0, 0, watchScale * 1.14, 0, Math.PI * 2);
      ctx.fillStyle = '#0B0D10';
      ctx.fill();
      ctx.restore();

      const drawLug = (sx: number, sy: number) => {
        ctx.save();
        ctx.scale(sx, sy);
        const lugGrad = ctx.createLinearGradient(0, watchScale * 0.7, watchScale * 0.75, watchScale * 1.38);
        lugGrad.addColorStop(0, '#9DA4AE');
        lugGrad.addColorStop(0.45, '#E4E8EE');
        lugGrad.addColorStop(0.85, '#6C727B');
        lugGrad.addColorStop(1, '#31353B');
        ctx.beginPath();
        ctx.moveTo(watchScale * 0.44, watchScale * 0.85);
        ctx.quadraticCurveTo(watchScale * 0.76, watchScale * 1.05, watchScale * 0.56, watchScale * 1.38);
        ctx.lineTo(watchScale * 0.36, watchScale * 1.38);
        ctx.lineTo(watchScale * 0.32, watchScale * 1.02);
        ctx.closePath();
        ctx.fillStyle = lugGrad;
        ctx.fill();
        ctx.restore();
      };
      drawLug(1, 1);
      drawLug(-1, 1);
      drawLug(1, -1);
      drawLug(-1, -1);

      [-0.44, 0.44].forEach((ang) => {
        ctx.save();
        ctx.rotate(ang);
        const pGrad = ctx.createLinearGradient(watchScale * 1.06, -9, watchScale * 1.24, 9);
        pGrad.addColorStop(0, '#6B5939');
        pGrad.addColorStop(0.35, '#E7CE9D');
        pGrad.addColorStop(0.7, '#B6955A');
        pGrad.addColorStop(1, '#58482B');
        ctx.fillStyle = pGrad;
        ctx.fillRect(watchScale * 1.05, -5.5, watchScale * 0.14, 11);
        ctx.beginPath();
        ctx.roundRect(watchScale * 1.15, -8.5, watchScale * 0.085, 17, 2.5);
        ctx.fill();
        ctx.restore();
      });

      const crownGrad = ctx.createLinearGradient(watchScale * 1.06, -15, watchScale * 1.26, 15);
      crownGrad.addColorStop(0, '#4E3F24');
      crownGrad.addColorStop(0.28, '#EAD3A6');
      crownGrad.addColorStop(0.55, '#FFF2D6');
      crownGrad.addColorStop(0.8, '#B89658');
      crownGrad.addColorStop(1, '#3D311B');
      ctx.fillStyle = crownGrad;
      ctx.beginPath();
      ctx.roundRect(watchScale * 1.08, -14, watchScale * 0.15, 28, 4);
      ctx.fill();

      const caseGrad = ctx.createLinearGradient(-watchScale * 1.15, -watchScale * 1.15, watchScale * 1.15, watchScale * 1.15);
      caseGrad.addColorStop(0, '#F0F3F6');
      caseGrad.addColorStop(0.25, '#8A919B');
      caseGrad.addColorStop(0.5, '#E3E7ED');
      caseGrad.addColorStop(0.75, '#4A4F57');
      caseGrad.addColorStop(1, '#AEB4BE');
      ctx.beginPath();
      ctx.arc(0, 0, watchScale * 1.13, 0, Math.PI * 2);
      ctx.fillStyle = caseGrad;
      ctx.fill();

      const bezelGrad = ctx.createLinearGradient(-watchScale * 1.06, -watchScale * 1.06, watchScale * 1.06, watchScale * 1.06);
      bezelGrad.addColorStop(0, '#D4B47B');
      bezelGrad.addColorStop(0.22, '#FAF0D9');
      bezelGrad.addColorStop(0.45, '#B79355');
      bezelGrad.addColorStop(0.7, '#F3E1BC');
      bezelGrad.addColorStop(1, '#795E31');
      ctx.beginPath();
      ctx.arc(0, 0, watchScale * 1.07, 0, Math.PI * 2);
      ctx.fillStyle = bezelGrad;
      ctx.fill();

      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const nextA = ((i + 0.5) / 72) * Math.PI * 2;
        const highlight = Math.pow(Math.max(0, Math.cos(a - Math.PI * 0.75 + px * 0.8)), 2);
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * watchScale * 0.94, Math.sin(a) * watchScale * 0.94);
        ctx.lineTo(Math.cos(a) * watchScale * 1.07, Math.sin(a) * watchScale * 1.07);
        ctx.lineTo(Math.cos(nextA) * watchScale * 1.07, Math.sin(nextA) * watchScale * 1.07);
        ctx.lineTo(Math.cos(nextA) * watchScale * 0.94, Math.sin(nextA) * watchScale * 0.94);
        ctx.closePath();
        ctx.fillStyle = i % 2 === 0
          ? `rgba(255, 248, 228, ${0.12 + highlight * 0.45})`
          : `rgba(38, 28, 12, ${0.28 + (1 - highlight) * 0.25})`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(0, 0, watchScale * 0.955, 0, Math.PI * 2);
      ctx.fillStyle = '#080808';
      ctx.fill();
      ctx.strokeStyle = 'rgba(232, 208, 160, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const dialR = watchScale * 0.91;
      const dialGrad = ctx.createRadialGradient(
        watchScale * px * 0.35,
        watchScale * py * 0.35,
        dialR * 0.05,
        0,
        0,
        dialR
      );
      dialGrad.addColorStop(0, '#1F1F1F');
      dialGrad.addColorStop(0.55, '#111111');
      dialGrad.addColorStop(0.88, '#070707');
      dialGrad.addColorStop(1, '#000000');
      ctx.beginPath();
      ctx.arc(0, 0, dialR, 0, Math.PI * 2);
      ctx.fillStyle = dialGrad;
      ctx.fill();

      for (let t = 0; t < 300; t++) {
        const ta = (t / 300) * Math.PI * 2 - Math.PI / 2;
        const isHour = t % 25 === 0;
        const isMin = t % 5 === 0;
        const inner = dialR * (isHour ? 0.87 : isMin ? 0.895 : 0.935);
        const outer = dialR * 0.97;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ta) * inner, Math.sin(ta) * inner);
        ctx.lineTo(Math.cos(ta) * outer, Math.sin(ta) * outer);
        ctx.strokeStyle = isMin ? 'rgba(240, 224, 188, 0.86)' : 'rgba(220, 216, 200, 0.28)';
        ctx.lineWidth = isHour ? 1.5 : isMin ? 1.0 : 0.55;
        ctx.stroke();
      }

      for (let hIdx = 0; hIdx < 12; hIdx++) {
        if (hIdx === 6) continue;
        const ha = (hIdx / 12) * Math.PI * 2 - Math.PI / 2;
        ctx.save();
        ctx.rotate(ha);
        const isCardinal = hIdx === 0 || hIdx === 3 || hIdx === 9;
        const idxLen = dialR * (isCardinal ? 0.16 : 0.13);
        const idxWidth = dialR * (isCardinal ? 0.055 : 0.042);
        const startR = dialR * 0.72;
        const idxGrad = ctx.createLinearGradient(startR, -idxWidth / 2, startR + idxLen, idxWidth / 2);
        idxGrad.addColorStop(0, '#F5E4BE');
        idxGrad.addColorStop(0.5, '#C8A76B');
        idxGrad.addColorStop(1, '#9E7D44');
        ctx.fillStyle = idxGrad;
        ctx.beginPath();
        ctx.roundRect(startR, -idxWidth / 2, idxLen, idxWidth, 1.5);
        ctx.fill();
        ctx.fillStyle = '#F7F9F4';
        ctx.fillRect(startR + 2, -idxWidth * 0.24, idxLen - 4, idxWidth * 0.48);
        ctx.restore();
      }

      ctx.fillStyle = '#E5D1A4';
      ctx.font = `600 ${Math.max(8, dialR * 0.072)}px Montserrat, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('A LA MODE', 0, -dialR * 0.42);

      ctx.fillStyle = 'rgba(225, 215, 194, 0.75)';
      ctx.font = `500 ${Math.max(6, dialR * 0.044)}px Montserrat, sans-serif`;
      ctx.fillText('GENÈVE · CHRONOMÈTRE', 0, -dialR * 0.32);

      const subR = dialR * 0.215;
      drawSubdial(-dialR * 0.43, dialR * 0.02, subR, elapsed * 0.42 - Math.PI / 2, 24, '#E8D3A2', ['60', '15', '30', '45']);
      drawSubdial(dialR * 0.43, dialR * 0.02, subR, elapsed * 0.09 - Math.PI / 2, 12, '#FFFFFF', ['12', '3', '6', '9']);

      const tourbY = dialR * 0.49;
      const tourbR = dialR * 0.235;
      ctx.save();
      ctx.translate(0, tourbY);
      const cavGrad = ctx.createRadialGradient(0, 0, tourbR * 0.1, 0, 0, tourbR);
      cavGrad.addColorStop(0, '#070A09');
      cavGrad.addColorStop(0.85, '#0F1512');
      cavGrad.addColorStop(1, '#1A2420');
      ctx.beginPath();
      ctx.arc(0, 0, tourbR, 0, Math.PI * 2);
      ctx.fillStyle = cavGrad;
      ctx.fill();
      ctx.strokeStyle = '#D6B77D';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.save();
      ctx.rotate(-elapsed * 0.75);
      ctx.strokeStyle = 'rgba(208, 174, 110, 0.42)';
      ctx.lineWidth = 1.1;
      for (let g = 0; g < 18; g++) {
        const ga = (g / 18) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ga) * tourbR * 0.45, Math.sin(ga) * tourbR * 0.45);
        ctx.lineTo(Math.cos(ga) * tourbR * 0.85, Math.sin(ga) * tourbR * 0.85);
        ctx.stroke();
      }
      ctx.restore();

      const balanceOsc = Math.sin(elapsed * Math.PI * 6.5) * 1.05;
      ctx.save();
      ctx.rotate(balanceOsc);
      ctx.beginPath();
      ctx.arc(0, 0, tourbR * 0.62, 0, Math.PI * 2);
      ctx.strokeStyle = '#E8C882';
      ctx.lineWidth = 2.3;
      ctx.stroke();
      for (let sp = 0; sp < 3; sp++) {
        const sa = (sp / 3) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(sa) * tourbR * 0.62, Math.sin(sa) * tourbR * 0.62);
        ctx.strokeStyle = '#C8A564';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.rotate(elapsed * 0.55);
      ctx.strokeStyle = '#E6E9EE';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-tourbR * 0.92, 0);
      ctx.lineTo(tourbR * 0.92, 0);
      ctx.stroke();
      [-tourbR * 0.82, tourbR * 0.82].forEach((bx) => {
        ctx.beginPath();
        ctx.arc(bx, 0, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#3B7DD8';
        ctx.fill();
      });
      ctx.restore();

      ctx.beginPath();
      ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#C6284F';
      ctx.fill();
      ctx.restore();

      const nowDate = new Date();
      const secs = nowDate.getSeconds() + nowDate.getMilliseconds() / 1000;
      const mins = nowDate.getMinutes() + secs / 60;
      const hrs = (nowDate.getHours() % 12) + mins / 60;
      const mechanicalSecs = Math.floor(secs * 8) / 8;
      const secAngle = (mechanicalSecs / 60) * Math.PI * 2 - Math.PI / 2;
      const minAngle = (mins / 60) * Math.PI * 2 - Math.PI / 2;
      const hourAngle = (hrs / 12) * Math.PI * 2 - Math.PI / 2;

      const drawDauphineHand = (angle: number, length: number, tail: number, baseHalfWidth: number) => {
        ctx.save();
        ctx.rotate(angle);
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 4;
        ctx.beginPath();
        ctx.moveTo(-tail, 0);
        ctx.lineTo(0, -baseHalfWidth);
        ctx.lineTo(length, 0);
        ctx.closePath();
        ctx.fillStyle = '#F7F3EA';
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-tail, 0);
        ctx.lineTo(length, 0);
        ctx.lineTo(0, baseHalfWidth);
        ctx.closePath();
        ctx.fillStyle = '#B89B62';
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = '#FAFCF8';
        ctx.fillRect(length * 0.22, -1.2, length * 0.5, 2.4);
        ctx.restore();
      };

      drawDauphineHand(hourAngle, dialR * 0.56, dialR * 0.14, dialR * 0.052);
      drawDauphineHand(minAngle, dialR * 0.81, dialR * 0.16, dialR * 0.042);

      ctx.save();
      ctx.rotate(secAngle);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 3;
      ctx.beginPath();
      ctx.moveTo(-dialR * 0.24, 0);
      ctx.lineTo(dialR * 0.88, 0);
      ctx.strokeStyle = '#E8C988';
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-dialR * 0.18, 0, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = '#111111';
      ctx.fill();
      ctx.strokeStyle = '#E8C988';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = '#EFE3C8';
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, dialR * 1.01, 0, Math.PI * 2);
      ctx.clip();
      const sheenOffset = ((elapsed * 0.18) % 2.4) - 1.2;
      const sheenGrad = ctx.createLinearGradient(
        -dialR + sheenOffset * dialR * 1.4,
        -dialR,
        dialR * 0.25 + sheenOffset * dialR * 1.4,
        dialR
      );
      sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      sheenGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.16)');
      sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(-dialR, -dialR, dialR * 2, dialR * 2);
      ctx.restore();

      ctx.restore();
      animationFrameId = requestAnimationFrame(drawFrame);
    };

    animationFrameId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Animated luxury mechanical timepiece"
      className="block h-full w-full"
    />
  );
}
