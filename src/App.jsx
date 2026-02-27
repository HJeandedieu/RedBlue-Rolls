import { useState, useEffect, useRef } from "react";

const CARS = [
  {
    id: 1,
    name: "Phantom",
    year: 2024,
    price: "$495,000",
    category: "Sedan",
    badge: "Flagship",
    description: "The pinnacle of automotive craftsmanship. 563 horsepower of serene power wrapped in hand-stitched leather and 44 lbs of sound-deadening material.",
    specs: { engine: "6.75L V12", power: "563 HP", torque: "900 Nm", top: "250 km/h" },
    img: "images/phantom.jpg",
    color: "#c8a96e",
  },
  {
    id: 2,
    name: "Ghost",
    year: 2024,
    price: "$332,500",
    category: "Sedan",
    badge: "Best Seller",
    description: "Post Opulence. A whisper of power, a cathedral of calm. The Ghost redefines what a modern luxury sedan can be.",
    specs: { engine: "6.75L V12", power: "563 HP", torque: "900 Nm", top: "250 km/h" },
    img: "images/ghost_sedan.jpg",
    color: "#9ea8b3",
  },
  {
    id: 3,
    name: "Cullinan",
    year: 2024,
    price: "$348,500",
    category: "SUV",
    badge: "New",
    description: "Effortless everywhere. The world's only true super-luxury SUV, hand-built at Goodwood for those who refuse compromise.",
    specs: { engine: "6.75L V12", power: "563 HP", torque: "850 Nm", top: "250 km/h" },
    img: "images/cullinan_suv.jpg",
    color: "#3d5a4e",
  },
  {
    id: 4,
    name: "Wraith",
    year: 2024,
    price: "$330,000",
    category: "Coupé",
    badge: "Limited",
    description: "The most powerful Rolls-Royce ever built. A grand tourer that draws power from the stars — its panoramic Starlight Headliner a testament.",
    specs: { engine: "6.6L V12", power: "624 HP", torque: "820 Nm", top: "250 km/h" },
    img: "images/wraith_coupe.jpg",
    color: "#6b4226",
  },
  {
    id: 5,
    name: "Dawn",
    year: 2024,
    price: "$356,000",
    category: "Convertible",
    badge: "Exclusive",
    description: "Open air perfection. The Dawn takes 22 seconds to lower its roof — each second a ceremony of transformation.",
    specs: { engine: "6.6L V12", power: "563 HP", torque: "820 Nm", top: "250 km/h" },
    img: "images/dawn.jpg",
    color: "#c4a882",
  },
  {
    id: 6,
    name: "Spectre",
    year: 2024,
    price: "$420,000",
    category: "Electric",
    badge: "Electric",
    description: "The first fully electric Rolls-Royce. 585 horsepower of silent, instant torque. The future of effortless luxury.",
    specs: { engine: "Dual Motor EV", power: "585 HP", torque: "900 Nm", top: "250 km/h" },
    img: "images/spectre_electric.jpg",
    color: "#2d3a4a",
  },
];

const TESTIMONIALS = [
  { name: "Maximilian V.", location: "Geneva, Switzerland", text: "RedBlue Rolls delivered the Phantom in a condition that surpassed every expectation. The white-glove service was unmatched.", rating: 5 },
  { name: "Sophia Laurent", location: "Monaco", text: "The Ghost I ordered was configured to my exact specifications. Delivered to my door with a handwritten note. Extraordinary.", rating: 5 },
  { name: "James Thornton", location: "London, UK", text: "Third purchase through RedBlue. The process never ceases to amaze me — seamless, personal, and perfectly curated.", rating: 5 },
];

const CATEGORIES = ["All", "Sedan", "SUV", "Coupé", "Convertible", "Electric"];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #b8965a;
    --gold-light: #d4af70;
    --gold-dark: #8a6a30;
    --black: #0a0a0a;
    --dark: #111214;
    --dark2: #181a1e;
    --dark3: #22252b;
    --mid: #32363e;
    --light: #e8e4dc;
    --white: #f5f2ec;
    --muted: #7a7a7a;
    --font-display: 'Cormorant Garamond', serif;
    --font-body: 'Montserrat', sans-serif;
  }

  body { font-family: var(--font-body); background: var(--dark); color: var(--white); overflow-x: hidden; }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--dark); }
  ::-webkit-scrollbar-thumb { background: var(--gold); }

  /* LAYOUT */
  .app { min-height: 100vh; }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 48px;
    background: linear-gradient(to bottom, rgba(10,10,10,0.95), transparent);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid rgba(184,150,90,0.15);
    transition: all 0.3s ease;
  }
  .nav.scrolled {
    background: rgba(10,10,10,0.97);
    padding: 14px 48px;
    border-bottom-color: rgba(184,150,90,0.3);
  }
  .nav-logo {
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 600;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: var(--white);
    cursor: pointer;
  }
  .nav-logo span { color: var(--gold); }
  .nav-links { display: flex; gap: 36px; align-items: center; }
  .nav-link {
    font-size: 11px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase;
    color: rgba(245,242,236,0.7); cursor: pointer; border: none; background: none;
    transition: color 0.2s; position: relative; padding-bottom: 2px;
  }
  .nav-link::after {
    content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px;
    background: var(--gold); transition: width 0.3s ease;
  }
  .nav-link:hover { color: var(--gold); }
  .nav-link:hover::after { width: 100%; }
  .nav-actions { display: flex; gap: 12px; }
  .btn-outline {
    padding: 9px 24px; border: 1px solid rgba(184,150,90,0.5);
    color: var(--gold); background: transparent; cursor: pointer;
    font-family: var(--font-body); font-size: 11px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase;
    transition: all 0.25s ease;
  }
  .btn-outline:hover { background: rgba(184,150,90,0.1); border-color: var(--gold); }
  .btn-gold {
    padding: 9px 24px; border: 1px solid var(--gold);
    background: var(--gold); color: var(--black); cursor: pointer;
    font-family: var(--font-body); font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase;
    transition: all 0.25s ease;
  }
  .btn-gold:hover { background: var(--gold-light); border-color: var(--gold-light); }

  /* HERO */
  .hero {
    height: 100vh; position: relative; display: flex; align-items: flex-end;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background-image: url('images/phantom.jpg');
    background-size: cover; background-position: center 30%;
    transform: scale(1.05);
    animation: heroZoom 12s ease-out forwards;
  }
  @keyframes heroZoom { to { transform: scale(1); } }
  .hero-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to right, rgba(10,10,10,0.92) 40%, rgba(10,10,10,0.3) 100%),
                linear-gradient(to top, rgba(10,10,10,0.8) 0%, transparent 50%);
  }
  .hero-content {
    position: relative; z-index: 2; padding: 0 48px 80px;
    max-width: 720px; animation: heroFadeUp 1.2s ease 0.3s both;
  }
  @keyframes heroFadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
  .hero-eyebrow {
    font-size: 11px; font-weight: 500; letter-spacing: 5px; text-transform: uppercase;
    color: var(--gold); margin-bottom: 20px; display: flex; align-items: center; gap: 12px;
  }
  .hero-eyebrow::before { content: ''; width: 32px; height: 1px; background: var(--gold); }
  .hero-title {
    font-family: var(--font-display); font-size: clamp(52px, 7vw, 100px);
    font-weight: 300; line-height: 0.95; letter-spacing: -1px;
    color: var(--white); margin-bottom: 28px;
  }
  .hero-title em { font-style: italic; color: var(--gold-light); }
  .hero-sub {
    font-size: 14px; font-weight: 300; line-height: 1.8; color: rgba(245,242,236,0.65);
    max-width: 480px; margin-bottom: 44px;
  }
  .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
  .btn-hero-primary {
    padding: 14px 36px; background: var(--gold); color: var(--black);
    border: none; cursor: pointer; font-family: var(--font-body);
    font-size: 11px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase;
    transition: all 0.3s ease; clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
  }
  .btn-hero-primary:hover { background: var(--gold-light); transform: translateY(-2px); }
  .btn-hero-secondary {
    padding: 14px 36px; background: transparent; color: var(--white);
    border: 1px solid rgba(245,242,236,0.3); cursor: pointer; font-family: var(--font-body);
    font-size: 11px; font-weight: 500; letter-spacing: 3px; text-transform: uppercase;
    transition: all 0.3s ease;
  }
  .btn-hero-secondary:hover { border-color: var(--gold); color: var(--gold); }
  .hero-stats {
    position: absolute; bottom: 80px; right: 48px; z-index: 2;
    display: flex; gap: 48px;
    animation: heroFadeUp 1.2s ease 0.6s both;
  }
  .hero-stat { text-align: center; }
  .hero-stat-num {
    font-family: var(--font-display); font-size: 42px; font-weight: 300; color: var(--gold);
    display: block; line-height: 1;
  }
  .hero-stat-label {
    font-size: 9px; font-weight: 500; letter-spacing: 3px; text-transform: uppercase;
    color: rgba(245,242,236,0.4); margin-top: 6px; display: block;
  }

  /* SECTION COMMONS */
  .section { padding: 120px 48px; }
  .section-alt { background: var(--dark2); }
  .section-header { margin-bottom: 64px; }
  .section-eyebrow {
    font-size: 10px; font-weight: 500; letter-spacing: 4px; text-transform: uppercase;
    color: var(--gold); margin-bottom: 16px; display: flex; align-items: center; gap: 10px;
  }
  .section-eyebrow::before { content: ''; width: 24px; height: 1px; background: var(--gold); }
  .section-title {
    font-family: var(--font-display); font-size: clamp(36px, 4vw, 60px);
    font-weight: 300; line-height: 1.1; color: var(--white);
  }
  .section-title em { font-style: italic; color: var(--gold-light); }

  /* FILTER TABS */
  .filter-tabs { display: flex; gap: 4px; margin-bottom: 48px; flex-wrap: wrap; }
  .filter-tab {
    padding: 8px 20px; background: transparent; border: 1px solid rgba(255,255,255,0.1);
    color: rgba(245,242,236,0.5); cursor: pointer; font-family: var(--font-body);
    font-size: 10px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase;
    transition: all 0.2s ease;
  }
  .filter-tab:hover { border-color: var(--gold); color: var(--gold); }
  .filter-tab.active { background: var(--gold); border-color: var(--gold); color: var(--black); }

  /* CAR GRID */
  .car-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
    gap: 2px;
  }
  .car-card {
    position: relative; overflow: hidden; cursor: pointer;
    aspect-ratio: 4/3; background: var(--dark3);
  }
  .car-card-img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.6s ease;
  }
  .car-card:hover .car-card-img { transform: scale(1.08); }
  .car-card-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.2) 60%, transparent 100%);
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 28px;
    transition: all 0.3s ease;
  }
  .car-card-badge {
    position: absolute; top: 20px; right: 20px;
    padding: 4px 12px; font-size: 9px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase;
    background: var(--gold); color: var(--black);
  }
  .car-card-name {
    font-family: var(--font-display); font-size: 32px; font-weight: 300;
    color: var(--white); line-height: 1; margin-bottom: 4px;
  }
  .car-card-cat {
    font-size: 10px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase;
    color: var(--gold); margin-bottom: 12px;
  }
  .car-card-desc {
    font-size: 12px; font-weight: 300; line-height: 1.6; color: rgba(245,242,236,0.7);
    max-height: 0; overflow: hidden; transition: max-height 0.4s ease, margin 0.4s ease;
  }
  .car-card:hover .car-card-desc { max-height: 80px; margin-bottom: 12px; }
  .car-card-footer {
    display: flex; justify-content: space-between; align-items: center;
  }
  .car-card-price {
    font-family: var(--font-display); font-size: 22px; font-weight: 400; color: var(--gold-light);
  }
  .car-card-cta {
    font-size: 9px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase;
    color: var(--gold); border: 1px solid rgba(184,150,90,0.4); padding: 6px 14px;
    background: transparent; cursor: pointer; font-family: var(--font-body);
    transition: all 0.2s ease;
  }
  .car-card-cta:hover { background: var(--gold); color: var(--black); border-color: var(--gold); }

  /* MODAL */
  .modal-backdrop {
    position: fixed; inset: 0; z-index: 200;
    background: rgba(10,10,10,0.92); backdrop-filter: blur(12px);
    display: flex; align-items: center; justify-content: center;
    padding: 24px;
    animation: fadeIn 0.3s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .modal {
    background: var(--dark2); max-width: 900px; width: 100%;
    border: 1px solid rgba(184,150,90,0.2);
    animation: slideUp 0.4s ease;
    max-height: 90vh; overflow-y: auto;
  }
  @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
  .modal-img { width: 100%; height: 360px; object-fit: cover; }
  .modal-body { padding: 40px; }
  .modal-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
  .modal-title { font-family: var(--font-display); font-size: 52px; font-weight: 300; color: var(--white); line-height: 1; }
  .modal-close {
    background: none; border: 1px solid rgba(255,255,255,0.2); color: var(--white);
    width: 40px; height: 40px; cursor: pointer; font-size: 18px; display: flex;
    align-items: center; justify-content: center; flex-shrink: 0;
    transition: all 0.2s;
  }
  .modal-close:hover { border-color: var(--gold); color: var(--gold); }
  .modal-price {
    font-family: var(--font-display); font-size: 30px; font-weight: 400;
    color: var(--gold); margin-bottom: 20px;
  }
  .modal-desc { font-size: 14px; font-weight: 300; line-height: 1.8; color: rgba(245,242,236,0.7); margin-bottom: 32px; }
  .modal-specs {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px;
    background: rgba(255,255,255,0.05); margin-bottom: 32px;
  }
  .spec-item { background: var(--dark2); padding: 20px 16px; text-align: center; }
  .spec-val {
    font-family: var(--font-display); font-size: 24px; font-weight: 400; color: var(--gold-light);
    display: block; line-height: 1;
  }
  .spec-key {
    font-size: 9px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase;
    color: var(--muted); display: block; margin-top: 6px;
  }
  .modal-actions { display: flex; gap: 12px; }

  /* MARQUEE */
  .marquee-section {
    padding: 32px 0; background: var(--gold); overflow: hidden;
  }
  .marquee-track {
    display: flex; gap: 48px; width: max-content;
    animation: marquee 20s linear infinite;
  }
  @keyframes marquee { to { transform: translateX(-50%); } }
  .marquee-item {
    font-family: var(--font-display); font-size: 20px; font-weight: 400;
    color: var(--black); white-space: nowrap; letter-spacing: 2px;
    display: flex; align-items: center; gap: 48px;
  }
  .marquee-dot { width: 4px; height: 4px; background: var(--black); border-radius: 50%; flex-shrink: 0; }

  /* ABOUT / CRAFTSMANSHIP */
  .craft-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 2px; margin-bottom: 2px;
  }
  .craft-cell { position: relative; overflow: hidden; }
  .craft-cell-main { grid-row: span 2; }
  .craft-img { width: 100%; height: 100%; object-fit: cover; min-height: 300px; display: block; transition: transform 0.6s ease; }
  .craft-cell:hover .craft-img { transform: scale(1.04); }
  .craft-content { padding: 56px; }
  .craft-pill {
    display: inline-block; padding: 6px 16px;
    border: 1px solid rgba(184,150,90,0.4); color: var(--gold);
    font-size: 9px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase;
    margin-bottom: 20px;
  }
  .craft-h { font-family: var(--font-display); font-size: clamp(32px, 3.5vw, 52px); font-weight: 300; color: var(--white); line-height: 1.1; margin-bottom: 20px; }
  .craft-p { font-size: 13px; font-weight: 300; line-height: 1.9; color: rgba(245,242,236,0.6); margin-bottom: 28px; }

  /* TESTIMONIALS */
  .testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; }
  .testimonial-card { background: var(--dark3); padding: 40px; position: relative; }
  .testimonial-card::before {
    content: '"'; font-family: var(--font-display); font-size: 120px; font-weight: 300;
    color: rgba(184,150,90,0.1); position: absolute; top: 10px; left: 28px; line-height: 1;
  }
  .testimonial-stars { display: flex; gap: 4px; margin-bottom: 20px; }
  .star { color: var(--gold); font-size: 12px; }
  .testimonial-text { font-family: var(--font-display); font-size: 18px; font-weight: 300; font-style: italic; line-height: 1.6; color: rgba(245,242,236,0.85); margin-bottom: 28px; }
  .testimonial-author { display: flex; flex-direction: column; gap: 4px; }
  .testimonial-name { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: var(--white); }
  .testimonial-loc { font-size: 11px; font-weight: 400; color: var(--gold); }

  /* NEWSLETTER */
  .newsletter-section {
    padding: 100px 48px;
    background: linear-gradient(135deg, var(--dark2) 0%, var(--dark3) 100%);
    text-align: center; position: relative; overflow: hidden;
  }
  .newsletter-section::before {
    content: '';
    position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(184,150,90,0.06) 0%, transparent 70%);
    pointer-events: none;
  }
  .newsletter-title { font-family: var(--font-display); font-size: clamp(36px, 4vw, 64px); font-weight: 300; color: var(--white); margin-bottom: 16px; }
  .newsletter-sub { font-size: 13px; font-weight: 300; color: rgba(245,242,236,0.5); margin-bottom: 40px; }
  .newsletter-form { display: flex; gap: 0; max-width: 480px; margin: 0 auto; }
  .newsletter-input {
    flex: 1; padding: 14px 20px; background: rgba(255,255,255,0.05);
    border: 1px solid rgba(184,150,90,0.3); border-right: none;
    color: var(--white); font-family: var(--font-body); font-size: 13px;
    outline: none;
  }
  .newsletter-input::placeholder { color: var(--muted); }
  .newsletter-input:focus { border-color: var(--gold); }
  .newsletter-btn {
    padding: 14px 28px; background: var(--gold); border: 1px solid var(--gold);
    color: var(--black); cursor: pointer; font-family: var(--font-body);
    font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase;
    white-space: nowrap; transition: all 0.2s;
  }
  .newsletter-btn:hover { background: var(--gold-light); }

  /* FOOTER */
  .footer {
    padding: 80px 48px 40px; background: var(--black);
    border-top: 1px solid rgba(184,150,90,0.15);
  }
  .footer-grid {
    display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 60px;
  }
  .footer-brand-name {
    font-family: var(--font-display); font-size: 28px; font-weight: 300;
    letter-spacing: 4px; color: var(--white); margin-bottom: 16px;
  }
  .footer-brand-name span { color: var(--gold); }
  .footer-tagline { font-size: 12px; font-weight: 300; color: rgba(245,242,236,0.4); line-height: 1.7; max-width: 280px; }
  .footer-col-title { font-size: 10px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase; color: var(--gold); margin-bottom: 20px; }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 12px; }
  .footer-link {
    font-size: 12px; font-weight: 300; color: rgba(245,242,236,0.5); cursor: pointer;
    transition: color 0.2s; background: none; border: none;
  }
  .footer-link:hover { color: var(--gold); }
  .footer-bottom {
    display: flex; justify-content: space-between; align-items: center;
    padding-top: 32px; border-top: 1px solid rgba(255,255,255,0.06);
    flex-wrap: wrap; gap: 12px;
  }
  .footer-copy { font-size: 11px; color: rgba(245,242,236,0.3); }

  /* PAGE VIEWS */
  .page { display: none; }
  .page.active { display: block; }

  /* ABOUT PAGE */
  .page-hero {
    height: 60vh; position: relative; display: flex; align-items: center; justify-content: center;
    overflow: hidden;
  }
  .page-hero-bg { position: absolute; inset: 0; background-size: cover; background-position: center; }
  .page-hero-overlay { position: absolute; inset: 0; background: rgba(10,10,10,0.7); }
  .page-hero-content { position: relative; z-index: 2; text-align: center; }
  .page-hero-title { font-family: var(--font-display); font-size: clamp(48px, 7vw, 96px); font-weight: 300; color: var(--white); }
  .timeline { max-width: 720px; margin: 0 auto; position: relative; padding: 48px 0; }
  .timeline::before {
    content: ''; position: absolute; left: 20px; top: 0; bottom: 0;
    width: 1px; background: linear-gradient(to bottom, transparent, var(--gold), transparent);
  }
  .timeline-item { display: flex; gap: 40px; margin-bottom: 48px; position: relative; }
  .timeline-year {
    font-family: var(--font-display); font-size: 18px; font-weight: 400; color: var(--gold);
    min-width: 60px; text-align: right; padding-top: 2px;
  }
  .timeline-dot {
    width: 10px; height: 10px; background: var(--gold); border-radius: 50%;
    flex-shrink: 0; margin-top: 6px; position: relative; left: -5px;
  }
  .timeline-content { flex: 1; }
  .timeline-title { font-size: 14px; font-weight: 600; color: var(--white); margin-bottom: 6px; letter-spacing: 1px; }
  .timeline-desc { font-size: 13px; font-weight: 300; color: rgba(245,242,236,0.55); line-height: 1.7; }

  /* CONTACT PAGE */
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; }
  .contact-info { background: var(--dark3); padding: 56px; }
  .contact-form-wrap { background: var(--dark2); padding: 56px; }
  .contact-info-item { margin-bottom: 36px; }
  .contact-info-label { font-size: 10px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase; color: var(--gold); margin-bottom: 8px; }
  .contact-info-val { font-size: 14px; font-weight: 300; color: rgba(245,242,236,0.7); line-height: 1.6; }
  .form-group { margin-bottom: 20px; }
  .form-label { display: block; font-size: 10px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; color: var(--gold); margin-bottom: 8px; }
  .form-input, .form-select, .form-textarea {
    width: 100%; padding: 12px 16px; background: rgba(255,255,255,0.04);
    border: 1px solid rgba(184,150,90,0.2); color: var(--white);
    font-family: var(--font-body); font-size: 13px; outline: none;
    transition: border-color 0.2s;
  }
  .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--gold); }
  .form-input::placeholder, .form-textarea::placeholder { color: var(--muted); }
  .form-select { appearance: none; }
  .form-textarea { resize: none; min-height: 100px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

  /* AUTH MODAL */
  .auth-modal { max-width: 460px; padding: 48px; }
  .auth-title { font-family: var(--font-display); font-size: 42px; font-weight: 300; color: var(--white); margin-bottom: 8px; }
  .auth-sub { font-size: 12px; font-weight: 300; color: rgba(245,242,236,0.5); margin-bottom: 36px; }
  .auth-switch { text-align: center; margin-top: 24px; font-size: 12px; color: var(--muted); }
  .auth-switch button { background: none; border: none; color: var(--gold); cursor: pointer; font-size: 12px; font-family: var(--font-body); text-decoration: underline; }

  /* TOAST */
  .toast {
    position: fixed; bottom: 32px; right: 32px; z-index: 300;
    background: var(--dark3); border: 1px solid var(--gold);
    padding: 16px 24px; font-size: 13px; color: var(--white);
    animation: toastIn 0.3s ease;
    max-width: 320px;
  }
  @keyframes toastIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .toast span { color: var(--gold); font-weight: 600; }

  @media (max-width: 900px) {
    .nav { padding: 16px 24px; }
    .nav.scrolled { padding: 12px 24px; }
    .nav-links { display: none; }
    .section { padding: 80px 24px; }
    .hero-content { padding: 0 24px 60px; }
    .hero-stats { right: 24px; gap: 24px; }
    .hero-stat-num { font-size: 28px; }
    .car-grid { grid-template-columns: 1fr; }
    .testimonials-grid { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
    .contact-grid { grid-template-columns: 1fr; }
    .craft-grid { grid-template-columns: 1fr; }
    .modal-specs { grid-template-columns: repeat(2, 1fr); }
    .form-row { grid-template-columns: 1fr; }
  }
`;

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedCar, setSelectedCar] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [authModal, setAuthModal] = useState(null); // 'login' or 'signup'
  const [authMode, setAuthMode] = useState("login");
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState(null);
  const [email, setEmail] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", interest: "", message: "" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const filteredCars = activeCategory === "All" ? CARS : CARS.filter(c => c.category === activeCategory);

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      {/* NAV */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-logo" onClick={() => navigate("home")}>
          Red<span>Blue</span> Rolls
        </div>
        <div className="nav-links">
          {["home", "collection", "about", "contact"].map(p => (
            <button key={p} className="nav-link" onClick={() => navigate(p)}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <button className="btn-outline" onClick={() => setAuthModal("login")}>Login</button>
          <button className="btn-gold" onClick={() => setAuthModal("signup")}>Sign Up</button>
        </div>
      </nav>

      {/* HOME */}
      {currentPage === "home" && (
        <>
          {/* HERO */}
          <section className="hero">
            <div className="hero-bg" />
            <div className="hero-overlay" />
            <div className="hero-content">
              <div className="hero-eyebrow">Est. 1904 · Goodwood, England</div>
              <h1 className="hero-title">
                Where Silence<br />Becomes <em>Luxury</em>
              </h1>
              <p className="hero-sub">
                RedBlue Rolls curates the world's most exceptional motor cars for discerning collectors. Each vehicle a masterpiece. Each acquisition an event.
              </p>
              <div className="hero-actions">
                <button className="btn-hero-primary" onClick={() => navigate("collection")}>
                  Explore Collection
                </button>
                <button className="btn-hero-secondary" onClick={() => navigate("about")}>
                  Our Story
                </button>
              </div>
            </div>
            <div className="hero-stats">
              {[["6+", "Models"], ["100%", "Certified"], ["24/7", "Concierge"]].map(([n, l]) => (
                <div className="hero-stat" key={l}>
                  <span className="hero-stat-num">{n}</span>
                  <span className="hero-stat-label">{l}</span>
                </div>
              ))}
            </div>
          </section>

          {/* MARQUEE */}
          <div className="marquee-section">
            <div className="marquee-track">
              {[...Array(2)].flatMap(() =>
                ["Phantom", "Ghost", "Wraith", "Dawn", "Cullinan", "Spectre"].flatMap(name => [
                  <span key={name + Math.random()} className="marquee-item">
                    {name} <span className="marquee-dot" />
                  </span>
                ])
              )}
            </div>
          </div>

          {/* COLLECTION PREVIEW */}
          <section className="section">
            <div className="section-header">
              <div className="section-eyebrow">The Fleet</div>
              <h2 className="section-title">Latest <em>Vehicles</em></h2>
            </div>
            <div className="filter-tabs">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`filter-tab${activeCategory === cat ? " active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >{cat}</button>
              ))}
            </div>
            <div className="car-grid">
              {filteredCars.map(car => (
                <div className="car-card" key={car.id} onClick={() => setSelectedCar(car)}>
                  <img className="car-card-img" src={car.img} alt={car.name} loading="lazy" />
                  <div className="car-card-overlay">
                    <span className="car-card-badge">{car.badge}</span>
                    <div className="car-card-name">{car.name}</div>
                    <div className="car-card-cat">{car.year} · {car.category}</div>
                    <div className="car-card-desc">{car.description}</div>
                    <div className="car-card-footer">
                      <span className="car-card-price">{car.price}</span>
                      <button className="car-card-cta">Configure</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CRAFTSMANSHIP */}
          <section className="section section-alt">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px" }}>
              <div className="craft-cell" style={{ overflow: "hidden" }}>
                <img className="craft-img" style={{ height: "100%", minHeight: 400 }} src="images/dawn.jpg" alt="Rolls interior" />
              </div>
              <div className="craft-content" style={{ background: "var(--dark3)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span className="craft-pill">Bespoke Programme</span>
                <h2 className="craft-h">Every Detail<br />Hand-Crafted</h2>
                <p className="craft-p">
                  At Goodwood, over 2,000 skilled artisans spend an average of 450 hours crafting a single vehicle. From the 20-hide leather interiors to hand-painted coachlines drawn in one breath — perfection is not an aspiration, it is a standard.
                </p>
                <button className="btn-gold" style={{ alignSelf: "flex-start" }} onClick={() => navigate("about")}>
                  Discover Our Heritage
                </button>
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="section">
            <div className="section-header">
              <div className="section-eyebrow">Client Stories</div>
              <h2 className="section-title">The <em>Rolls Experience</em></h2>
            </div>
            <div className="testimonials-grid">
              {TESTIMONIALS.map((t, i) => (
                <div className="testimonial-card" key={i}>
                  <div className="testimonial-stars">
                    {[...Array(t.rating)].map((_, si) => <span key={si} className="star">★</span>)}
                  </div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author">
                    <span className="testimonial-name">{t.name}</span>
                    <span className="testimonial-loc">{t.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* NEWSLETTER */}
          <div className="newsletter-section">
            <div style={{ position: "relative", zIndex: 1 }}>
              <div className="section-eyebrow" style={{ justifyContent: "center" }}>Private List</div>
              <h2 className="newsletter-title">First Access.<br />Always.</h2>
              <p className="newsletter-sub">Join our private registry for exclusive previews and bespoke acquisition opportunities.</p>
              <div className="newsletter-form">
                <input
                  className="newsletter-input"
                  placeholder="Your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
                <button className="newsletter-btn" onClick={() => { showToast("✓ You've been added to our private list"); setEmail(""); }}>
                  Join Registry
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* COLLECTION PAGE */}
      {currentPage === "collection" && (
        <div style={{ paddingTop: 80 }}>
          <section className="section">
            <div className="section-header">
              <div className="section-eyebrow">Full Collection</div>
              <h1 className="section-title">Every <em>Masterpiece</em></h1>
            </div>
            <div className="filter-tabs">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`filter-tab${activeCategory === cat ? " active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >{cat}</button>
              ))}
            </div>
            <div className="car-grid">
              {filteredCars.map(car => (
                <div className="car-card" key={car.id} onClick={() => setSelectedCar(car)}>
                  <img className="car-card-img" src={car.img} alt={car.name} loading="lazy" />
                  <div className="car-card-overlay">
                    <span className="car-card-badge">{car.badge}</span>
                    <div className="car-card-name">{car.name}</div>
                    <div className="car-card-cat">{car.year} · {car.category}</div>
                    <div className="car-card-desc">{car.description}</div>
                    <div className="car-card-footer">
                      <span className="car-card-price">{car.price}</span>
                      <button className="car-card-cta">Configure</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ABOUT PAGE */}
      {currentPage === "about" && (
        <div style={{ paddingTop: 80 }}>
          <div className="page-hero">
            <div className="page-hero-bg" style={{ backgroundImage: "url('images/wraith_coupe.jpg')" }} />
            <div className="page-hero-overlay" />
            <div className="page-hero-content">
              <div className="section-eyebrow" style={{ justifyContent: "center" }}>Our Story</div>
              <h1 className="page-hero-title">RedBlue Rolls</h1>
            </div>
          </div>

          <section className="section">
            <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
              <div className="section-eyebrow" style={{ justifyContent: "center" }}>Our Mission</div>
              <h2 className="section-title" style={{ marginBottom: 24 }}>A <em>Different</em> Standard</h2>
              <p style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.9, color: "rgba(245,242,236,0.6)", marginBottom: 16 }}>
                RedBlue Rolls was founded with a singular conviction: that acquiring a Rolls-Royce should be as extraordinary as owning one. We are not a dealership. We are a curation house.
              </p>
              <p style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.9, color: "rgba(245,242,236,0.6)" }}>
                Each vehicle in our collection is personally inspected, certified, and presented. Each client is assigned a dedicated acquisition specialist who remains their personal contact from first conversation to final delivery.
              </p>
            </div>
          </section>

          <section className="section section-alt">
            <div className="section-header" style={{ textAlign: "center" }}>
              <div className="section-eyebrow" style={{ justifyContent: "center" }}>Timeline</div>
              <h2 className="section-title">Our <em>Heritage</em></h2>
            </div>
            <div className="timeline">
              {[
                { year: "2010", title: "Founded in Monaco", desc: "RedBlue Rolls begins as a private acquisition service for UHNW clients in the South of France." },
                { year: "2014", title: "Official Rolls-Royce Partnership", desc: "A formal alliance with the Goodwood factory establishes direct access to bespoke commissions." },
                { year: "2018", title: "Global Expansion", desc: "Offices open in London, Dubai, and Singapore. Client base grows to 400+ ultra-high-net-worth individuals." },
                { year: "2022", title: "Digital Launch", desc: "The RedBlue Rolls online platform debuts, bringing white-glove service to a digital-first audience." },
                { year: "2024", title: "Record Year", desc: "Over 120 bespoke Rolls-Royce vehicles delivered worldwide. 100% client satisfaction rating maintained." },
              ].map((item, i) => (
                <div className="timeline-item" key={i}>
                  <div className="timeline-year">{item.year}</div>
                  <div className="timeline-dot" />
                  <div className="timeline-content">
                    <div className="timeline-title">{item.title}</div>
                    <div className="timeline-desc">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2px" }}>
              {[["120+", "Vehicles Delivered"], ["15", "Years of Excellence"], ["40+", "Countries Served"], ["100%", "Satisfaction Rate"]].map(([n, l]) => (
                <div key={l} style={{ background: "var(--dark3)", padding: "48px 32px", textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 300, color: "var(--gold)", lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", color: "rgba(245,242,236,0.4)", marginTop: 12 }}>{l}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* CONTACT PAGE */}
      {currentPage === "contact" && (
        <div style={{ paddingTop: 80 }}>
          <section className="section">
            <div className="section-header">
              <div className="section-eyebrow">Get In Touch</div>
              <h1 className="section-title">Begin Your <em>Journey</em></h1>
            </div>
            <div className="contact-grid">
              <div className="contact-info">
                <div className="section-eyebrow">Our Offices</div>
                {[
                  { label: "Monaco HQ", val: "Villa Royale, Avenue Princesse Grace\nMonte-Carlo, MC 98000" },
                  { label: "London", val: "45 Park Lane, Mayfair\nLondon, W1K 1PN" },
                  { label: "Phone", val: "+377 99 99 9000" },
                  { label: "Email", val: "private@redbluerolls.com" },
                  { label: "Hours", val: "Monday – Saturday\n9:00 AM – 8:00 PM CET" },
                ].map(({ label, val }) => (
                  <div className="contact-info-item" key={label}>
                    <div className="contact-info-label">{label}</div>
                    <div className="contact-info-val" style={{ whiteSpace: "pre-line" }}>{val}</div>
                  </div>
                ))}
              </div>
              <div className="contact-form-wrap">
                <div className="section-eyebrow">Private Enquiry</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 300, color: "var(--white)", marginBottom: 32 }}>Reserve a Consultation</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input className="form-input" placeholder="Your name" value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" placeholder="your@email.com" value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-input" placeholder="+1 000 000 0000" value={contactForm.phone} onChange={e => setContactForm({ ...contactForm, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Model of Interest</label>
                  <select className="form-select" value={contactForm.interest} onChange={e => setContactForm({ ...contactForm, interest: e.target.value })}>
                    <option value="">Select a model</option>
                    {CARS.map(c => <option key={c.id} value={c.name}>{c.name} — {c.price}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" placeholder="Tell us about your vision..." value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} />
                </div>
                <button className="btn-gold" style={{ width: "100%", padding: "14px" }} onClick={() => { showToast("✓ Your enquiry has been received. A specialist will contact you shortly."); setContactForm({ name: "", email: "", phone: "", interest: "", message: "" }); }}>
                  Submit Enquiry
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-name">Red<span>Blue</span> Rolls</div>
            <p className="footer-tagline">The world's most exclusive Rolls-Royce acquisition service. Private. Precise. Perfection.</p>
          </div>
          {[
            { title: "Collection", links: ["All Models", "Phantom", "Ghost", "Cullinan", "Wraith", "Spectre"] },
            { title: "Company", links: ["Our Story", "Bespoke", "Certification", "Press", "Careers"] },
            { title: "Contact", links: ["Monaco Office", "London Office", "Private Enquiry", "Concierge", "FAQ"] },
          ].map(col => (
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              <ul className="footer-links">
                {col.links.map(link => <li key={link}><button className="footer-link" onClick={() => navigate(link === "Our Story" ? "about" : link === "Private Enquiry" ? "contact" : "collection")}>{link}</button></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© 2024 RedBlue Rolls. All rights reserved. Not affiliated with Rolls-Royce Motor Cars Ltd.</span>
          <span className="footer-copy">Monaco · London · Dubai · Singapore</span>
        </div>
      </footer>

      {/* CAR MODAL */}
      {selectedCar && (
        <div className="modal-backdrop" onClick={() => setSelectedCar(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <img className="modal-img" src={selectedCar.img} alt={selectedCar.name} />
            <div className="modal-body">
              <div className="modal-header">
                <div>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "3px", textTransform: "uppercase", color: "var(--gold)", marginBottom: 8 }}>
                    {selectedCar.year} · {selectedCar.category}
                  </div>
                  <div className="modal-title">{selectedCar.name}</div>
                </div>
                <button className="modal-close" onClick={() => setSelectedCar(null)}>✕</button>
              </div>
              <div className="modal-price">{selectedCar.price}</div>
              <p className="modal-desc">{selectedCar.description}</p>
              <div className="modal-specs">
                {Object.entries(selectedCar.specs).map(([k, v]) => (
                  <div className="spec-item" key={k}>
                    <span className="spec-val">{v}</span>
                    <span className="spec-key">{k}</span>
                  </div>
                ))}
              </div>
              <div className="modal-actions">
                <button className="btn-gold" style={{ flex: 1, padding: "14px" }} onClick={() => { setSelectedCar(null); navigate("contact"); showToast(`✓ Enquiry started for the ${selectedCar.name}`); }}>
                  Request Acquisition
                </button>
                <button className="btn-outline" style={{ flex: 1, padding: "14px" }} onClick={() => { showToast(`✓ ${selectedCar.name} saved to your wishlist`); }}>
                  Save to Wishlist
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AUTH MODAL */}
      {authModal && (
        <div className="modal-backdrop" onClick={() => setAuthModal(null)}>
          <div className="modal auth-modal" style={{ maxWidth: 460, padding: 48 }} onClick={e => e.stopPropagation()}>
            <button className="modal-close" style={{ marginLeft: "auto", display: "flex", marginBottom: 24 }} onClick={() => setAuthModal(null)}>✕</button>
            <div className="auth-title">{authModal === "login" ? "Welcome Back" : "Join the Registry"}</div>
            <p className="auth-sub">{authModal === "login" ? "Access your private collection and consultations." : "Create your private account for exclusive access."}</p>
            {authModal === "signup" && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="Your name" />
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="your@email.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="••••••••" />
            </div>
            <button className="btn-gold" style={{ width: "100%", padding: 14, marginTop: 8 }} onClick={() => { setAuthModal(null); showToast(authModal === "login" ? "✓ Welcome back" : "✓ Account created — welcome to RedBlue Rolls"); }}>
              {authModal === "login" ? "Sign In" : "Create Account"}
            </button>
            <div className="auth-switch">
              {authModal === "login" ? <>Don't have an account? <button onClick={() => setAuthModal("signup")}>Sign up</button></> : <>Already have an account? <button onClick={() => setAuthModal("login")}>Sign in</button></>}
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && <div className="toast"><span>RedBlue Rolls</span> — {toast}</div>}
    </>
  );
}
