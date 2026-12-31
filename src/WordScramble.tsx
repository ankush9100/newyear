import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scrambleWords } from "./data";

const shuffle = (word: string): string => {
  const arr = word.split("");
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join("") === word ? shuffle(word) : arr.join("");
};

export default function WordScramble() {
  const [idx, setIdx] = useState(0);
  const [scrambled, setScrambled] = useState(() => shuffle(scrambleWords[0].word));
  const [guess, setGuess] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = scrambleWords[idx];

  useEffect(() => {
    setScrambled(shuffle(current.word));
    setGuess("");
    setStatus("idle");
  }, [idx]);

  const check = () => {
    if (guess.toUpperCase() === current.word) {
      setStatus("correct");
      setScore(s => s + 1);
      setTimeout(() => {
        if (idx + 1 >= scrambleWords.length) setDone(true);
        else setIdx(i => i + 1);
      }, 900);
    } else {
      setStatus("wrong");
      setTimeout(() => setStatus("idle"), 700);
    }
  };

  const restart = () => { setIdx(0); setScore(0); setDone(false); setStatus("idle"); };

  if (done) return (
    <div className="scramble-done">
      <div className="result-emoji">🎉</div>
      <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, margin: "12px 0" }}>
        {score === scrambleWords.length ? "Perfect score! You know us so well. 💛" : `${score} / ${scrambleWords.length} — not bad, my love!`}
      </h3>
      <button className="primary" onClick={restart}>Play again ✦</button>
    </div>
  );

  return (
    <div className="scramble-wrap">
      <div className="scramble-meta">
        <span className="eyebrow" style={{ justifyContent: "center" }}>WORD {idx + 1} OF {scrambleWords.length}</span>
        <span className="scramble-score">Score: {score}</span>
      </div>
      <p className="scramble-hint">"{current.hint}"</p>
      <div className="scramble-tiles">
        {scrambled.split("").map((ch: string, i: number) => (
          <motion.span key={i} className="tile" layout initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>{ch}</motion.span>
        ))}
      </div>
      <AnimatePresence>
        {status === "correct" && (
          <motion.p key="correct" className="scramble-feedback correct" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>✓ That's it! 💛</motion.p>
        )}
        {status === "wrong" && (
          <motion.p key="wrong" className="scramble-feedback wrong" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }} exit={{ opacity: 0 }}>Try again 🌙</motion.p>
        )}
      </AnimatePresence>
      <div className="scramble-input-row">
        <input
          className="scramble-input"
          value={guess}
          onChange={e => setGuess(e.target.value.toUpperCase())}
          onKeyDown={e => e.key === "Enter" && check()}
          placeholder="Your answer…"
          maxLength={current.word.length + 2}
          autoComplete="off"
        />
        <button className="primary" onClick={check}>Check</button>
      </div>
      <button className="skip-btn" onClick={() => setIdx(i => Math.min(i + 1, scrambleWords.length - 1))}>Skip →</button>
    </div>
  );
}
