import React, { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import {
  ArrowDownToLine, Plus, RotateCcw, Sparkles, Image as ImageIcon,
  Type, Smile, Palette, X, Move, Heart
} from "lucide-react";

const STORAGE_KEY = "codyza-internet-mood-board-v1";
const swatches = ["#F5A6A0", "#F6D77A", "#A8C9B8", "#A9B8E8", "#D5B6E8", "#F3C6A5", "#B8D8D9", "#E7AFC4"];
const starter = [
  { id: "a", type: "word", text: "soft reset", color: "#F5A6A0", x: 5, y: 8, rotate: -4 },
  { id: "b", type: "emoji", text: "☁️", color: "#DCE7F1", x: 66, y: 5, rotate: 5 },
  { id: "c", type: "word", text: "taking it slow", color: "#F6D77A", x: 37, y: 34, rotate: 3 },
  { id: "d", type: "emoji", text: "🌷", color: "#F5D9D8", x: 8, y: 61, rotate: 4 },
  { id: "e", type: "word", text: "one thing at a time", color: "#B8D8D9", x: 59, y: 68, rotate: -3 },
];

function makeCard(type, text, color = swatches[Math.floor(Math.random() * swatches.length)]) {
  return { id: crypto.randomUUID(), type, text, color, x: 20 + Math.random() * 55, y: 12 + Math.random() * 62, rotate: Math.round(Math.random() * 10 - 5) };
}

export default function App() {
  const [cards, setCards] = useState(() => {
    try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : starter; }
    catch { return starter; }
  });
  const [mood, setMood] = useState("A little bit of everything");
  const [word, setWord] = useState("");
  const [emoji, setEmoji] = useState("✨");
  const [color, setColor] = useState(swatches[0]);
  const [notice, setNotice] = useState("");
  const boardRef = useRef(null);
  const drag = useRef(null);

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(cards)); }, [cards]);

  const add = (type, text) => {
    if (!text.trim()) return;
    setCards(prev => [...prev, makeCard(type, text.trim(), color)]);
    if (type === "word") setWord("");
  };

  const onPointerDown = (e, card) => {
    if (e.target.closest("button")) return;
    const rect = boardRef.current.getBoundingClientRect();
    drag.current = { id: card.id, startX: e.clientX, startY: e.clientY, x: card.x, y: card.y, rect };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const d = drag.current;
    const dx = (e.clientX - d.startX) / d.rect.width * 100;
    const dy = (e.clientY - d.startY) / d.rect.height * 100;
    setCards(prev => prev.map(c => c.id === d.id ? {
      ...c, x: Math.max(0, Math.min(83, d.x + dx)), y: Math.max(0, Math.min(82, d.y + dy))
    } : c));
  };
  const onPointerUp = () => { drag.current = null; };

  const exportBoard = async () => {
    if (!boardRef.current) return;
    try {
      const dataUrl = await toPng(boardRef.current, { cacheBust: true, pixelRatio: 2, backgroundColor: "#fffaf4" });
      const link = document.createElement("a");
      link.download = "my-internet-mood-board.png";
      link.href = dataUrl;
      link.click();
      setNotice("Your mood board is ready ✨");
    } catch { setNotice("Export didn't work this time. Try again."); }
    setTimeout(() => setNotice(""), 2800);
  };

  const reset = () => {
    setCards(starter);
    setMood("A little bit of everything");
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Moodboard home"><span className="brand-mark"><Sparkles size={17}/></span> moodspace<span className="brand-dot">.</span></a>
        <div className="top-actions"><span className="saved"><span/> Auto-saved</span><button className="export-btn" onClick={exportBoard}><ArrowDownToLine size={16}/> Export board</button></div>
      </header>

      <section className="intro">
        <div className="eyebrow"><span/> YOUR LITTLE CORNER OF THE INTERNET</div>
        <h1>Today feels like <em>you.</em></h1>
        <p className="subhead">A mood, a moment, a whole little universe. Put it all on the board.</p>
        <div className="mood-line"><span className="mood-label">RIGHT NOW, I'M FEELING</span><input value={mood} onChange={e => setMood(e.target.value)} aria-label="Current mood" maxLength={54}/><Heart size={16}/></div>
      </section>

      <section className="workspace">
        <aside className="toolbox">
          <div className="tool-heading"><span>MAKE IT YOURS</span><Sparkles size={15}/></div>
          <div className="tool-group">
            <div className="tool-label"><Type size={14}/> ADD A LITTLE NOTE</div>
            <form className="add-form" onSubmit={e => { e.preventDefault(); add("word", word); }}>
              <input value={word} onChange={e => setWord(e.target.value)} placeholder="A word or a thought..." maxLength={48}/>
              <button aria-label="Add note" type="submit"><Plus size={17}/></button>
            </form>
          </div>
          <div className="tool-group">
            <div className="tool-label"><Smile size={14}/> DROP AN EMOJI</div>
            <div className="emoji-row">{["✨","🥹","🫧","🌷","☁️","🪩","💌","🍓","🌙","🧸"].map(item => <button key={item} onClick={() => add("emoji", item)}>{item}</button>)}</div>
          </div>
          <div className="tool-group">
            <div className="tool-label"><Palette size={14}/> PICK A COLOR</div>
            <div className="swatches">{swatches.map(s => <button key={s} className={color === s ? "swatch selected" : "swatch"} style={{background:s}} onClick={() => setColor(s)} aria-label={`Choose ${s}`}/>)}</div>
          </div>
          <div className="tool-group upload-group">
            <div className="tool-label"><ImageIcon size={14}/> ADD AN IMAGE</div>
            <label className="upload-btn"> <Plus size={15}/> Choose an image
              <input type="file" accept="image/*" onChange={e => {
                const file = e.target.files?.[0]; if (!file) return;
                const reader = new FileReader();
                reader.onload = () => setCards(prev => [...prev, makeCard("image", reader.result, color)]);
                reader.readAsDataURL(file); e.target.value = "";
              }}/>
            </label>
            <p className="hint">Your images stay in this browser.</p>
          </div>
          <div className="tip"><Move size={15}/><span><b>Make it move</b><br/>Drag your cards around to find your vibe.</span></div>
          <button className="reset-btn" onClick={reset}><RotateCcw size={14}/> Reset the board</button>
        </aside>

        <section className="board-wrap">
          <div className="board-meta"><span><span className="live-dot"/> YOUR MOOD BOARD</span><span>{cards.length} little things</span></div>
          <div className="board" ref={boardRef} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
            <div className="board-grain"/>
            <div className="board-stamp">a snapshot<br/>of today <span>✳</span></div>
            <div className="board-date">{new Date().toLocaleDateString(undefined, { month: "long", day: "numeric" }).toUpperCase()}</div>
            {cards.map(card => (
              <article key={card.id} className={`mood-card ${card.type}`} style={{left:`${card.x}%`, top:`${card.y}%`, background:card.type === "image" ? "transparent" : card.color, transform:`rotate(${card.rotate}deg)`}}
                onPointerDown={e => onPointerDown(e, card)}>
                {card.type === "image" ? <img src={card.text} alt="Mood board addition"/> : <span>{card.text}</span>}
                <button className="remove-card" aria-label="Remove card" onClick={() => setCards(prev => prev.filter(c => c.id !== card.id))}><X size={12}/></button>
              </article>
            ))}
            {cards.length === 0 && <div className="empty-state"><Sparkles size={26}/><b>Your canvas, your rules.</b><span>Add a color, a feeling, or a tiny piece of today.</span></div>}
            <div className="board-footer"><span>COLLECT MOMENTS, NOT THINGS</span><span>✳</span></div>
          </div>
          <div className="board-caption"><span>✳</span> There are no rules here. Just follow the feeling.</div>
        </section>
      </section>
      <footer><span>MADE OF MOODS & LITTLE MOMENTS</span><span className="powered">Powered by <b>Codyza.</b></span></footer>
      {notice && <div className="toast">{notice}</div>}
    </main>
  );
}
