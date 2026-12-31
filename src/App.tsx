import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Music2, VolumeX, Sparkles, ArrowDown, X } from "lucide-react";
import { memories, promises } from "./data";
import SpinWheel from "./SpinWheel";
import WordScramble from "./WordScramble";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75 } }
};

function Stars() {
  return <div className="stars" aria-hidden="true">{Array.from({ length: 40 }, (_, i) =>
    <i key={i} style={{
      left: `${(i * 37) % 100}%`,
      fontSize: `${10 + (i % 4) * 4}px`,
      animationDuration: `${7 + (i % 6) * 2}s`,
      animationDelay: `${(i % 9) * -1.5}s`,
    }} />
  )}</div>;
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [openPromise, setOpenPromise] = useState<number | null>(null);
  const [showLetter, setShowLetter] = useState(false);

  const toggleMusic = async () => {
    const audio = document.querySelector<HTMLAudioElement>("#our-song");
    if (!audio) return;
    if (musicOn) { audio.pause(); setMusicOn(false); }
    else {
      try { await audio.play(); setMusicOn(true); }
      catch { setMusicOn(false); }
    }
  };

  useEffect(() => {
    const audio = document.querySelector<HTMLAudioElement>("#our-song");
    if (!audio) return;
    audio.play().then(() => setMusicOn(true)).catch(() => {
      const resume = () => { audio.play().then(() => setMusicOn(true)); document.removeEventListener("click", resume); };
      document.addEventListener("click", resume);
    });
  }, []);

  return (
    <main>
      <audio id="our-song" src="/audio/pietix-cinematic-romantic-break-1-527258.mp3" loop preload="none" />
      <Stars />
      <button className="music" onClick={toggleMusic} aria-label={musicOn ? "Pause music" : "Play music"}>
        {musicOn ? <Music2 size={18} /> : <VolumeX size={18} />}
        <span>{musicOn ? "Music on" : "Play our song"}</span>
      </button>

      <section className="hero" id="home">
        <motion.div className="moon" animate={{ y: [0, -9, 0] }} transition={{ duration: 6, repeat: Infinity }} />
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={fadeUp}>
          <p className="eyebrow"><Sparkles size={14} /> A LITTLE UNIVERSE, MADE FOR YOU</p>
          <h1>2027, with<br /><em>my Ritz.</em></h1>
          <p className="lead">Some years are special. Some people make every year special.</p>
          {!entered ? <button className="primary" onClick={() => { setEntered(true); document.querySelector("#universe")?.scrollIntoView({ behavior: "smooth" }); }}>Enter our little universe <Heart size={16} /></button>
            : <a className="text-link" href="#universe">Our story begins here <ArrowDown size={15} /></a>}
        </motion.div>
        <div className="hero-bottom">A NEW CHAPTER · 01 JANUARY 2027</div>
      </section>

      <section className="section universe" id="universe">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <p className="eyebrow">01 / OUR UNIVERSE</p>
          <h2>In a universe this big,<br /><em>I'm glad it's you.</em></h2>
          <p className="section-copy">Out of all the places, people, and possibilities in this world, I get to share this little journey with you. That's a beautiful thing I never want to take for granted.</p>
          <div className="orbit"><span className="orbit-ring ring-one" /><span className="orbit-ring ring-two" /><span className="orbit-heart"><Heart fill="currentColor" /></span><b className="orbit-label">YOU + ME</b></div>
        </motion.div>
      </section>

      <section className="section memories" id="memories">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <p className="eyebrow">02 / LITTLE TIME CAPSULES</p>
          <h2>Moments I'd<br /><em>live twice.</em></h2>
          <p className="section-copy">A few pieces of our story that deserve their own little place in the stars.</p>
        </motion.div>
        <div className="memory-grid">
          {memories.map((memory, i) => <motion.article className={`memory-card card-${i + 1}`} key={memory.image} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * .12 }}>
            <div className="photo-wrap"><img src={memory.image} alt={memory.caption} onError={e => { e.currentTarget.style.display = "none"; }} /><div className="photo-placeholder"><Heart /> Add your memory photo</div></div>
            <p className="memory-date">{memory.date}</p><p className="memory-caption">{memory.caption}</p>
          </motion.article>)}
        </div>
      </section>

      <section className="section promises" id="promises">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <p className="eyebrow">03 / TWELVE LITTLE PROMISES</p>
          <h2>One new year.<br /><em>Twelve promises.</em></h2>
          <p className="section-copy">Tap a star. I left a little promise there for you.</p>
        </motion.div>
        <div className="promise-grid">
          {promises.map((promise, i) => <button className="promise-star" key={i} onClick={() => setOpenPromise(i)}><span>✦</span><small>{new Date(2027, i).toLocaleString("en", { month: "short" })}</small></button>)}
        </div>
      </section>

      <section className="section games" id="games">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <p className="eyebrow">05 / LITTLE GAMES FOR US</p>
          <h2>Play a little,<br /><em>laugh a lot.</em></h2>
          <p className="section-copy">Two little games, just for you. Spin for a date idea or unscramble our words.</p>
        </motion.div>
        <div className="games-grid">
          <motion.div className="game-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="eyebrow" style={{ justifyContent: "center", marginBottom: 24 }}>🎡 SPIN THE WHEEL</p>
            <SpinWheel />
          </motion.div>
          <motion.div className="game-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .1 }}>
            <p className="eyebrow" style={{ justifyContent: "center", marginBottom: 24 }}>🔤 WORD SCRAMBLE</p>
            <WordScramble />
          </motion.div>
        </div>
      </section>

      <section className="final section">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <Sparkles className="final-sparkle" />
          <p className="eyebrow">04 / BEFORE THE YEAR BEGINS</p>
          <h2>Whatever comes,<br /><em>let's meet it together.</em></h2>
          <p className="section-copy">I can't promise every day will be perfect. But I can promise that you won't have to wonder whether you're loved.</p>
          <button className="primary" onClick={() => setShowLetter(true)}>One last little surprise <Heart size={16} /></button>
          <p className="signature">Always yours,<br /><strong>Your person ❤️</strong></p>
        </motion.div>
      </section>

      <footer>MADE WITH LOVE, FOR MY RITZ · 2027</footer>

      <AnimatePresence>
        {openPromise !== null && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpenPromise(null)}>
          <motion.div className="modal" initial={{ scale: .92, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .92 }} onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setOpenPromise(null)} aria-label="Close"><X /></button>
            <span className="modal-star">✦</span><p className="eyebrow">A PROMISE FOR {new Date(2027, openPromise).toLocaleString("en", { month: "long" }).toUpperCase()}</p>
            <h3>{promises[openPromise]}</h3><p className="modal-foot">One little promise, from my heart to yours.</p>
          </motion.div>
        </motion.div>}
        {showLetter && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowLetter(false)}>
          <motion.div className="modal letter" initial={{ scale: .92, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .92 }} onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setShowLetter(false)} aria-label="Close"><X /></button>
            <Heart className="letter-heart" fill="currentColor" />
            <p className="eyebrow">TO MY RITZ</p><h3>My favourite part of every year is you.</h3>
            <p>Thank you for being part of my world. I hope 2027 gives us more reasons to laugh, more memories to keep, more patience on difficult days, and more quiet moments where simply being together is enough.</p>
            <p>Here's to growing, learning, and choosing each other — one ordinary, extraordinary day at a time.</p>
            <p className="letter-sign">Happy New Year, my love. ❤️</p>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </main>
  );
}