/* ============================================================
   RAÍZES QUE ALIMENTAM — Agricultura Familiar | Agrinho 2026
   script.js — Interatividade e Animações
   ============================================================ */

'use strict';

/* ============================================================
   1. MENU MOBILE (HAMBÚRGUER)
   ============================================================ */
const navToggle = document.getElementById('navToggle');
const nav       = document.getElementById('nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);

    // Anima as barras do ícone hambúrguer
    const spans = navToggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  });

  // Fecha o menu ao clicar em um link
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    });
  });

  // Fecha ao clicar fora do menu
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
      nav.classList.remove('open');
    }
  });
}

/* ============================================================
   2. HEADER — SOMBRA AO ROLAR E LINK ATIVO
   ============================================================ */
const header   = document.getElementById('header');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

function onScroll() {
  // Sombra no header
  if (window.scrollY > 20) {
    header?.classList.add('scrolled');
  } else {
    header?.classList.remove('scrolled');
  }

  // Link ativo na navegação
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop    = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });

  // Botão voltar ao topo
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
}

window.addEventListener('scroll', onScroll, { passive: true });

/* ============================================================
   3. BOTÃO VOLTAR AO TOPO
   ============================================================ */
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   4. ANIMAÇÃO DE CONTADORES (HERO)
   ============================================================ */
function animateCounter(el, target, duration = 1800) {
  const isFloat  = String(target).includes('.');
  const start    = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Easing: ease-out cubic
    const ease     = 1 - Math.pow(1 - progress, 3);
    const current  = start + (target - start) * ease;

    el.textContent = isFloat
      ? current.toFixed(1)
      : Math.floor(current).toString();

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = isFloat ? target.toFixed(1) : target.toString();
  }

  requestAnimationFrame(update);
}

// Contadores do Hero (disparam ao carregar)
window.addEventListener('load', () => {
  document.querySelectorAll('.stat-number[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    setTimeout(() => animateCounter(el, target, 2000), 800);
  });
});

/* ============================================================
   5. INTERSECTION OBSERVER — REVEAL E CONTADORES
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Atraso escalonado para cards em grade
      const delay = i * 80;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Contadores da seção "Números"
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el     = entry.target;
      const target = parseFloat(el.dataset.target);
      animateCounter(el, target, 1600);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter[data-target]').forEach(el => counterObserver.observe(el));

/* ============================================================
   6. BARRAS DE PROGRESSO DA TABELA
   ============================================================ */
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.progress-fill').forEach(bar => {
        const width = bar.style.getPropertyValue('--w') || bar.getAttribute('style').match(/--w:\s*([^;]+)/)?.[1];
        bar.style.setProperty('--w', width || '0%');
      });
      progressObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.table-wrapper').forEach(el => progressObserver.observe(el));

/* ============================================================
   7. QUIZ INTERATIVO
   ============================================================ */
const quizData = [
  {
    question: 'Qual lei federal define e regulamenta a Agricultura Familiar no Brasil?',
    options: [
      'Lei nº 8.629/1993',
      'Lei nº 11.326/2006',
      'Lei nº 9.985/2000',
      'Lei nº 12.512/2011'
    ],
    correct: 1,
    explanation: 'A Lei Federal nº 11.326/2006 estabelece as diretrizes para a Política Nacional da Agricultura Familiar, definindo critérios como área máxima de 4 módulos fiscais e uso predominante de mão de obra familiar.'
  },
  {
    question: 'Qual percentual dos alimentos consumidos pelos brasileiros é produzido pela agricultura familiar?',
    options: [
      'Cerca de 30%',
      'Cerca de 50%',
      'Cerca de 70%',
      'Cerca de 90%'
    ],
    correct: 2,
    explanation: 'A agricultura familiar é responsável por cerca de 70% dos alimentos que chegam à mesa dos brasileiros, incluindo feijão, mandioca, leite, hortaliças e frutas.'
  },
  {
    question: 'O que significa a sigla PRONAF?',
    options: [
      'Programa Nacional de Alimentos Frescos',
      'Programa Nacional de Fortalecimento da Agricultura Familiar',
      'Projeto Nacional de Apoio ao Agricultor Familiar',
      'Plano Nacional de Organização da Agricultura Familiar'
    ],
    correct: 1,
    explanation: 'O PRONAF (Programa Nacional de Fortalecimento da Agricultura Familiar) é o principal programa de crédito rural para agricultores familiares, com recursos recordes de R$ 78,2 bilhões no Plano Safra 2025/2026.'
  },
  {
    question: 'Qual é a porcentagem dos empreendimentos rurais do Paraná que são de agricultura familiar?',
    options: [
      '45%',
      '60%',
      '75%',
      '90%'
    ],
    correct: 2,
    explanation: 'Segundo o Censo Agropecuário do IBGE (2017), 75% dos empreendimentos rurais do Paraná são de agricultura familiar, tornando o estado um dos maiores exemplos nacionais desse modelo de produção.'
  },
  {
    question: 'O que é agroecologia?',
    options: [
      'Um tipo de agrotóxico natural usado na agricultura',
      'Uma ciência que aplica conceitos ecológicos à agricultura, buscando sistemas sustentáveis sem agrotóxicos',
      'Um programa governamental de crédito para agricultores orgânicos',
      'Uma técnica de irrigação por gotejamento usada em hortas'
    ],
    correct: 1,
    explanation: 'A agroecologia é uma ciência que integra princípios ecológicos à agricultura, eliminando agrotóxicos e fertilizantes sintéticos. O PRONAF Agroecologia financia essa transição com juros de apenas 0,5% ao ano.'
  }
];

let currentQuestion = 0;
let score           = 0;
let answered        = false;

const quizContainer = document.getElementById('quizContainer');
const quizResult    = document.getElementById('quizResult');
const quizQuestion  = document.getElementById('quizQuestion');
const quizOptions   = document.getElementById('quizOptions');
const quizFeedback  = document.getElementById('quizFeedback');
const quizNext      = document.getElementById('quizNext');
const quizCounter   = document.getElementById('quizCounter');
const quizProgress  = document.getElementById('quizProgress');
const quizRestart   = document.getElementById('quizRestart');

function loadQuestion() {
  if (!quizQuestion) return;

  answered = false;
  const q  = quizData[currentQuestion];

  // Progresso
  const progress = ((currentQuestion) / quizData.length) * 100;
  quizProgress.style.width = `${progress}%`;
  quizCounter.textContent  = `Pergunta ${currentQuestion + 1} de ${quizData.length}`;

  // Pergunta
  quizQuestion.textContent = q.question;

  // Opções
  quizOptions.innerHTML = '';
  q.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className   = 'quiz-option';
    btn.textContent = option;
    btn.addEventListener('click', () => selectOption(index));
    quizOptions.appendChild(btn);
  });

  // Limpa feedback
  quizFeedback.className   = 'quiz__feedback';
  quizFeedback.textContent = '';
  if (quizNext) quizNext.style.display = 'none';
}

function selectOption(selectedIndex) {
  if (answered) return;
  answered = true;

  const q       = quizData[currentQuestion];
  const options = quizOptions.querySelectorAll('.quiz-option');

  options.forEach(btn => btn.disabled = true);

  if (selectedIndex === q.correct) {
    options[selectedIndex].classList.add('correct');
    quizFeedback.className   = 'quiz__feedback show correct-fb';
    quizFeedback.textContent = `✅ Correto! ${q.explanation}`;
    score++;
  } else {
    options[selectedIndex].classList.add('wrong');
    options[q.correct].classList.add('correct');
    quizFeedback.className   = 'quiz__feedback show wrong-fb';
    quizFeedback.textContent = `❌ Incorreto. ${q.explanation}`;
  }

  if (quizNext) {
    quizNext.style.display = 'flex';
    quizNext.textContent   = currentQuestion < quizData.length - 1
      ? 'Próxima pergunta →'
      : 'Ver resultado 🏆';
  }
}

function showResult() {
  if (quizContainer) quizContainer.style.display = 'none';
  if (quizResult)    quizResult.style.display    = 'block';

  const percent = (score / quizData.length) * 100;
  let emoji, title, desc;

  if (percent === 100) {
    emoji = '🏆'; title = 'Perfeito! Você é um especialista!';
    desc  = 'Parabéns! Você acertou todas as perguntas e demonstra um excelente conhecimento sobre a agricultura familiar no Brasil.';
  } else if (percent >= 80) {
    emoji = '🌟'; title = 'Muito bem! Quase perfeito!';
    desc  = 'Ótimo desempenho! Você conhece muito bem o tema da agricultura familiar. Continue aprendendo!';
  } else if (percent >= 60) {
    emoji = '🌱'; title = 'Bom trabalho! Continue aprendendo!';
    desc  = 'Você tem um bom conhecimento sobre o tema. Explore mais o conteúdo do site para aprender ainda mais!';
  } else if (percent >= 40) {
    emoji = '📚'; title = 'Continue estudando!';
    desc  = 'Você está no caminho certo! Releia o conteúdo do site e tente novamente para melhorar seu desempenho.';
  } else {
    emoji = '🌾'; title = 'Hora de explorar o conteúdo!';
    desc  = 'Não desanime! Leia com atenção o conteúdo do site e tente o quiz novamente. Você vai se surpreender!';
  }

  document.getElementById('resultEmoji').textContent = emoji;
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultDesc').textContent  = desc;
  document.getElementById('resultScore').textContent = `${score} / ${quizData.length}`;

  // Barra de progresso final
  quizProgress.style.width = '100%';
}

if (quizNext) {
  quizNext.addEventListener('click', () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      loadQuestion();
    } else {
      showResult();
    }
  });
}

if (quizRestart) {
  quizRestart.addEventListener('click', () => {
    currentQuestion = 0;
    score           = 0;
    if (quizContainer) quizContainer.style.display = 'block';
    if (quizResult)    quizResult.style.display    = 'none';
    loadQuestion();
  });
}

// Inicia o quiz
if (quizQuestion) loadQuestion();

/* ============================================================
   8. SMOOTH SCROLL PARA LINKS DE ÂNCORA
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 68;
      const targetTop    = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  });
});

/* ============================================================
   9. GALERIA — LIGHTBOX SIMPLES
   ============================================================ */
function createLightbox() {
  const overlay = document.createElement('div');
  overlay.id    = 'lightbox';
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    background: rgba(0,0,0,.92);
    display: flex; align-items: center; justify-content: center;
    opacity: 0; transition: opacity .3s ease;
    cursor: pointer;
  `;

  const content = document.createElement('div');
  content.style.cssText = `
    text-align: center; padding: 2rem;
    transform: scale(.9); transition: transform .3s ease;
  `;

  const emoji = document.createElement('div');
  emoji.style.cssText = 'font-size: 8rem; margin-bottom: 1.5rem;';

  const caption = document.createElement('p');
  caption.style.cssText = `
    color: rgba(255,255,255,.85); font-size: 1.1rem;
    max-width: 500px; line-height: 1.5;
    font-family: 'Inter', sans-serif;
  `;

  const closeHint = document.createElement('p');
  closeHint.style.cssText = 'color: rgba(255,255,255,.4); font-size: .85rem; margin-top: 1rem;';
  closeHint.textContent   = 'Clique em qualquer lugar para fechar';

  content.appendChild(emoji);
  content.appendChild(caption);
  content.appendChild(closeHint);
  overlay.appendChild(content);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', () => {
    overlay.style.opacity = '0';
    content.style.transform = 'scale(.9)';
    setTimeout(() => overlay.style.display = 'none', 300);
  });

  return { overlay, content, emoji, caption };
}

const lightbox = createLightbox();

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const emojiEl   = item.querySelector('.gallery-emoji');
    const captionEl = item.querySelector('.gallery-overlay p');

    if (emojiEl && captionEl) {
      lightbox.emoji.textContent   = emojiEl.textContent;
      lightbox.caption.textContent = captionEl.textContent;
      lightbox.overlay.style.display = 'flex';
      lightbox.content.style.transform = 'scale(.9)';

      requestAnimationFrame(() => {
        lightbox.overlay.style.opacity = '1';
        lightbox.content.style.transform = 'scale(1)';
      });
    }
  });
});

// Fecha lightbox com ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.overlay.style.display === 'flex') {
    lightbox.overlay.style.opacity = '0';
    setTimeout(() => lightbox.overlay.style.display = 'none', 300);
  }
});

/* ============================================================
   10. TOOLTIP NOS CARDS DE ESTATÍSTICAS
   ============================================================ */
function addTooltip(el, text) {
  el.setAttribute('title', text);
  el.style.cursor = 'help';
}

// Adiciona tooltips informativos aos cards de estatísticas
const statCards = document.querySelectorAll('.stat-card');
const tooltips  = [
  'Fonte: CONTAG / Insper Agro, 2025',
  'Fonte: MDA — Ministério do Desenvolvimento Agrário, 2024',
  'Fonte: IBGE — Censo Agropecuário 2017',
  'Fonte: Embrapa — Tema Agricultura Familiar',
  'Fonte: IBGE — Censo Agropecuário 2017',
  'Fonte: CONTAG — Anuário Estatístico 2024'
];
statCards.forEach((card, i) => {
  if (tooltips[i]) addTooltip(card, tooltips[i]);
});

/* ============================================================
   11. ANIMAÇÃO DE DIGITAÇÃO NO HERO (BADGE)
   ============================================================ */
function typewriterEffect(el, text, speed = 60) {
  el.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(timer);
  }, speed);
}

window.addEventListener('load', () => {
  const badge = document.querySelector('.hero__badge');
  if (badge) {
    const originalText = badge.textContent;
    setTimeout(() => typewriterEffect(badge, originalText, 40), 300);
  }
});

/* ============================================================
   12. DESTAQUE DE SEÇÃO AO PASSAR O MOUSE (TAGS)
   ============================================================ */
document.querySelectorAll('.tag').forEach(tag => {
  tag.addEventListener('mouseenter', function () {
    this.style.transform = 'scale(1.08) rotate(-1deg)';
  });
  tag.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});

/* ============================================================
   13. INDICADOR DE PROGRESSO DE LEITURA
   ============================================================ */
function createReadingProgress() {
  const bar = document.createElement('div');
  bar.id    = 'readingProgress';
  bar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 3px; width: 0%;
    background: linear-gradient(90deg, #4a7c2f, #7ab648, #f5c842);
    z-index: 9999; transition: width .1s linear;
    border-radius: 0 2px 2px 0;
  `;
  document.body.prepend(bar);
  return bar;
}

const readingBar = createReadingProgress();

window.addEventListener('scroll', () => {
  const scrollTop    = window.scrollY;
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  readingBar.style.width = `${Math.min(scrollPercent, 100)}%`;
}, { passive: true });

/* ============================================================
   14. EASTER EGG — KONAMI CODE 🌱
   ============================================================ */
const konamiCode = [
  'ArrowUp','ArrowUp','ArrowDown','ArrowDown',
  'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
  'b','a'
];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
  if (e.key === konamiCode[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konamiCode.length) {
      konamiIndex = 0;
      showEasterEgg();
    }
  } else {
    konamiIndex = 0;
  }
});

function showEasterEgg() {
  const msg = document.createElement('div');
  msg.style.cssText = `
    position: fixed; top: 50%; left: 50%;
    transform: translate(-50%, -50%) scale(0);
    background: linear-gradient(135deg, #2d5016, #4a7c2f);
    color: white; padding: 2rem 3rem;
    border-radius: 24px; z-index: 99999;
    text-align: center; font-family: 'Playfair Display', serif;
    font-size: 1.5rem; box-shadow: 0 20px 60px rgba(0,0,0,.4);
    transition: transform .4s cubic-bezier(.34,1.56,.64,1);
  `;
  msg.innerHTML = '🌱 Você encontrou o segredo!<br><small style="font-family:Inter;font-size:.9rem;opacity:.8">A terra agradece quem a conhece.</small>';
  document.body.appendChild(msg);

  requestAnimationFrame(() => {
    msg.style.transform = 'translate(-50%, -50%) scale(1)';
  });

  setTimeout(() => {
    msg.style.transform = 'translate(-50%, -50%) scale(0)';
    setTimeout(() => msg.remove(), 400);
  }, 3000);
}

/* ============================================================
   15. INICIALIZAÇÃO GERAL
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Garante que o scroll inicial seja processado
  onScroll();

  // Adiciona classe de carregamento concluído
  document.body.classList.add('loaded');

  console.log('%c🌱 Raízes que Alimentam — Agrinho 2026', 'color: #4a7c2f; font-size: 1.2rem; font-weight: bold;');
  console.log('%cSite sobre Agricultura Familiar | 1º Ano do Ensino Médio', 'color: #7ab648; font-size: .9rem;');
});
