import { useState, useEffect, useRef } from "react";

const PV = {
  player:{ glow:'rgba(220,38,38,.7)',   icon:'🏃', r:99 },
  sofa:  { glow:'rgba(124,58,237,.6)', icon:'🛋️', r:12 },
  table: { bg:'linear-gradient(145deg,#fde68a,#d97706,#92400e)',  glow:'rgba(180,83,9,.5)',    icon:'🍽️', r:8  },
  chair: { bg:'linear-gradient(135deg,#bbf7d0,#22c55e,#14532d)',  glow:'rgba(34,197,94,.5)',   icon:'🪑', r:8  },
  fridge:{ bg:'linear-gradient(180deg,#e0f2fe,#38bdf8,#0369a1)', glow:'rgba(3,105,161,.5)',   icon:'❄️', r:8  },
  toy:   { bg:'radial-gradient(circle at 35% 35%,#fda4af,#e11d48,#881337)', glow:'rgba(225,29,72,.5)', icon:'🧸', r:99 },
  tv:    { bg:'linear-gradient(160deg,#64748b 0%,#1e293b 50%,#0f172a 100%)', glow:'rgba(15,23,42,.8)', icon:'📺', r:8  },
  bag:   { bg:'linear-gradient(135deg,#fde68a,#b45309,#78350f)',  glow:'rgba(180,83,9,.5)',    icon:'👜', r:8  },
  plant: { bg:'radial-gradient(ellipse at 40% 30%,#bbf7d0,#16a34a,#052e16)', glow:'rgba(22,163,74,.5)', icon:'🌿', r:99 },
  books: { bg:'linear-gradient(90deg,#fbbf24 0%,#dc2626 33%,#7c3aed 66%,#16a34a 100%)', glow:'rgba(124,58,237,.4)', icon:'📚', r:6  },
};

const sofaBg = or => or === 'h'
  ? 'linear-gradient(180deg,#c4b5fd 0%,#8b5cf6 20%,#5b21b6 50%,#8b5cf6 80%,#c4b5fd 100%)'
  : 'linear-gradient(90deg,#c4b5fd 0%,#8b5cf6 20%,#5b21b6 50%,#8b5cf6 80%,#c4b5fd 100%)';
const playerBg = 'linear-gradient(135deg,#f87171,#dc2626,#991b1b)';

const LEVELS = [
  { id:1, G:5, exitRow:2, name:'תנומת שבת 😴', sub:'"צבע אדום! קום עכשיו!"',
    pieces:[
      {id:'p', t:'player',or:'h',row:2,col:0,len:2},
      {id:'a', t:'sofa',  or:'v',row:1,col:2,len:2},
      {id:'b', t:'chair', or:'h',row:0,col:3,len:2},
      {id:'c', t:'toy',   or:'v',row:3,col:4,len:2},
      {id:'d', t:'bag',   or:'h',row:4,col:0,len:2},
    ]},
  { id:2, G:5, exitRow:2, name:'ליל שישי 🕯️', sub:'"מי שם את הקוגל במסדרון?!"',
    pieces:[
      {id:'p', t:'player',or:'h',row:2,col:0,len:2},
      {id:'a2',t:'table', or:'v',row:1,col:2,len:2},
      {id:'b2',t:'fridge',or:'v',row:1,col:3,len:2},
      {id:'c2',t:'tv',    or:'h',row:0,col:0,len:2},
      {id:'d2',t:'chair', or:'h',row:4,col:1,len:2},
      {id:'e2',t:'bag',   or:'v',row:3,col:4,len:2},
    ]},
  { id:3, G:6, exitRow:2, name:'אפוקליפסת צעצועים 🧸', sub:'"לגו. במסדרון. שוב."',
    pieces:[
      {id:'p', t:'player',or:'h',row:2,col:0,len:2},
      {id:'a3',t:'sofa',  or:'v',row:1,col:2,len:2},
      {id:'b3',t:'table', or:'v',row:1,col:3,len:2},
      {id:'c3',t:'fridge',or:'v',row:1,col:4,len:2},
      {id:'d3',t:'toy',   or:'h',row:0,col:0,len:2},
      {id:'e3',t:'chair', or:'h',row:5,col:2,len:3},
      {id:'f3',t:'bag',   or:'v',row:3,col:5,len:2},
    ]},
  { id:4, G:6, exitRow:2, name:'אחרי פסח 🍷', sub:'"מי העביר את כל הרהיטים לכאן?!"',
    pieces:[
      {id:'p', t:'player',or:'h',row:2,col:0,len:2},
      {id:'a4',t:'sofa',  or:'v',row:1,col:5,len:2},
      {id:'b4',t:'table', or:'v',row:2,col:3,len:2},
      {id:'c4',t:'fridge',or:'v',row:1,col:2,len:2},
      {id:'d4',t:'chair', or:'v',row:0,col:3,len:2},
      {id:'e4',t:'toy',   or:'h',row:4,col:1,len:3},
      {id:'f4',t:'tv',    or:'h',row:0,col:4,len:2},
      {id:'g4',t:'bag',   or:'v',row:3,col:5,len:2},
      {id:'h4',t:'plant', or:'v',row:3,col:0,len:2},
    ]},
  { id:5, G:6, exitRow:2, name:'יום מעבר 📦', sub:'"האם באמת היינו צריכים 8 ספות?"',
    pieces:[
      {id:'p', t:'player',or:'h',row:2,col:0,len:2},
      {id:'a5',t:'sofa',  or:'h',row:0,col:2,len:2},
      {id:'b5',t:'table', or:'h',row:1,col:1,len:3},
      {id:'c5',t:'fridge',or:'h',row:3,col:0,len:2},
      {id:'d5',t:'chair', or:'h',row:4,col:4,len:2},
      {id:'e5',t:'toy',   or:'h',row:5,col:1,len:2},
      {id:'f5',t:'tv',    or:'v',row:0,col:0,len:2},
      {id:'g5',t:'bag',   or:'v',row:2,col:2,len:2},
      {id:'h5',t:'plant', or:'v',row:2,col:3,len:2},
      {id:'i5',t:'books', or:'v',row:4,col:3,len:2},
      {id:'j5',t:'sofa',  or:'v',row:1,col:5,len:3},
    ]},
  { id:6, G:6, exitRow:2, name:'דודה רבקה 👨‍👩‍👧', sub:'"היא הביאה את כל הדירה שלה"',
    pieces:[
      {id:'p', t:'player',or:'h',row:2,col:0,len:2},
      {id:'a6',t:'sofa',  or:'h',row:0,col:3,len:3},
      {id:'b6',t:'table', or:'h',row:3,col:0,len:2},
      {id:'c6',t:'fridge',or:'h',row:3,col:3,len:2},
      {id:'d6',t:'chair', or:'h',row:4,col:2,len:2},
      {id:'e6',t:'toy',   or:'h',row:5,col:2,len:2},
      {id:'f6',t:'tv',    or:'v',row:4,col:0,len:2},
      {id:'g6',t:'bag',   or:'v',row:4,col:1,len:2},
      {id:'h6',t:'plant', or:'v',row:0,col:2,len:2},
      {id:'i6',t:'books', or:'v',row:2,col:2,len:2},
      {id:'j6',t:'sofa',  or:'v',row:1,col:3,len:2},
      {id:'k6',t:'fridge',or:'v',row:2,col:5,len:3},
    ]},
];

function buildOcc(pieces, skip) {
  const g = Array.from({length:12}, () => Array(12).fill(false));
  pieces.forEach(p => {
    if (p.id === skip) return;
    for (let i = 0; i < p.len; i++) {
      const r = p.or === 'v' ? p.row+i : p.row;
      const c = p.or === 'h' ? p.col+i : p.col;
      g[r][c] = true;
    }
  });
  return g;
}

function getMoves(p, pieces, G) {
  const g = buildOcc(pieces, p.id), m = [];
  if (p.or === 'h') {
    for (let c = p.col-1; c >= 0; c--) { if (g[p.row][c]) break; m.push(c); }
    for (let c = p.col+p.len; c < G; c++) { if (g[p.row][c]) break; m.push(c-p.len+1); }
  } else {
    for (let r = p.row-1; r >= 0; r--) { if (g[r][p.col]) break; m.push(r); }
    for (let r = p.row+p.len; r < G; r++) { if (g[r][p.col]) break; m.push(r-p.len+1); }
  }
  return m;
}

function checkWin(pieces, G) {
  const p = pieces.find(x => x.id === 'p');
  return p && p.col + p.len >= G;
}

// ── Audio ────────────────────────────────────────────────────────────────────
let _ac;
const getAC = () => {
  try {
    if (!_ac) _ac = new (window.AudioContext || window.webkitAudioContext)();
    if (_ac.state === 'suspended') _ac.resume();
    return _ac;
  } catch(e) {}
};
function tone(freq, dur, type='sine', vol=0.15, delay=0) {
  try {
    const a = getAC(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.connect(g); g.connect(a.destination);
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, a.currentTime+delay);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime+delay+dur);
    o.start(a.currentTime+delay); o.stop(a.currentTime+delay+dur+0.05);
  } catch(e) {}
}
function siren() {
  try {
    const a = getAC(); if (!a) return;
    [0, 0.7, 1.4].forEach(t => {
      const o = a.createOscillator(), g = a.createGain();
      o.connect(g); g.connect(a.destination); o.type = 'sawtooth';
      o.frequency.setValueAtTime(300, a.currentTime+t);
      o.frequency.exponentialRampToValueAtTime(900, a.currentTime+t+0.55);
      g.gain.setValueAtTime(0.18, a.currentTime+t);
      g.gain.exponentialRampToValueAtTime(0.001, a.currentTime+t+0.65);
      o.start(a.currentTime+t); o.stop(a.currentTime+t+0.8);
    });
  } catch(e) {}
}
function boom() {
  try {
    const a = getAC(); if (!a) return;
    const buf = a.createBuffer(1, a.sampleRate*1.2, a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random()*2-1) * Math.exp(-5*i/d.length);
    const s = a.createBufferSource(), g = a.createGain();
    s.buffer = buf; s.connect(g); g.connect(a.destination); g.gain.value = 2.2;
    s.start(); s.stop(a.currentTime+1.2);
  } catch(e) {}
}
function jingle() { [523,659,784,1047].forEach((f,i) => tone(f, 0.3, 'sine', 0.18, i*0.13)); }
function startMusic() {
  try {
    const a = getAC(); if (!a) return () => {};
    let live = true;
    const master = a.createGain(); master.connect(a.destination); master.gain.value = 0.07;
    const bass = a.createOscillator(), bg = a.createGain();
    bass.connect(bg); bg.connect(master); bass.type = 'sawtooth'; bass.frequency.value = 55; bg.gain.value = 0.4; bass.start();
    const lfo = a.createOscillator(), lg = a.createGain();
    lfo.connect(lg); lg.connect(bg.gain); lfo.frequency.value = 2.2; lg.gain.value = 0.2; lfo.start();
    const beat = 60/120, mel = [220,233,220,196,174,196,220,246], kicks = [1,0,0,1,0,0,1,0,1,0,0,1,0,1,0,0];
    let nb = a.currentTime+0.1, bc = 0;
    function sched() {
      if (!live) return;
      while (nb < a.currentTime+0.4) {
        const b = bc%16;
        if (kicks[b]) {
          const o = a.createOscillator(), g = a.createGain();
          o.connect(g); g.connect(master); o.type = 'sine';
          o.frequency.setValueAtTime(140, nb); o.frequency.exponentialRampToValueAtTime(40, nb+0.1);
          g.gain.setValueAtTime(0.9, nb); g.gain.exponentialRampToValueAtTime(0.001, nb+0.18);
          o.start(nb); o.stop(nb+0.22);
        }
        if (b%2 === 0) {
          const o = a.createOscillator(), g = a.createGain();
          o.connect(g); g.connect(master); o.type = 'triangle';
          o.frequency.value = mel[Math.floor(b/2)%mel.length];
          g.gain.setValueAtTime(0.1, nb); g.gain.exponentialRampToValueAtTime(0.001, nb+beat*0.8);
          o.start(nb); o.stop(nb+beat);
        }
        nb += beat/4; bc++;
      }
      setTimeout(sched, 20);
    }
    sched();
    return () => {
      live = false;
      master.gain.setValueAtTime(master.gain.value, a.currentTime);
      master.gain.linearRampToValueAtTime(0, a.currentTime+0.8);
      setTimeout(() => { try { bass.stop(); lfo.stop(); } catch(e) {} }, 1000);
    };
  } catch(e) { return () => {}; }
}

// ── Responsive board size ────────────────────────────────────────────────────
function useBoardPx() {
  const [bp, setBp] = useState(() => Math.min(420, window.innerWidth - 80));
  useEffect(() => {
    const fn = () => setBp(Math.min(420, window.innerWidth - 80));
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);
  return bp;
}

// ── Level Progress Dots ──────────────────────────────────────────────────────
function LevelDots({ li, total }) {
  return (
    <div style={{display:'flex', gap:6, justifyContent:'center', alignItems:'center', margin:'6px 0'}}>
      {Array.from({length: total}).map((_, i) => (
        <div key={i} style={{
          width: i === li ? 14 : 9,
          height: i === li ? 14 : 9,
          borderRadius:'50%',
          background: i < li ? '#22c55e' : i === li ? '#facc15' : '#334155',
          border: i === li ? '2px solid #fbbf24' : '2px solid transparent',
          boxShadow: i === li ? '0 0 8px rgba(250,204,21,.7)' : 'none',
          transition:'all .3s',
        }} />
      ))}
    </div>
  );
}

// ── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('menu');
  const [li, setLi] = useState(0);
  const [pieces, setPieces] = useState([]);
  const [sel, setSel] = useState(null);
  const [secs, setSecs] = useState(90);
  const [moves, setMoves] = useState(0);
  const [blowing, setBlowing] = useState(false);
  const timerRef = useRef(null);
  const stopMusic = useRef(() => {});
  const BP = useBoardPx();

  const lvl = LEVELS[Math.min(li, LEVELS.length-1)];
  const C = Math.floor(BP / lvl.G);
  const sp = pieces.find(p => p.id === sel);
  const vp = sp ? getMoves(sp, pieces, lvl.G) : [];

  function startLevel(idx, keepTime = false) {
    stopMusic.current();
    const lv = LEVELS[idx];
    setLi(idx); setPieces(lv.pieces.map(p => ({...p})));
    setSel(null); if (!keepTime) setSecs(90); setMoves(0); setBlowing(false);
    setScreen('playing');
    setTimeout(() => { siren(); stopMusic.current = startMusic(); }, 500);
  }

  useEffect(() => () => stopMusic.current(), []);

  useEffect(() => {
    if (screen !== 'playing') { clearInterval(timerRef.current); return; }
    timerRef.current = setInterval(() => {
      setSecs(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setBlowing(true);
          setTimeout(() => { boom(); stopMusic.current(); setScreen('lost'); setBlowing(false); }, 1200);
          return 0;
        }
        if (t <= 10) tone(1200, 0.05, 'square', 0.08);
        return t-1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [screen]);

  function onPiece(id) {
    if (screen !== 'playing') return;
    tone(660, 0.06, 'square', 0.1);
    setSel(p => p === id ? null : id);
  }

  function onMove(pos) {
    if (!sel || screen !== 'playing') return;
    tone(440, 0.1, 'sine', 0.15);
    const next = pieces.map(p => p.id !== sel ? p : p.or === 'h' ? {...p, col:pos} : {...p, row:pos});
    setPieces(next); setMoves(m => m+1); setSel(null);
    if (checkWin(next, lvl.G)) {
      clearInterval(timerRef.current);
      stopMusic.current();
      setTimeout(() => { jingle(); setScreen('won'); }, 300);
    }
  }

  const alert10 = screen === 'playing' && secs <= 10;

  return (
    <div dir="rtl">
      <style>{`
        @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
        @keyframes pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.1);opacity:.7}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
        @keyframes bigboom{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(14)}}
        @keyframes slidein{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}}
        @keyframes redbg{0%,100%{background:#0f0f23}50%{background:#3f0000}}
        @keyframes boardpulse{0%,100%{box-shadow:0 0 0 3px #ef4444,0 8px 32px rgba(239,68,68,.4)}50%{box-shadow:0 0 0 7px #fca5a5,0 12px 40px rgba(239,68,68,.8)}}
        @keyframes redtile{0%,100%{background:rgba(239,68,68,0)}50%{background:rgba(239,68,68,.07)}}
        .btn{cursor:pointer;border:none;font-weight:700;border-radius:10px;padding:10px 20px;font-size:14px;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.35);font-family:inherit;}
        .btn:hover{filter:brightness(1.18);}
        .piece{transition:left .13s ease,top .13s ease,transform .1s,box-shadow .1s;}
      `}</style>
      <div style={{
        minHeight:'100vh', padding:'12px 8px',
        background: blowing ? undefined : '#0f0f23',
        animation: blowing ? 'redbg .14s infinite' : 'none',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        fontFamily:'"Segoe UI",system-ui,sans-serif', color:'#fff', userSelect:'none',
      }}>
        {screen === 'menu' && <MenuScreen onStart={() => startLevel(0)} />}
        {(screen === 'playing' || blowing) && (
          <PlayScreen lvl={lvl} li={li} total={LEVELS.length}
            pieces={pieces} sel={sel} sp={sp} vp={vp} C={C}
            secs={secs} moves={moves} blowing={blowing} alert10={alert10}
            onPiece={onPiece} onMove={onMove} onReset={() => startLevel(li)} />
        )}
        {screen === 'won' && (
          <WinScreen lvl={lvl} moves={moves} secs={secs} li={li} total={LEVELS.length}
            isLast={li >= LEVELS.length-1}
            onNext={() => li < LEVELS.length-1 ? startLevel(li+1, true) : setScreen('menu')}
            onRetry={() => startLevel(li)} />
        )}
        {screen === 'lost' && <LostScreen onRetry={() => startLevel(li)} />}
      </div>
    </div>
  );
}

// ── Screens ──────────────────────────────────────────────────────────────────
function MenuScreen({ onStart }) {
  return (
    <div style={{textAlign:'center', animation:'slidein .5s ease', maxWidth:420, padding:'0 16px'}}>
      <div style={{fontSize:72, animation:'bounce 1.1s infinite'}}>🚀</div>
      <h1 style={{fontSize:40, margin:'6px 0 4px', color:'#fbbf24', letterSpacing:1}}>המירוץ לממד</h1>
      <div style={{color:'#f87171', letterSpacing:4, marginBottom:28, fontSize:13}}>🔴 צבע אדום 🔴</div>
      <button className="btn" onClick={onStart} style={{background:'#dc2626', fontSize:18, padding:'14px 36px'}}>
        <span style={{direction:'ltr'}}>!בואו נרוץ 🚨</span>
      </button>
    </div>
  );
}

function PlayScreen({ lvl, li, total, pieces, sel, sp, vp, C, secs, moves, blowing, alert10, onPiece, onMove, onReset }) {
  const urg = secs <= 10, warn = secs <= 30;
  const tc = urg ? '#ef4444' : warn ? '#f97316' : '#22c55e';
  const mm = String(Math.floor(secs/60)).padStart(2,'0');
  const ss = String(secs%60).padStart(2,'0');
  return (
    <div style={{textAlign:'center', animation:'fadeUp .3s ease'}}>
      <div style={{marginBottom:6}}>
        <div style={{fontSize:11, color:'#475569', letterSpacing:1, marginBottom:1}}>{lvl.name}</div>
        <div style={{fontSize:10, color:'#6b7280', fontStyle:'italic', marginBottom:4}}>{lvl.sub}</div>
        <LevelDots li={li} total={total} />
        <div style={{fontSize:10, color:'#475569', marginBottom:4}}>
          שלב {li+1} מתוך {total}
        </div>
        <div style={{
          fontSize:52, fontWeight:900, lineHeight:1, color:tc,
          animation: urg ? 'pulse .4s infinite' : 'none',
          textShadow: urg ? '0 0 24px rgba(239,68,68,.9)' : 'none',
          direction:'ltr',
        }}>{mm}:{ss}</div>
        <div style={{fontSize:11, color:'#64748b', marginTop:2}}>
          {urg ? '⚠️ נגמר הזמן! ⚠️' : warn ? '!🏃 מהר' : '!🔴 צבע אדום — לרוץ לממד'}
          {'  '}מהלכים: {moves}
        </div>
      </div>
      <div style={{animation: blowing ? 'shake .07s infinite' : 'none', display:'inline-block', position:'relative'}}>
        <Board pieces={pieces} sel={sel} sp={sp} vp={vp} C={C} G={lvl.G}
          exitRow={lvl.exitRow} alert10={alert10} onPiece={onPiece} onMove={onMove} />
      </div>
      {blowing && (
        <div style={{position:'fixed', inset:0, display:'flex', alignItems:'center', justifyContent:'center',
          background:'rgba(0,0,0,.5)', zIndex:999, fontSize:130,
          animation:'bigboom 1s ease-out forwards', pointerEvents:'none',
        }}>💥</div>
      )}
      <div style={{marginTop:10}}>
        <button className="btn" onClick={onReset} style={{background:'#1e293b', fontSize:12}}>🔄 התחל מחדש</button>
      </div>
    </div>
  );
}

function WinScreen({ lvl, moves, secs, li, total, isLast, onNext, onRetry }) {
  const stars = secs > 60 ? '⭐⭐⭐' : secs > 30 ? '⭐⭐' : '⭐';
  const msg = secs > 60 ? '"יוסיין בולט היה גאה בך 🇮🇱"' : secs > 30 ? '"הספה נלחמה בגבורה"' : '"שנייה לפני. הטיל היה מהיר יותר"';
  return (
    <div style={{textAlign:'center', animation:'slidein .4s ease', maxWidth:380}}>
      <div style={{fontSize:80}}>🎉</div>
      <h2 style={{color:'#22c55e', fontSize:26, margin:'4px 0'}}>!הגעת לממד</h2>
      <div style={{fontSize:26, color:'#fbbf24', marginBottom:6}}>{stars}</div>
      <LevelDots li={li} total={total} />
      <p style={{color:'#94a3b8', fontSize:13}}>{secs} שניות נותרו · {moves} מהלכים</p>
      <p style={{color:'#475569', fontStyle:'italic', fontSize:12, marginBottom:16}}>{msg}</p>
      <div style={{display:'flex', gap:10, justifyContent:'center', flexWrap:'wrap'}}>
        <button className="btn" onClick={onRetry} style={{background:'#334155'}}>🔄 נסה שוב</button>
        {isLast
          ? <button className="btn" onClick={onNext} style={{background:'#7c3aed'}}>🏠 תפריט ראשי</button>
          : <button className="btn" onClick={onNext} style={{background:'#16a34a'}}>➡️ שלב הבא</button>
        }
      </div>
    </div>
  );
}

function LostScreen({ onRetry }) {
  return (
    <div style={{textAlign:'center', animation:'slidein .4s ease'}}>
      <div style={{fontSize:90}}>💥</div>
      <h2 style={{color:'#ef4444', fontSize:26, margin:'4px 0'}}>!פגיעה ישירה</h2>
      <p style={{color:'#94a3b8', fontSize:14, marginBottom:4}}>הטיל מצא אותך לפני שמצאת את הממד</p>
      <p style={{color:'#475569', fontStyle:'italic', fontSize:12, marginBottom:22}}>"בפעם הבאה, אולי תזיז את הספה לפני האזעקה"</p>
      <button className="btn" onClick={onRetry} style={{background:'#dc2626', fontSize:15}}>🔄 נסה שוב</button>
    </div>
  );
}

// ── Board ─────────────────────────────────────────────────────────────────────
function Board({ pieces, sel, sp, vp, C, G, exitRow, alert10, onPiece, onMove }) {
  const W = G * C;
  const moveCells = {};
  if (sp) {
    vp.forEach(pos => {
      for (let i = 0; i < sp.len; i++) {
        const r = sp.or === 'v' ? pos+i : sp.row;
        const c = sp.or === 'h' ? pos+i : sp.col;
        moveCells[`${r},${c}`] = pos;
      }
    });
  }
  const gridBg = [
    'repeating-linear-gradient(90deg,rgba(255,255,255,.018) 0px,rgba(255,255,255,.018) 1px,transparent 1px,transparent ' + C + 'px)',
    'repeating-linear-gradient(0deg,rgba(255,255,255,.018) 0px,rgba(255,255,255,.018) 1px,transparent 1px,transparent ' + C + 'px)',
    'linear-gradient(135deg,#1e2a3a 0%,#162032 50%,#1a2535 100%)',
  ].join(',');

  return (
    <div style={{position:'relative', display:'inline-block', direction:'ltr'}}>
      <div style={{
        width:W, height:W, position:'relative',
        background: gridBg,
        border: alert10 ? '3px solid #ef4444' : '3px solid #2d3f55',
        borderRadius:10, overflow:'hidden',
        boxShadow: alert10
          ? '0 0 0 4px rgba(239,68,68,.4), 0 8px 32px rgba(0,0,0,.6)'
          : '0 8px 32px rgba(0,0,0,.6)',
        animation: alert10 ? 'boardpulse .5s infinite' : 'none',
      }}>
        <div style={{position:'absolute', left:0, top:exitRow*C, width:'100%', height:C,
          background:'rgba(34,197,94,.06)', pointerEvents:'none'}} />
        {alert10 && (
          <div style={{position:'absolute', inset:0, animation:'redtile .5s infinite', pointerEvents:'none', zIndex:0}} />
        )}
        {Object.entries(moveCells).map(([key, pos]) => {
          const [r, c] = key.split(',').map(Number);
          return (
            <div key={key} onClick={() => onMove(pos)} style={{
              position:'absolute', left:c*C, top:r*C, width:C, height:C,
              background:'rgba(34,197,94,.22)', border:'2px solid rgba(34,197,94,.55)',
              boxSizing:'border-box', cursor:'pointer', borderRadius:4, zIndex:5,
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:11, color:'rgba(34,197,94,.8)',
            }}>●</div>
          );
        })}
        {pieces.map(p => {
          const pv = PV[p.t] || PV.bag;
          const isSel = sel === p.id;
          const pw = p.or === 'h' ? p.len*C-6 : C-6;
          const ph = p.or === 'v' ? p.len*C-6 : C-6;
          const bg = p.t === 'player' ? playerBg : p.t === 'sofa' ? sofaBg(p.or) : pv.bg;
          return (
            <div key={p.id} className="piece" onClick={() => onPiece(p.id)} style={{
              position:'absolute', left:p.col*C+3, top:p.row*C+3,
              width:pw, height:ph, background:bg, borderRadius:pv.r || 8,
              border: isSel ? '2px solid #facc15' : '2px solid rgba(255,255,255,.15)',
              boxShadow: isSel ? '0 0 0 3px #facc15, 0 6px 20px '+pv.glow : '0 3px 10px '+pv.glow+', inset 0 1px 0 rgba(255,255,255,.2)',
              transform: isSel ? 'scale(1.05)' : 'scale(1)',
              cursor:'pointer', zIndex: isSel ? 10 : 2,
              display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden',
            }}>
              <div style={{position:'absolute',top:0,left:0,right:0,height:'40%',
                background:'linear-gradient(180deg,rgba(255,255,255,.2),transparent)',
                pointerEvents:'none', borderRadius:'inherit'}} />
              <PieceDecor type={p.t} or={p.or} len={p.len} w={pw} h={ph} C={C} />
              <span style={{fontSize:Math.max(13, Math.min(C*0.36, 26)), position:'relative', zIndex:1,
                filter:'drop-shadow(0 1px 3px rgba(0,0,0,.6))'}}>{pv.icon}</span>
            </div>
          );
        })}
      </div>
      <div style={{
        position:'absolute', right: C > 55 ? -44 : -32, top: exitRow*C + C/2 - 22,
        fontSize: C > 55 ? 34 : 22, filter:'drop-shadow(0 0 8px rgba(250,204,21,.8))',
      }}>🚪</div>
    </div>
  );
}

function PieceDecor({ type, or, len, w, h, C }) {
  if (type === 'sofa') return <>
    {Array.from({length:len-1}).map((_, i) => (
      <div key={i} style={{
        position:'absolute', background:'rgba(0,0,0,.35)', borderRadius:2,
        ...(or === 'h'
          ? {left:(i+1)*C-6, top:'15%', width:4, height:'70%', transform:'translateX(-50%)'}
          : {top:(i+1)*C-6, left:'15%', height:4, width:'70%', transform:'translateY(-50%)'}),
      }} />
    ))}
  </>;
  if (type === 'table') {
    const sz = Math.min(w,h)*0.5;
    return <div style={{position:'absolute', width:sz, height:sz, borderRadius:'50%',
      border:'3px solid rgba(255,255,255,.3)', background:'rgba(0,0,0,.15)'}} />;
  }
  if (type === 'tv') return <div style={{position:'absolute', width:'68%', height:'52%',
    background:'rgba(0,0,0,.65)', borderRadius:4, border:'2px solid rgba(100,116,139,.4)',
    boxShadow:'inset 0 0 8px rgba(56,189,248,.15)'}} />;
  if (type === 'fridge') return <div style={{
    position:'absolute', background:'rgba(255,255,255,.45)', borderRadius:99,
    ...(or === 'h' ? {right:'12%', top:'25%', width:4, height:'50%'} : {right:'18%', top:'12%', width:'18%', height:4}),
  }} />;
  if (type === 'books') {
    const n = Math.min(8, Math.floor((or === 'h' ? w : h) / 9));
    return (
      <div style={{position:'absolute', inset:0, display:'flex',
        flexDirection: or === 'h' ? 'row' : 'column', gap:2, padding:'22% 10%', overflow:'hidden'}}>
        {Array.from({length:n}).map((_, i) => (
          <div key={i} style={{flex:1, background:['#ef4444','#fbbf24','#22c55e','#3b82f6','#a855f7'][i%5], borderRadius:1, opacity:.9}} />
        ))}
      </div>
    );
  }
  return null;
}
