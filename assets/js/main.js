/**
 * Arcana NFT — Módulo JavaScript Principal
 *
 * Arquitetura: Module Pattern com separação clara de responsabilidades.
 * Cada funcionalidade é encapsulada em seu próprio objeto literal com
 * um método `init()` como ponto de entrada, mantendo o escopo global limpo.
 */

'use strict';

/* ============================================================
   CONSTANTES
   ============================================================ */
const SELECTORS = {
  nav:             '.nav',
  navHamburger:    '.nav__hamburger',
  navMobile:       '.nav__mobile',
  canvas:          '#particles-canvas',
  revealElements:  '.reveal',
  counterElements: '[data-counter]',
  nftCards:        '.nft-card',
};

const BREAKPOINTS = {
  mobile:  480,
  tablet:  768,
  desktop: 1024,
};


/* ============================================================
   MÓDULO DE PARTÍCULAS
   Desenha partículas flutuantes animadas no canvas de fundo.
   ============================================================ */
const ParticlesModule = {
  canvas:  null,
  ctx:     null,
  particles: [],
  animationId: null,

  PARTICLE_COUNT: 80,
  COLORS: [
    'rgba(224, 64, 251, 0.6)',
    'rgba(0, 229, 255, 0.5)',
    'rgba(124, 77, 255, 0.55)',
    'rgba(247, 183, 49, 0.45)',
  ],

  /**
   * Cria uma única partícula com propriedades aleatórias.
   * @returns {Object} Objeto de dados da partícula
   */
  createParticle() {
    return {
      x:       Math.random() * this.canvas.width,
      y:       Math.random() * this.canvas.height,
      radius:  Math.random() * 2.5 + 0.5,
      color:   this.COLORS[Math.floor(Math.random() * this.COLORS.length)],
      speedX:  (Math.random() - 0.5) * 0.6,
      speedY:  (Math.random() - 0.5) * 0.6,
      opacity: Math.random() * 0.7 + 0.3,
    };
  },

  /** Ajusta o tamanho do canvas para corresponder ao viewport. */
  resizeCanvas() {
    if (!this.canvas) return;
    this.canvas.width  = window.innerWidth;
    this.canvas.height = window.innerHeight;
  },

  /**
   * Atualiza e desenha todas as partículas a cada frame de animação.
   * Redireciona as partículas ao atingir as bordas do viewport.
   */
  animate() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach((particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      // Reinicia a posição ao ultrapassar as bordas
      if (particle.x < 0)                    particle.x = this.canvas.width;
      if (particle.x > this.canvas.width)    particle.x = 0;
      if (particle.y < 0)                    particle.y = this.canvas.height;
      if (particle.y > this.canvas.height)   particle.y = 0;

      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = particle.color;
      this.ctx.globalAlpha = particle.opacity;
      this.ctx.fill();
    });

    this.ctx.globalAlpha = 1;
    this.animationId = requestAnimationFrame(() => this.animate());
  },

  /** Inicializa o canvas de partículas e inicia a animação. */
  init() {
    this.canvas = document.querySelector(SELECTORS.canvas);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.resizeCanvas();

    this.particles = Array.from(
      { length: this.PARTICLE_COUNT },
      () => this.createParticle()
    );

    window.addEventListener('resize', () => this.resizeCanvas());
    this.animate();
  },
};


/* ============================================================
   MÓDULO DE NAVEGAÇÃO
   Gerencia o estilo da nav baseado em scroll e o menu mobile.
   ============================================================ */
const NavigationModule = {
  navEl:         null,
  hamburgerEl:   null,
  mobileMenuEl:  null,
  isMenuOpen:    false,

  SCROLL_THRESHOLD: 50,

  /** Aplica ou remove o estilo de rolagem da barra de navegação. */
  handleScroll() {
    const isScrolled = window.scrollY > this.SCROLL_THRESHOLD;
    this.navEl.classList.toggle('is-scrolled', isScrolled);
  },

  /** Alterna o menu mobile entre aberto e fechado. */
  toggleMobileMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    this.hamburgerEl.classList.toggle('is-open', this.isMenuOpen);
    this.mobileMenuEl.classList.toggle('is-open', this.isMenuOpen);
    document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
  },

  /** Fecha o menu mobile (usado ao clicar em link ou redimensionar tela). */
  closeMobileMenu() {
    this.isMenuOpen = false;
    this.hamburgerEl.classList.remove('is-open');
    this.mobileMenuEl.classList.remove('is-open');
    document.body.style.overflow = '';
  },

  init() {
    this.navEl        = document.querySelector(SELECTORS.nav);
    this.hamburgerEl  = document.querySelector(SELECTORS.navHamburger);
    this.mobileMenuEl = document.querySelector(SELECTORS.navMobile);

    if (!this.navEl) return;

    window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
    this.handleScroll(); // Executa uma vez ao carregar a página

    if (this.hamburgerEl && this.mobileMenuEl) {
      this.hamburgerEl.addEventListener('click', () => this.toggleMobileMenu());

      // Fecha o menu ao clicar em um link do menu mobile
      this.mobileMenuEl
        .querySelectorAll('a')
        .forEach((link) => link.addEventListener('click', () => this.closeMobileMenu()));

      // Fecha ao redimensionar acima do breakpoint de tablet
      window.addEventListener('resize', () => {
        if (window.innerWidth > BREAKPOINTS.tablet) this.closeMobileMenu();
      });
    }
  },
};


/* ============================================================
   MÓDULO DE SCROLL REVEAL
   Usa IntersectionObserver para animar elementos ao entrar no viewport.
   ============================================================ */
const ScrollRevealModule = {
  observerOptions: {
    root:       null,
    rootMargin: '0px 0px -80px 0px',
    threshold:  0.1,
  },

  /**
   * Callback disparado quando elementos observados entram ou saem do viewport.
   * @param {IntersectionObserverEntry[]} entries
   * @param {IntersectionObserver} observer
   */
  handleIntersection(entries, observer) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Anima apenas uma vez
      }
    });
  },

  init() {
    const elements = document.querySelectorAll(SELECTORS.revealElements);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => this.handleIntersection(entries, obs),
      this.observerOptions
    );

    elements.forEach((el) => observer.observe(el));
  },
};


/* ============================================================
   MÓDULO DE CONTADORES
   Anima contadores numéricos ao entrar no viewport via scroll.
   ============================================================ */
const CounterModule = {
  ANIMATION_DURATION_MS: 2000,

  /**
   * Aplica uma curva de easing ease-out cúbico a um valor entre 0 e 1.
   * @param {number} t - Progresso de 0 a 1
   * @returns {number} Valor com easing aplicado
   */
  easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  },

  /**
   * Formata um número com sufixo e prefixo opcionais (K, M, $, +).
   * @param {number} value        - Valor animado atual
   * @param {string} suffix       - Sufixo, ex.: "M+", "+"
   * @param {boolean} hasPrefix   - Se o valor possui prefixo "$"
   * @returns {string} String formatada para exibição
   */
  formatValue(value, suffix, hasPrefix) {
    const rounded = Math.floor(value);
    const prefix = hasPrefix ? '$' : '';
    return `${prefix}${rounded}${suffix}`;
  },

  /**
   * Executa a animação de contagem para um único elemento.
   * @param {HTMLElement} el
   */
  animateCounter(el) {
    const rawTarget = el.dataset.counter;      // ex.: "115", "4.8", "200"
    const suffix    = el.dataset.suffix || ''; // ex.: "M+", "+", ""
    const hasPrefix = el.dataset.prefix === 'true';

    const targetValue = parseFloat(rawTarget);
    const startTime   = performance.now();

    const step = (currentTime) => {
      const elapsed  = currentTime - startTime;
      const progress = Math.min(elapsed / this.ANIMATION_DURATION_MS, 1);
      const eased    = this.easeOutCubic(progress);
      const current  = eased * targetValue;

      el.textContent = this.formatValue(current, suffix, hasPrefix);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = this.formatValue(targetValue, suffix, hasPrefix);
      }
    };

    requestAnimationFrame(step);
  },

  init() {
    const counterElements = document.querySelectorAll(SELECTORS.counterElements);
    if (!counterElements.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counterElements.forEach((el) => observer.observe(el));
  },
};


/* ============================================================
   MÓDULO DE CARDS NFT
   Aplica efeito de inclinação 3D ao passar o mouse nos cards (desktop).
   ============================================================ */
const NFTCardModule = {
  TILT_INTENSITY: 12,
  GLOW_INTENSITY: 20,

  /**
   * Gerencia o movimento do mouse sobre um card NFT para aplicar inclinação 3D.
   * @param {MouseEvent} event
   * @param {HTMLElement} card
   */
  handleMouseMove(event, card) {
    const rect   = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top  + rect.height / 2;

    const mouseX = event.clientX - centerX;
    const mouseY = event.clientY - centerY;

    const rotateX = -(mouseY / (rect.height / 2)) * this.TILT_INTENSITY;
    const rotateY =  (mouseX / (rect.width  / 2)) * this.TILT_INTENSITY;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-8px)
    `;
  },

  /** Restaura o transform do card ao tirar o mouse. */
  handleMouseLeave(card) {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
    setTimeout(() => { card.style.transition = ''; }, 400);
  },

  init() {
    // Aplica o tilt apenas em dispositivos com mouse (não touch)
    const isTouchDevice = window.matchMedia('(hover: none)').matches;
    if (isTouchDevice) return;

    const cards = document.querySelectorAll(SELECTORS.nftCards);
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => this.handleMouseMove(e, card));
      card.addEventListener('mouseleave', () => this.handleMouseLeave(card));
    });
  },
};


/* ============================================================
   PONTO DE ENTRADA DA APLICAÇÃO
   Inicializa todos os módulos após o DOM estar pronto.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  ParticlesModule.init();
  NavigationModule.init();
  ScrollRevealModule.init();
  CounterModule.init();
  NFTCardModule.init();

  console.info('[Arcana NFT] Todos os módulos inicializados com sucesso.');
});