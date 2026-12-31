import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { dateIdeas } from "./data";

const COLORS = ["#1e1530","#1a1828","#1c1035","#181520","#1e1828","#160f2a","#1a1530","#181020"];

export default function SpinWheel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<typeof dateIdeas[0] | null>(null);
  const angleRef = useRef(0);

  const draw = (angle: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const cx = canvas.width / 2, cy = canvas.height / 2, r = cx - 4;
    const slice = (2 * Math.PI) / dateIdeas.length;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    dateIdeas.forEach((item, i) => {
      const start = angle + i * slice, end = start + slice;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.fill();
      ctx.strokeStyle = "#e8a0ad22";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + slice / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#e8a0ad";
      ctx.font = "bold 13px DM Sans, sans-serif";
      ctx.fillText(item.emoji, r - 10, 5);
      ctx.fillStyle = "#f0e8ec";
      ctx.font = "11px DM Sans, sans-serif";
      ctx.fillText(item.label, r - 30, 5);
      ctx.restore();
    });

    // center circle
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, 2 * Math.PI);
    ctx.fillStyle = "#e8a0ad";
    ctx.fill();
  };

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    const extraSpins = 6 + Math.random() * 4;
    const targetAngle = angleRef.current + extraSpins * 2 * Math.PI + Math.random() * 2 * Math.PI;
    const duration = 3500;
    const start = performance.now();
    const from = angleRef.current;

    const animate = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 4);
      const current = from + (targetAngle - from) * ease;
      draw(current);
      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        angleRef.current = current % (2 * Math.PI);
        const slice = (2 * Math.PI) / dateIdeas.length;
        // pointer is at top (3π/2), find which segment is there
        const normalized = ((3 * Math.PI / 2 - angleRef.current) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const idx = Math.floor(normalized / slice) % dateIdeas.length;
        setResult(dateIdeas[idx]);
        setSpinning(false);
      }
    };
    requestAnimationFrame(animate);
  };

  // initial draw
  const initRef = useRef(false);
  if (!initRef.current) {
    initRef.current = true;
    setTimeout(() => draw(0), 0);
  }

  return (
    <div className="wheel-wrap">
      <div className="wheel-container">
        <div className="wheel-pointer">▼</div>
        <canvas ref={canvasRef} width={300} height={300} className="wheel-canvas" />
      </div>
      <button className="primary" onClick={spin} disabled={spinning}>
        {spinning ? "Spinning…" : "Spin the Wheel ✦"}
      </button>
      <AnimatePresence>
        {result && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setResult(null)}>
            <motion.div className="modal" initial={{ scale: .92, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .92 }} onClick={e => e.stopPropagation()}>
              <button className="close" onClick={() => setResult(null)} aria-label="Close"><X /></button>
              <div className="result-emoji">{result.emoji}</div>
              <p className="eyebrow">YOUR DATE IDEA</p>
              <h3>{result.label}</h3>
              <p className="modal-foot">{result.detail}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
