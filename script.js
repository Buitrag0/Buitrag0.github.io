(function () {
  const styles = `/* =========================================================
   AB INDUSTRIAL — Sistema visual
   Paleta extraída del logo: navy #0E1D3A, azul #0046B8
   ========================================================= */

@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');

:root {
  --navy-950: #0a1424;
  --navy-900: #0e1d3a;
  --navy-800: #142a52;
  --blue-600: #0046b8;
  --blue-500: #1a5fd4;
  --blue-400: #4a86e8;
  --blue-100: #e8f0fd;
  --steel-100: #f4f6fa;
  --steel-200: #e6eaf1;
  --steel-300: #ccd4e0;
  --ink-900: #101826;
  --ink-600: #4a5568;
  --white: #ffffff;

  --font-display: 'Space Grotesk', 'Segoe UI', sans-serif;
  --font-body: 'Inter', 'Segoe UI', sans-serif;

  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 22px;

  --shadow-sm: 0 2px 8px rgba(14, 29, 58, 0.08);
  --shadow-md: 0 12px 32px rgba(14, 29, 58, 0.12);
  --shadow-lg: 0 24px 64px rgba(14, 29, 58, 0.18);

  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* -------------------- Base -------------------- */
* { box-sizing: border-box; }

html { min-height: 100%; }

body {
  font-family: var(--font-body);
  background-color: var(--steel-100);
  color: var(--ink-900);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-bottom: 0;
  -webkit-font-smoothing: antialiased;
}

main { flex: 1; }

h1, h2, h3, h4 {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--navy-900);
  letter-spacing: -0.01em;
}

p { color: var(--ink-600); line-height: 1.7; }

a { color: var(--blue-600); }

::selection { background: var(--blue-100); color: var(--navy-900); }

:focus-visible {
  outline: 3px solid var(--blue-400);
  outline-offset: 2px;
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}

/* Recurring dot-halftone motif taken from the logo mark */
.dot-pattern {
  background-image: radial-gradient(rgba(255, 255, 255, 0.16) 1.4px, transparent 1.6px);
  background-size: 20px 20px;
}

.dot-pattern-dark {
  background-image: radial-gradient(rgba(14, 29, 58, 0.08) 1.4px, transparent 1.6px);
  background-size: 20px 20px;
}

/* -------------------- Header / Nav -------------------- */
header.site-header {
  background: var(--white);
  border-bottom: 1px solid var(--steel-200);
  position: sticky;
  top: 0;
  z-index: 1000;
  padding: 0.85rem 0;
}

.header-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.brand img {
  height: 52px;
  width: auto;
  display: block;
}

nav.main-nav ul {
  list-style: none;
  display: flex;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
  flex-wrap: wrap;
}

nav.main-nav .nav-link {
  color: var(--navy-900) !important;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.92rem;
  padding: 0.55rem 0.9rem;
  border-radius: var(--radius-sm);
  position: relative;
  transition: color 0.25s var(--ease), background-color 0.25s var(--ease);
}

nav.main-nav .nav-link:hover,
nav.main-nav .nav-link:focus-visible {
  color: var(--blue-600) !important;
  background-color: var(--blue-100);
}

nav.main-nav .nav-link.active {
  color: var(--blue-600) !important;
}

/* -------------------- Hero -------------------- */
.hero {
  background: radial-gradient(120% 140% at 15% 0%, var(--navy-800) 0%, var(--navy-900) 45%, var(--navy-950) 100%);
  color: var(--white);
  position: relative;
  overflow: hidden;
  padding: 4.5rem 0 5rem;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.14) 1.4px, transparent 1.6px);
  background-size: 22px 22px;
  -webkit-mask-image: radial-gradient(ellipse 60% 90% at 80% 30%, #000 0%, transparent 75%);
  mask-image: radial-gradient(ellipse 60% 90% at 80% 30%, #000 0%, transparent 75%);
  pointer-events: none;
}

.hero-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 1.5rem;
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 3rem;
  align-items: center;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--blue-400);
  background: rgba(74, 134, 232, 0.12);
  border: 1px solid rgba(74, 134, 232, 0.3);
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  margin-bottom: 1.4rem;
}

.hero h1 {
  color: var(--white);
  font-size: clamp(2.1rem, 4vw, 3.2rem);
  line-height: 1.1;
  margin-bottom: 1.2rem;
}

.hero h1 span { color: var(--blue-400); }

.hero p.lead {
  color: rgba(255, 255, 255, 0.78);
  font-size: 1.08rem;
  max-width: 46ch;
  margin-bottom: 2rem;
}

.hero-cta { display: flex; gap: 0.9rem; flex-wrap: wrap; }

.hero-stats {
  display: flex;
  gap: 2rem;
  margin-top: 2.6rem;
  padding-top: 1.8rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}

.hero-stats .stat-num {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.6rem;
  color: var(--white);
  display: block;
}

.hero-stats .stat-label {
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.62);
}

/* Product showcase frame */
.hero-visual {
  position: relative;
}

.showcase-frame {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  backdrop-filter: blur(6px);
  box-shadow: var(--shadow-lg);
}

/* -------------------- Buttons -------------------- */
.btn {
  font-family: var(--font-display);
  font-weight: 600;
  border-radius: var(--radius-sm);
  padding: 0.75rem 1.5rem;
  transition: transform 0.2s var(--ease), box-shadow 0.2s var(--ease), background-color 0.2s var(--ease), color 0.2s var(--ease);
  border: none;
}

.btn-primary,
.btn-catalogo {
  background: var(--blue-600);
  border-color: var(--blue-600);
  color: var(--white);
  box-shadow: 0 8px 20px rgba(0, 70, 184, 0.28);
}

.btn-primary:hover,
.btn-catalogo:hover {
  background: var(--blue-500);
  border-color: var(--blue-500);
  color: var(--white);
  transform: translateY(-2px);
  box-shadow: 0 12px 26px rgba(0, 70, 184, 0.36);
}

.btn-outline-light-ab {
  background: transparent;
  border: 1.5px solid rgba(255, 255, 255, 0.4);
  color: var(--white);
}

.btn-outline-light-ab:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: var(--white);
  color: var(--white);
  transform: translateY(-2px);
}

.btn-success {
  background-color: #1fa15c;
  border-color: #1fa15c;
  font-family: var(--font-display);
  font-weight: 600;
}

.btn-success:hover {
  background-color: #17864b;
  border-color: #17864b;
}

/* -------------------- Sections -------------------- */
section { padding-top: 2rem; padding-bottom: 2rem; }

.section-label {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--blue-600);
  margin-bottom: 0.6rem;
  display: block;
}

.section-heading { max-width: 620px; margin: 0 auto 2.6rem; text-align: center; }

/* -------------------- Page hero (subpages) -------------------- */
.page-hero {
  background: radial-gradient(120% 160% at 20% 0%, var(--navy-800) 0%, var(--navy-900) 45%, var(--navy-950) 100%);
  color: var(--white);
  position: relative;
  overflow: hidden;
  padding: 3.4rem 0 3.6rem;
  text-align: center;
}

.page-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.14) 1.4px, transparent 1.6px);
  background-size: 22px 22px;
  pointer-events: none;
}

.page-hero-inner {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 1.5rem;
  position: relative;
  z-index: 1;
}

.page-hero h1 {
  color: var(--white);
  font-size: clamp(1.9rem, 3.6vw, 2.7rem);
  margin-bottom: 0.7rem;
}

.page-hero p {
  color: rgba(255, 255, 255, 0.78);
  margin: 0 auto;
  max-width: 56ch;
}

/* -------------------- Product price badge -------------------- */
.price-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.85rem;
  color: var(--blue-600);
  background: var(--blue-100);
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  margin-bottom: 0.9rem;
}

/* -------------------- Category divider -------------------- */
.category-heading {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 3rem 0 2rem;
}

.category-heading h2 {
  margin: 0;
  white-space: nowrap;
  font-size: 1.5rem;
}

.category-heading::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--steel-300);
}

.category-heading:first-of-type { margin-top: 0.5rem; }

/* -------------------- Service rows (servicios.html) -------------------- */
.service-row {
  background: var(--white);
  border: 1px solid var(--steel-200);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  padding: 2.4rem;
  margin-bottom: 2rem;
  transition: box-shadow 0.25s var(--ease);
}

.service-row:hover { box-shadow: var(--shadow-md); }

.service-icon {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  background: var(--blue-100);
  color: var(--blue-600);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.1rem;
}

.service-icon svg { width: 28px; height: 28px; }

.service-row img {
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

/* -------------------- Trust / feature strip -------------------- */
.trust-strip {
  background: var(--white);
  margin-top: -2.6rem;
  position: relative;
  z-index: 2;
}

.trust-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.1rem;
}

.trust-grid-3 { grid-template-columns: repeat(3, 1fr); }

.trust-icon i { font-size: 1.4rem; }

a.trust-card { color: inherit; }
a.trust-card:hover { color: inherit; }
a.trust-card p { word-break: break-word; }

.trust-card {
  background: var(--white);
  border: 1px solid var(--steel-200);
  border-radius: var(--radius-md);
  padding: 1.5rem 1.4rem;
  box-shadow: var(--shadow-sm);
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease), border-color 0.25s var(--ease);
}

.trust-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--blue-100);
}

.trust-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--blue-100);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  color: var(--blue-600);
}

.trust-icon svg { width: 24px; height: 24px; }

.trust-card h3 {
  font-size: 1rem;
  margin-bottom: 0.4rem;
}

.trust-card p { font-size: 0.9rem; margin: 0; }

/* -------------------- Carousel -------------------- */
.carousel-frame {
  background: var(--white);
  border: 1px solid var(--steel-200);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: 1.5rem;
}

.carousel-inner img {
  width: 100%;
  max-width: 420px;
  height: 380px;
  object-fit: contain;
  margin: 0 auto;
  display: block;
}

.carousel-control-prev-icon,
.carousel-control-next-icon {
  background-image: none;
  background-color: transparent;
}

.carousel-control-prev-icon::after,
.carousel-control-next-icon::after { content: ''; }

.carousel-control-prev-icon,
.carousel-control-next-icon {
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 50%;
  background-color: var(--navy-900);
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' d='M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z'/%3E%3C/svg%3E") center/40% no-repeat;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' d='M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z'/%3E%3C/svg%3E") center/40% no-repeat;
}

.carousel-control-next-icon {
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' d='M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z'/%3E%3C/svg%3E") center/40% no-repeat;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' d='M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z'/%3E%3C/svg%3E") center/40% no-repeat;
}

.carousel-control-prev,
.carousel-control-next { width: 6%; opacity: 1; }

/* -------------------- CTA banner -------------------- */
.cta-banner {
  background: linear-gradient(120deg, var(--navy-900) 0%, var(--blue-600) 130%);
  border-radius: var(--radius-lg);
  color: var(--white);
  padding: 3rem 2.5rem;
  position: relative;
  overflow: hidden;
  text-align: center;
}

.cta-banner::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.14) 1.4px, transparent 1.6px);
  background-size: 20px 20px;
  opacity: 0.7;
}

.cta-banner > * { position: relative; z-index: 1; }

.cta-banner h2 { color: var(--white); }
.cta-banner p { color: rgba(255, 255, 255, 0.82); }

/* -------------------- Cards (catalogo/servicios) -------------------- */
.caja-sombreada {
  background: var(--white);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--steel-200);
  border-radius: var(--radius-md);
  padding: 2rem;
  margin-bottom: 2rem;
  transition: box-shadow 0.25s var(--ease), transform 0.25s var(--ease);
}

.caja-sombreada:hover { box-shadow: var(--shadow-md); }

.card-img-top {
  width: 100%;
  height: 200px;
  object-fit: contain;
  background: var(--steel-100);
}

.card {
  border: 1px solid var(--steel-200);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}

.card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }

.card-body { padding: 1.4rem; }

.card-title {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--navy-900);
  font-size: 1.05rem;
}

.video-sombra {
  box-shadow: none;
  border-radius: 0;
  background: none;
  padding: 0;
}

.video-sombra video {
  display: block;
  width: 100%;
  height: 100%;
  box-shadow: var(--shadow-lg);
  border-radius: var(--radius-md);
  background: var(--white);
}

/* -------------------- Contact -------------------- */
#contacto {
  background: var(--navy-900);
  color: var(--white);
}

.contacto-container {
  max-width: 520px;
  margin: 40px auto;
  background: var(--white);
  color: var(--ink-900);
  padding: 2.4rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.form-group { margin-bottom: 1.1rem; }

label {
  display: block;
  margin-bottom: 0.4rem;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--navy-900);
}

form .form-control,
form .form-select,
input,
textarea {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--steel-300);
  font-family: var(--font-body);
  transition: border-color 0.2s var(--ease), box-shadow 0.2s var(--ease);
}

form .form-control:focus,
input:focus,
textarea:focus {
  border-color: var(--blue-500);
  box-shadow: 0 0 0 3px var(--blue-100);
  outline: none;
}

button {
  background: var(--blue-600);
  color: var(--white);
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-family: var(--font-display);
  font-weight: 600;
  transition: background-color 0.2s var(--ease), transform 0.2s var(--ease);
}

button:hover { background: var(--blue-500); transform: translateY(-2px); }

.redes a .bi-facebook { color: var(--blue-600); }
.redes a .bi-instagram { color: #e4405f; }
.redes a .bi-envelope { color: #ea4335; }
.redes a .bi-whatsapp { color: #25d366; }

.redes a {
  font-size: 1.8rem;
  margin: 0 10px;
  text-decoration: none;
  transition: transform 0.2s var(--ease), opacity 0.2s var(--ease);
  display: inline-block;
}

.redes a:hover { opacity: 0.75; transform: translateY(-2px); }

/* -------------------- Footer -------------------- */
footer.site-footer {
  width: 100%;
  background: var(--navy-950);
  color: rgba(255, 255, 255, 0.82);
  padding: 2.6rem 0 1.4rem;
  text-align: center;
  position: relative;
  overflow: hidden;
}

footer.site-footer::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1.4px, transparent 1.6px);
  background-size: 22px 22px;
  pointer-events: none;
}

.footer-inner { position: relative; z-index: 1; max-width: 900px; margin: 0 auto; padding: 0 1.5rem; }

.footer-logo { height: 40px; margin-bottom: 1.1rem; opacity: 0.95; }

footer.site-footer p { color: rgba(255, 255, 255, 0.72); margin-bottom: 0.6rem; font-size: 0.92rem; }

footer.site-footer a { color: var(--white); text-decoration: none; font-weight: 500; }
footer.site-footer a:hover { color: var(--blue-400); }

.footer-social { display: flex; justify-content: center; gap: 1rem; margin: 1rem 0 1.3rem; }

.footer-social a {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s var(--ease), transform 0.2s var(--ease);
}

.footer-social a:hover { background: var(--blue-600); transform: translateY(-3px); }

.footer-divider {
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  margin: 1.4rem 0;
}

.footer-fine { font-size: 0.78rem; color: rgba(255, 255, 255, 0.45) !important; }

/* -------------------- Responsive -------------------- */
@media (max-width: 991px) {
  .hero-inner { grid-template-columns: 1fr; }
  .hero-visual { order: -1; }
  .trust-grid, .trust-grid-3 { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 767px) {
  .header-inner { justify-content: center; text-align: center; }
  nav.main-nav ul { justify-content: center; }
  .hero { padding: 3rem 0 3.5rem; text-align: center; }
  .hero p.lead { margin-left: auto; margin-right: auto; }
  .hero-cta { justify-content: center; }
  .hero-stats { justify-content: center; flex-wrap: wrap; }
  .trust-grid, .trust-grid-3 { grid-template-columns: 1fr; }
  .trust-strip { margin-top: -1.6rem; }
  .cta-banner { padding: 2.2rem 1.4rem; }
}
`;

  const styleEl = document.createElement('style');
  styleEl.type = 'text/css';
  styleEl.appendChild(document.createTextNode(styles));

  const appendStyle = () => {
    if (document.head) {
      document.head.appendChild(styleEl);
    }
  };

  if (document.head) {
    appendStyle();
  } else {
    document.addEventListener('DOMContentLoaded', appendStyle);
  }
})();
