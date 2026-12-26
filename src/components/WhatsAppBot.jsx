import React, { useEffect, useState } from "react";
import { COMPANY } from "../data/site";

/*
  WhatsApp robot — pure SVG + CSS, bottom-right.
  WhatsApp-green chat-bubble head, navy visor with glowing eyes, body with the WhatsApp logo on its chest,
  waving arm, jet flame, party hat. Rotating speech bubble + online dot.
*/
const FESTIVE = false; // party hat on/off (false = antenna)
const MESSAGES = [
  "Chat with us on WhatsApp 💬",
  "Get a quick reply on WhatsApp ⚡",
  "Share your idea — we reply fast 🚀",
  "Need a quote? Message us 👋",
];
const FIRST_DELAY = 6000;
const SHOW_FOR = 4800;
const EVERY = 14000;

export default function WhatsAppBot() {
  const [show, setShow] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    let hideTimer;
    let nextTimer;
    let i = 0;
    const cycle = () => {
      setIndex(i % MESSAGES.length);
      setShow(true);
      hideTimer = setTimeout(() => setShow(false), SHOW_FOR);
      i += 1;
      nextTimer = setTimeout(cycle, EVERY);
    };
    nextTimer = setTimeout(cycle, FIRST_DELAY);
    return () => { clearTimeout(hideTimer); clearTimeout(nextTimer); };
  }, []);

  const href = `${COMPANY.whatsapp}?text=${encodeURIComponent("Hi BIMFROX, I would like to know more about your services.")}`;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with BIMFROX on WhatsApp" className="bx-wb fixed bottom-2 right-2 z-50 flex items-end sm:bottom-4 sm:right-5">
      <span className={`bx-wb-bubble ${show ? "is-on" : ""}`} aria-hidden="true">
        <i /> <b>{MESSAGES[index]}</b>
        <small>Online · replies in minutes</small>
      </span>

      <svg viewBox="0 0 120 160" className="bx-wb-svg" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="wbGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5BF08F" />
            <stop offset="1" stopColor="#1FAF55" />
          </linearGradient>
          <linearGradient id="wbVisor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0B2850" />
            <stop offset="1" stopColor="#001537" />
          </linearGradient>
          <radialGradient id="wbShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#000" stopOpacity=".45" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <filter id="wbGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="1.6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <ellipse className="bx-wb-shadow" cx="60" cy="155" rx="22" ry="3.6" fill="url(#wbShadow)" />

        <g className="bx-wb-bob">
          {/* jet flame */}
          <g className="bx-wb-flame">
            <path d="M52 134 Q60 156 68 134 Z" fill="#FE6902" />
            <path d="M56 134 Q60 148 64 134 Z" fill="#FFD27A" />
          </g>

          {/* left arm */}
          <rect x="26" y="92" width="10" height="26" rx="5" fill="#0B2850" transform="rotate(8 31 94)" />
          <circle cx="29" cy="119" r="6" fill="#fff" stroke="#1FAF55" strokeWidth="2" />

          {/* body */}
          <rect x="36" y="86" width="48" height="46" rx="16" fill="url(#wbGreen)" stroke="#fff" strokeWidth="2.4" />
          <rect x="44" y="124" width="12" height="9" rx="4" fill="#0B2850" />
          <rect x="64" y="124" width="12" height="9" rx="4" fill="#0B2850" />

          {/* WhatsApp logo on chest */}
          <circle className="bx-wb-chest" cx="60" cy="107" r="14" fill="#fff" />
          <circle cx="60" cy="107" r="9.5" fill="none" stroke="#25D366" strokeWidth="2.6" />
          <path d="M52.6 118.2 L53.6 111.8 L58 115.6 Z" fill="#25D366" />
          <path
            d="M79.6 50.6c.5 1.4 1.4 2.7 2.7 3.9 1.1 1 2.1 1.5 3 1.6l.9-1.1-1.7-1.1-.8.5c-.8-.4-1.5-1-2-1.8l.5-.8-1-1.7-1.6 1.5z"
            fill="#25D366"
            transform="translate(60 107) scale(1.55) translate(-83 -53.5)"
          />

          {/* waving arm */}
          <g className="bx-wb-wave">
            <rect x="83" y="90" width="10" height="24" rx="5" fill="#0B2850" transform="rotate(-24 88 93)" />
            <circle cx="99" cy="84" r="7.5" fill="#fff" stroke="#1FAF55" strokeWidth="2" />
            <circle cx="99" cy="84" r="2" fill="#25D366" />
          </g>

          {/* head: chat-bubble with tail */}
          <path d="M42 24 H78 C91 24 99 33 99 46 V58 C99 71 91 80 78 80 H50 L35 93 L38 78 C28 75 21 68 21 58 V46 C21 33 29 24 42 24 Z" fill="url(#wbGreen)" />
          <path d="M42 24 H78 C91 24 99 33 99 46 V58 C99 71 91 80 78 80 H50 L35 93 L38 78 C28 75 21 68 21 58 V46 C21 33 29 24 42 24 Z" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M34 31 Q60 25 86 31" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".7" />

          {/* ear pods */}
          <rect x="14" y="44" width="8" height="16" rx="4" fill="#0B2850" />
          <rect x="98" y="44" width="8" height="16" rx="4" fill="#0B2850" />

          {/* visor, eyes, smile */}
          <rect x="30" y="35" width="60" height="32" rx="16" fill="url(#wbVisor)" />
          <path d="M37 41 Q50 37 64 39" stroke="#ffffff40" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <g className="bx-wb-eyes" filter="url(#wbGlow)">
            <rect x="42" y="43" width="9" height="13" rx="4.5" fill="#5BF08F" />
            <rect x="69" y="43" width="9" height="13" rx="4.5" fill="#5BF08F" />
          </g>
          <path d="M52 60 Q60 66 68 60" stroke="#5BF08F" strokeWidth="2.4" fill="none" strokeLinecap="round" />

          {/* party hat (or antenna) */}
          {FESTIVE ? (
            <g>
              <path d="M44 28 L60 -8 L76 28 Z" fill="#F5C451" />
              <path d="M52.4 10 L67.6 10 L70 16 L50 16 Z" fill="#FE6902" />
              <path d="M47.6 20 L72.4 20 L74.6 25 L45.4 25 Z" fill="#FE6902" />
              <rect x="41" y="26" width="38" height="5" rx="2.5" fill="#FF4D8D" />
              <circle cx="60" cy="-8" r="5.5" fill="#fff" />
            </g>
          ) : (
            <g>
              <line x1="60" y1="14" x2="60" y2="24" stroke="#0B2850" strokeWidth="2.8" strokeLinecap="round" />
              <circle className="bx-wb-ant" cx="60" cy="10" r="5" fill="#fff" stroke="#1FAF55" strokeWidth="2" filter="url(#wbGlow)" />
            </g>
          )}

          {/* online dot */}
          <circle cx="96" cy="30" r="6.5" fill="#fff" />
          <circle className="bx-wb-online" cx="96" cy="30" r="4.2" fill="#25D366" />
        </g>
      </svg>

      <style>{`
        .bx-wb{filter:drop-shadow(0 12px 16px rgba(0,0,0,.4))}
        .bx-wb-svg{display:block;width:84px;height:112px;overflow:visible;transition:transform .35s cubic-bezier(.16,1,.3,1)}
        @media(min-width:640px){.bx-wb-svg{width:104px;height:139px}}
        .bx-wb:hover .bx-wb-svg{transform:scale(1.1) rotate(3deg)}
        .bx-wb-bob{animation:wbBob 3.2s ease-in-out infinite}
        @keyframes wbBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        .bx-wb-shadow{transform-origin:60px 155px;animation:wbShadow 3.2s ease-in-out infinite}
        @keyframes wbShadow{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(.75);opacity:.5}}
        .bx-wb-flame{transform-origin:60px 134px;animation:wbFlame .28s ease-in-out infinite alternate}
        @keyframes wbFlame{from{transform:scale(1,1)}to{transform:scale(.82,1.2)}}
        .bx-wb-eyes{transform-origin:60px 50px;animation:wbBlink 4.4s infinite}
        @keyframes wbBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
        .bx-wb-ant{transform-origin:60px 10px;animation:wbPulse 1.5s ease-in-out infinite}
        .bx-wb-chest{transform-origin:60px 107px;animation:wbPulse 2.2s ease-in-out infinite}
        .bx-wb-online{transform-origin:96px 30px;animation:wbPulse 1.6s ease-in-out infinite}
        @keyframes wbPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}
        .bx-wb-wave{transform-origin:88px 96px;animation:wbWave 1.2s ease-in-out infinite}
        .bx-wb:hover .bx-wb-wave{animation-duration:.5s}
        @keyframes wbWave{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(16deg)}}

        .bx-wb-bubble{position:relative;margin:0 -4px 56px 0;display:grid;grid-template-columns:auto 1fr;column-gap:8px;align-items:center;white-space:nowrap;
          background:#fff;color:#001537;border:1px solid #E2E8F0;border-radius:18px 18px 4px 18px;padding:10px 16px 9px 13px;font-size:13px;
          box-shadow:0 14px 34px rgba(0,0,0,.35);opacity:0;transform:translateX(12px) scale(.92);transform-origin:right bottom;pointer-events:none;
          transition:opacity .35s ease,transform .35s cubic-bezier(.16,1,.3,1)}
        .bx-wb-bubble i{width:9px;height:9px;border-radius:50%;background:#25D366;animation:wbPing 1.8s infinite}
        .bx-wb-bubble b{font-weight:700}
        .bx-wb-bubble small{grid-column:2;font-size:10.5px;color:#64748B;margin-top:1px}
        .bx-wb-bubble.is-on,.bx-wb:hover .bx-wb-bubble,.bx-wb:focus-visible .bx-wb-bubble{opacity:1;transform:none}
        @keyframes wbPing{0%{box-shadow:0 0 0 0 #25D36699}70%{box-shadow:0 0 0 7px #25D36600}100%{box-shadow:0 0 0 0 #25D36600}}
        @media(max-width:520px){.bx-wb-bubble{font-size:12px;padding:8px 12px 7px 10px;margin-bottom:46px;max-width:calc(100vw - 110px)}}
        @media(prefers-reduced-motion:reduce){.bx-wb-bob,.bx-wb-shadow,.bx-wb-flame,.bx-wb-eyes,.bx-wb-ant,.bx-wb-chest,.bx-wb-online,.bx-wb-wave,.bx-wb-bubble i{animation:none}}
      `}</style>
    </a>
  );
}
