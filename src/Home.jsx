// ============================================================
// Home.jsx — Carta + Contador + Pedido de Casamento
// React + Framer Motion + CSS puro
// ============================================================

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause } from "lucide-react";
import "./Home.css";

// ── Altere aqui a data de início do relacionamento ──
const RELATIONSHIP_START = new Date("2024-11-24T00:00:00");

// ── Texto da carta ──
const LOVE_LETTER = `Meu amor,

Desde que você entrou na minha vida, você trouxe luz, felicidades e também algumas tristezas (é horrivel ser pai do paçoca),
mas mesmo assim, eu aturo ele por você. Queria dizer que você é uma namorada incrível e queria te agradecer por cada segundo ao seu lado.
Você me ajuda nos momentos difíceis, quando eu mais preciso, e é uma companheira incrível.
Dia dos namorados é todo dia, todo dia com você é especial, mas você merece tudo mais do que especial.
eu te amo momo, feliz dia dos namorados <3,
`;

// ── Calcula tempo juntos ──
function getTime() {
    const diff = Date.now() - RELATIONSHIP_START.getTime();
    const s = Math.floor(diff / 1000);
    return {
        years: Math.floor(s / 31536000),
        months: Math.floor((s % 31536000) / 2592000),
        days: Math.floor((s % 2592000) / 86400),
        hours: Math.floor((s % 86400) / 3600),
        minutes: Math.floor((s % 3600) / 60),
        seconds: s % 60


    };
}



export default function Home() {



    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);



    const toggleMusic = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play().catch(() => { });
            setIsPlaying(true);
        }
    };



    // Carta
    const [letterOpen, setLetterOpen] = useState(false);
    const [letterText, setLetterText] = useState("");
    const [typing, setTyping] = useState(false);

    // Contador
    const [time, setTime] = useState(getTime());

    // Pedido
    const [noStyle, setNoStyle] = useState({});
    const [showModal, setShowModal] = useState(false);
    const [hearts, setHearts] = useState([]);
    const noRef = useRef(null);

    // ── Contador em tempo real ──
    useEffect(() => {
        const id = setInterval(() => setTime(getTime()), 1000);
        return () => clearInterval(id);
    }, []);

    // ── Máquina de escrever ──
    useEffect(() => {
        if (!letterOpen) { setLetterText(""); setTyping(false); return; }
        let i = 0;
        setTyping(true);
        const id = setInterval(() => {
            i++;
            setLetterText(LOVE_LETTER.slice(0, i));
            if (i >= LOVE_LETTER.length) { clearInterval(id); setTyping(false); }
        }, 70);
        return () => clearInterval(id);
    }, [letterOpen]);

    // ── Botão "Não" foge ──
    const runAway = () => {
        const pad = 80;
        const x = pad + Math.random() * (window.innerWidth - pad * 2);
        const y = pad + Math.random() * (window.innerHeight - pad * 2);
        setNoStyle({ position: "fixed", left: x, top: y, transform: "none", zIndex: 200 });
    };

    // ── Clique no Sim ──
    const handleYes = () => {
        setShowModal(true);
        setHearts(
            Array.from({ length: 35 }, (_, i) => ({
                id: i,
                left: Math.random() * 100,
                delay: Math.random() * 1.5,
                dur: 2.5 + Math.random() * 2,
                size: 14 + Math.random() * 18,
                color: ["#FFB6C1", "#FF69B4", "#e84a7a", "#D4AF37", "#fff"][i % 5],
            }))
        );
    };

    const units = [
        { v: time.years, l: time.years === 1 ? "Ano" : "Anos" },
        { v: time.months, l: time.months === 1 ? "Mês" : "Meses" },
        { v: time.days, l: time.days === 1 ? "Dia" : "Dias" },
        { v: time.hours, l: time.hours === 1 ? "Hora" : "Horas" },
        { v: time.minutes, l: "Minutos" },
        { v: time.seconds, l: "Segundos" },
    ];

    return (
        <div className="page">
            <audio ref={audioRef} loop>
                <source src="/musica.mp3" type="audio/mpeg" />
            </audio>


            < motion.button
                className="music-btn"
                onClick={toggleMusic}
                title={isPlaying ? "Pausar música" : "Tocar música"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: .93 }}
            >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                <span>{isPlaying ? "Pausar" : "Música"}</span>

                {/* Ondas animadas quando tocando */}
                {isPlaying && (
                    <span className="music-wave" aria-hidden="true">
                        <span /><span /><span /><span />
                    </span>
                )}
            </motion.button>

            {/* Corações flutuantes de fundo */}
            <div className="bg-hearts" aria-hidden="true">
                {[...Array(20)].map((_, i) => (
                    <span key={i} className="bg-heart" style={{
                        left: `${(i * 5.3) % 100}%`,
                        animationDelay: `${(i * 0.65) % 8}s`,
                        fontSize: `${10 + (i % 4) * 7}px`,
                        opacity: 0.14 + (i % 5) * 0.04,
                    }}>♥</span>
                ))}
            </div>

            {/* ── SEÇÃO 1: CARTA ── */}
            <section className="sec">
                <motion.div className="sec-head"
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ duration: .7 }}>
                    <span className="tag">✦ Pra momo ✦</span>
                    <h2 className="sec-title">Uma carta de amor</h2>
                    <p className="sec-sub">Do fundo do meu coração, com todo o meu amor.</p>
                </motion.div>

                <div className="letter-wrap">
                    <AnimatePresence mode="wait">
                        {!letterOpen ? (
                            <motion.div key="env" className="envelope"
                                initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: .85, y: -30 }}
                                transition={{ type: "spring", stiffness: 140, damping: 18 }}>
                                <div className="env-flap" />
                                <div className="env-body">
                                    <span className="env-icon">💌</span>
                                    <p className="env-title">Uma carta</p>
                                    <p className="env-hint">Contendo todo o meu amor por você nela</p>
                                    <motion.button className="btn-primary"
                                        onClick={() => setLetterOpen(true)}
                                        whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }}>
                                        Abrir Carta
                                    </motion.button>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div key="letter" className="letter-paper"
                                initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ type: "spring", stiffness: 110, damping: 20 }}>
                                <img src="/nos.jpeg" alt="" />
                                <pre className="letter-body">
                                    {letterText}
                                    {typing && (
                                        <motion.span
                                            animate={{ opacity: [1, 0] }}
                                            transition={{ repeat: Infinity, duration: .55 }}>|</motion.span>
                                    )}
                                </pre>
                                <p className="letter-deco" style={{ marginTop: 20 }}>✦ ♾️ ✦</p>
                                <button className="btn-ghost" onClick={() => setLetterOpen(false)}>
                                    Fechar carta
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* ── SEÇÃO 2: CONTADOR ── */}
            <section className="sec sec-dark">
                <motion.div className="sec-head"
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ duration: .7 }}>
                    <span className="tag tag-gold">✦ Contando cada segundo ✦</span>
                    <h2 className="sec-title light">Eu e você desde...</h2>
                    <p className="sec-sub light">Cada segundo ao seu lado é um presente que nunca me canso de receber.</p>
                </motion.div>

                <div className="counter-grid">
                    {units.map(({ v, l }, i) => (
                        <motion.div key={l} className="counter-card"
                            initial={{ opacity: 0, y: 24, scale: .9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: .45, delay: i * .07 }}
                            whileHover={{ y: -6, scale: 1.05 }}>
                            <motion.span className="counter-val"
                                key={v}
                                initial={{ scale: 1.4, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: .18 }}>
                                {String(v).padStart(2, "0")}
                            </motion.span>
                            <span className="counter-lbl">{l}</span>
                        </motion.div>
                    ))}
                </div>

                <motion.p className="counter-note"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                    viewport={{ once: true }} transition={{ delay: .5 }}>
                    … e quero que esse contador conte para sempre...
                </motion.p>
            </section>

            {/* ── SEÇÃO 3: PEDIDO ── */}
            <section className="sec sec-proposal">
                <motion.div className="sec-head"
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ duration: .7 }}>
                    <span className="tag"> MOMOOOOOOOOOOOOOOOOOOOOOOOOOO</span>
                    <h2 className="sec-title proposal-title">
                        Casa comigo<br />momo?
                    </h2>
                    <p className="sec-sub">
                        Quero ficar com a momo pra sempre no mundo mesmo
                    </p>
                </motion.div>

                {/* Anel animado */}
                <motion.div className="ring-wrap"
                    animate={{ rotate: [0, 8, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>
                    <span className="ring-emoji">💍</span>
                    <motion.div className="ring-glow"
                        animate={{ scale: [1, 1.35, 1], opacity: [.3, .65, .3] }}
                        transition={{ repeat: Infinity, duration: 2.2 }} />
                </motion.div>

                {/* Botões */}
                <div className="proposal-btns" id="proposal-btns">
                    {/* SIM */}
                    <motion.button className="btn-yes"
                        onClick={handleYes}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: .95 }}
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ scale: { repeat: Infinity, duration: 1.8 } }}>
                        Sim, momo ebaaaa
                    </motion.button>

                    {/* NÃO — foge */}
                    <motion.button
                        ref={noRef}
                        className="btn-no"
                        style={noStyle}
                        onMouseEnter={runAway}
                        onTouchStart={runAway}
                        onClick={runAway}>
                        Não, sou uma momo de bosta
                    </motion.button>
                </div>
            </section>

            {/* ── MODAL "Ebaaa amanhã" ── */}
            <AnimatePresence>
                {showModal && (
                    <motion.div className="modal-overlay"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={() => setShowModal(false)}>

                        {/* Confetes coração */}
                        {hearts.map(h => (
                            <motion.span key={h.id} className="confetti"
                                style={{ left: `${h.left}%`, color: h.color, fontSize: h.size }}
                                initial={{ y: -40, opacity: 1, rotate: 0 }}
                                animate={{ y: window.innerHeight + 80, opacity: 0, rotate: 400 }}
                                transition={{ duration: h.dur, delay: h.delay, ease: "easeIn" }}>
                                ♥
                            </motion.span>
                        ))}

                        <motion.div className="modal-box"
                            initial={{ scale: .5, opacity: 0, y: 60 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: .5, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 22 }}
                            onClick={e => e.stopPropagation()}>


                            <motion.div className="modal-icon"
                                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 1.8 }}>
                                <img src="/momo.gif" alt="" />
                            </motion.div>

                            <motion.h2 className="modal-title"
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: .3 }}>
                                Ebaaa amanhã!! 🎉
                            </motion.h2>

                            <motion.p className="modal-sub"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                transition={{ delay: .55 }}>
                                Amanhã vou dar um chute no paçoca e a gente vai casar<br />
                                Vivaaaaaaaaaaaaaaaaaaaaaa
                            </motion.p>

                            <motion.div className="modal-hearts-row"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                transition={{ delay: .8 }}>
                                ✦ 💕 ✦ 💕 ✦
                            </motion.div>

                            <motion.button className="btn-primary"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                                onClick={() => setShowModal(false)}
                                whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }}>
                                Fechar 💖
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div >
    );
}