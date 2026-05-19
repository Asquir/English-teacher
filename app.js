// ============================================================
// KTUIN ENGLISH TEACHER — Main App
// ============================================================

"use strict";

// ── State ────────────────────────────────────────────────
const STATE = {
  xp:            parseInt(localStorage.getItem('kt_xp')     || '0'),
  streak:        parseInt(localStorage.getItem('kt_streak') || '0'),
  lastDate:      localStorage.getItem('kt_date') || '',
  completed:     JSON.parse(localStorage.getItem('kt_completed') || '{}'),
  currentScreen: 'home',
  currentLevel:  null,
  currentModule: null,
  quizState:     null,
  rpState:       null,
};

// ── Persistence ──────────────────────────────────────────
function save() {
  localStorage.setItem('kt_xp',        STATE.xp);
  localStorage.setItem('kt_streak',    STATE.streak);
  localStorage.setItem('kt_date',      STATE.lastDate);
  localStorage.setItem('kt_completed', JSON.stringify(STATE.completed));
}

function markComplete(key, xpAmount) {
  if (!STATE.completed[key]) {
    STATE.completed[key] = true;
    addXP(xpAmount);
  }
  save();
}

function isComplete(key) { return !!STATE.completed[key]; }

function addXP(amount) {
  const oldLevel = currentUnlockedLevel();
  STATE.xp += amount;
  save();
  updateTopBar();
  const newLevel = currentUnlockedLevel();
  if (newLevel > oldLevel) {
    setTimeout(() => showUnlockOverlay(newLevel), 600);
  }
}

function currentUnlockedLevel() {
  const levels = APP_DATA.levels;
  let unlocked = 1;
  for (const lv of levels) {
    if (STATE.xp >= lv.xpRequired) unlocked = lv.id;
  }
  return unlocked;
}

function isLevelUnlocked(lvId) {
  return STATE.xp >= APP_DATA.levels[lvId - 1].xpRequired;
}

// ── Streak tracking ───────────────────────────────────────
function checkStreak() {
  const today    = new Date().toDateString();
  const lastDate = STATE.lastDate;
  if (lastDate === today) return;

  const yesterday = new Date(Date.now() - 86400000).toDateString();
  if (lastDate === yesterday) {
    STATE.streak += 1;
  } else if (lastDate !== today) {
    STATE.streak = 1;
  }
  STATE.lastDate = today;
  save();
}

// ── DOM Helpers ───────────────────────────────────────────
const $ = id => document.getElementById(id);
const app = () => $('app');

function html(tag, cls, inner = '') {
  return `<${tag} class="${cls}">${inner}</${tag}>`;
}

function renderTo(id, content) {
  $(id).innerHTML = content;
}

// ── Top Bar ───────────────────────────────────────────────
function updateTopBar() {
  const maxXP  = APP_DATA.levels[APP_DATA.levels.length - 1].xpRequired + 300;
  const curLvl = currentUnlockedLevel();
  const lvData = APP_DATA.levels[curLvl - 1];
  const nextLv = APP_DATA.levels[curLvl] || null;
  const xpForNext = nextLv ? nextLv.xpRequired : maxXP;
  const xpInLvl   = STATE.xp - lvData.xpRequired;
  const xpNeeded  = xpForNext - lvData.xpRequired;
  const pct = Math.min(100, Math.round((xpInLvl / xpNeeded) * 100));

  $('xp-val').textContent    = STATE.xp + ' XP';
  $('streak-val').textContent = STATE.streak + '🔥';
  $('prog-label-l').textContent = lvData.emoji + ' ' + lvData.name;
  $('prog-label-r').textContent = nextLv ? nextLv.name + ' (' + STATE.xp + '/' + xpForNext + ')' : '¡Nivel máximo!';
  $('prog-fill').style.width = pct + '%';
}

// ── Toast ─────────────────────────────────────────────────
function showToast(msg, type = 'info', duration = 2800) {
  const tc   = $('toast-container');
  const div  = document.createElement('div');
  div.className = 'toast ' + type;
  div.textContent = msg;
  tc.appendChild(div);
  setTimeout(() => {
    div.style.animation = 'toastOut 0.3s ease both';
    setTimeout(() => div.remove(), 300);
  }, duration);
}

// ── Confetti ──────────────────────────────────────────────
function launchConfetti() {
  const colors = ['#4f8ef7','#22d3ee','#e94560','#4ade80','#fbbf24','#a78bfa'];
  const wrap   = document.createElement('div');
  wrap.className = 'confetti-wrap';
  document.body.appendChild(wrap);

  for (let i = 0; i < 80; i++) {
    const p   = document.createElement('div');
    p.className = 'confetti-piece';
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${color};
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      animation-duration: ${1.5 + Math.random() * 2}s;
      animation-delay: ${Math.random() * 0.8}s;
    `;
    wrap.appendChild(p);
  }
  setTimeout(() => wrap.remove(), 4000);
}

// ── Unlock overlay ────────────────────────────────────────
function showUnlockOverlay(levelId) {
  const lv  = APP_DATA.levels[levelId - 1];
  if (!lv) return;

  launchConfetti();

  const ov = document.createElement('div');
  ov.id = 'unlock-overlay';
  ov.innerHTML = `
    <div class="unlock-card">
      <span class="unlock-emoji">${lv.emoji}</span>
      <h2 class="gradient-text">¡Nivel Desbloqueado!</h2>
      <p>Has desbloqueado el nivel <strong>${lv.name}</strong>. ¡Sigue así!</p>
      <button class="btn btn-primary btn-full" onclick="document.getElementById('unlock-overlay').remove()">
        ¡Empezar Nivel ${lv.id}! 🚀
      </button>
    </div>
  `;
  document.body.appendChild(ov);
}

// ── Navigate ──────────────────────────────────────────────
function navigate(screen, opts = {}) {
  STATE.currentScreen = screen;
  STATE.currentLevel  = opts.level  || STATE.currentLevel;
  STATE.currentModule = opts.module || null;
  renderScreen(screen, opts);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderScreen(screen, opts) {
  const container = $('screen-container');
  container.innerHTML = '';
  const div = document.createElement('div');
  div.id    = 'active-screen';
  div.className = 'screen';
  container.appendChild(div);

  switch(screen) {
    case 'home':          renderHome(div); break;
    case 'level':         renderLevelDetail(div, opts.level); break;
    case 'vocabulary':    renderVocabulary(div, opts.level); break;
    case 'phrases':       renderPhrases(div, opts.level); break;
    case 'grammar':       renderGrammar(div, opts.level); break;
    case 'quiz':          renderQuiz(div, opts.level); break;
    case 'scenarios':     renderScenarios(div); break;
    case 'roleplay':      renderRoleplay(div, opts.scenario); break;
  }
}

// ══════════════════════════════════════════════════════════
// HOME SCREEN
// ══════════════════════════════════════════════════════════
function renderHome(el) {
  const totalVocab  = [1,2,3,4,5].reduce((acc, i) => acc + (APP_DATA['level'+i].vocabulary.length), 0);
  const totalDays   = STATE.streak;
  const donePct     = Math.round((STATE.xp / 1700) * 100);

  el.innerHTML = `
    <div class="hero">
      <span class="hero-emoji">🇬🇧</span>
      <h1>Inglés para <span class="gradient-text">Ktuin</span></h1>
      <p>Aprende inglés técnico para atender clientes en tu tienda de Alicante. ¡Desde cero hasta experto!</p>
    </div>

    <div class="stats-row">
      <div class="card stat-card">
        <div class="s-val gradient-text">${STATE.xp}</div>
        <div class="s-lab">XP Total</div>
      </div>
      <div class="card stat-card">
        <div class="s-val" style="color:var(--accent-orange)">${STATE.streak}🔥</div>
        <div class="s-lab">Días seguidos</div>
      </div>
      <div class="card stat-card">
        <div class="s-val" style="color:var(--accent-green)">${donePct}%</div>
        <div class="s-lab">Completado</div>
      </div>
    </div>

    <div class="section-title">
      <span class="st-emoji">📚</span>
      <h2>Ruta de Aprendizaje</h2>
      <span class="st-count">${totalVocab}+ palabras</span>
    </div>

    <div class="levels-grid" id="levels-grid">
    </div>

    <div style="text-align:center; margin-top: 32px;">
      <button class="btn ktuin-btn pulse" onclick="navigate('scenarios')">
        🏪 Modo Ktuin — Escenarios Reales
      </button>
    </div>

    <div style="margin-top: 40px; padding: 20px; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); text-align:center;">
      <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:4px;">Progreso guardado automáticamente en tu navegador</p>
      <button class="btn btn-ghost btn-sm" onclick="resetProgress()">🔄 Reiniciar progreso</button>
    </div>
  `;

  // Render level cards
  const grid = $('levels-grid');
  APP_DATA.levels.forEach(lv => {
    const unlocked   = isLevelUnlocked(lv.id);
    const data       = APP_DATA['level' + lv.id];
    const modules    = ['vocabulary','phrases','grammar','quiz'];
    const doneMods   = modules.filter(m => isComplete(`l${lv.id}_${m}`)).length;
    const pct        = Math.round((doneMods / modules.length) * 100);
    const xpNext     = APP_DATA.levels[lv.id] ? APP_DATA.levels[lv.id].xpRequired : 1700;

    const card = document.createElement('div');
    card.className = 'card level-card' + (unlocked ? '' : ' locked');
    card.innerHTML = `
      <span class="level-emoji">${lv.emoji}</span>
      <div class="level-name">${lv.name}</div>
      <div class="level-meta">
        Nivel ${lv.id} · ${data.vocabulary.length} palabras · ${data.phrases.length} frases
      </div>
      <div class="level-meta" style="margin-top:6px; color: ${lv.color}">
        ${unlocked ? `${doneMods}/${modules.length} módulos completados` : `Necesitas ${APP_DATA.levels[lv.id-1].xpRequired} XP`}
      </div>
      <div class="level-progress-bar">
        <div class="level-progress-fill" style="width:${pct}%; background:${lv.color}"></div>
      </div>
    `;
    if (unlocked) {
      card.addEventListener('click', () => navigate('level', { level: lv.id }));
    }
    grid.appendChild(card);
  });
}

// ══════════════════════════════════════════════════════════
// LEVEL DETAIL SCREEN
// ══════════════════════════════════════════════════════════
function renderLevelDetail(el, lvId) {
  const lv   = APP_DATA.levels[lvId - 1];
  const data = APP_DATA['level' + lvId];

  const modules = [
    { id: 'vocabulary', name: 'Vocabulario',   emoji: '📖', count: data.vocabulary.length + ' palabras' },
    { id: 'phrases',    name: 'Frases clave',  emoji: '💬', count: data.phrases.length + ' frases' },
    { id: 'grammar',    name: 'Gramática',     emoji: '📐', count: data.grammar.length + ' lecciones' },
    { id: 'quiz',       name: 'Quiz',          emoji: '🧠', count: data.quiz.length + ' preguntas' },
  ];

  el.innerHTML = `
    <div class="level-header">
      <button class="back-btn" onclick="navigate('home')">← Inicio</button>
      <div>
        <h2>${lv.emoji} Nivel ${lvId}: ${lv.name}</h2>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin:0;">Elige un módulo para empezar</p>
      </div>
    </div>

    <div class="modules-grid">
      ${modules.map(m => {
        const done = isComplete(`l${lvId}_${m.id}`);
        return `
          <div class="card module-card" onclick="navigate('${m.id}', {level: ${lvId}})">
            <span class="mod-emoji">${m.emoji}</span>
            <div class="mod-name">${m.name}</div>
            <div class="mod-count">${m.count}</div>
            <span class="mod-check ${done ? 'done' : 'todo'}">${done ? '✅ Completado' : 'Sin empezar'}</span>
          </div>
        `;
      }).join('')}
    </div>

    <div style="margin-top: 28px; text-align:center;">
      <button class="btn btn-secondary" onclick="navigate('scenarios')">
        🏪 Practicar en Ktuin Mode
      </button>
    </div>
  `;
}

// ══════════════════════════════════════════════════════════
// VOCABULARY MODULE
// ══════════════════════════════════════════════════════════
function renderVocabulary(el, lvId) {
  const data  = APP_DATA['level' + lvId];
  const vocab = data.vocabulary;
  const cats  = ['Todos', ...new Set(vocab.map(v => v.category))];
  let active  = 'Todos';
  let flipped = new Set();

  function render() {
    const filtered = active === 'Todos' ? vocab : vocab.filter(v => v.category === active);
    $('vocab-items').innerHTML = filtered.map((v, i) => `
      <div class="vocab-item ${flipped.has(i) ? 'flipped' : ''}"
           onclick="flipVocab(${i})" id="vi-${i}">
        <span class="v-emoji">${v.emoji}</span>
        <div class="v-en">${v.en}</div>
        <div class="v-es">${flipped.has(i) ? '✓ ' : ''}${v.es}</div>
        <span class="v-cat">${v.category}</span>
      </div>
    `).join('');
  }

  window.flipVocab = function(i) {
    if (flipped.has(i)) flipped.delete(i);
    else                flipped.add(i);
    render();
  };

  window.setVocabCat = function(cat) {
    active = cat;
    document.querySelectorAll('.cat-filter').forEach(b => {
      b.classList.toggle('active', b.dataset.cat === cat);
    });
    render();
  };

  el.innerHTML = `
    <div class="level-header">
      <button class="back-btn" onclick="navigate('level', {level: ${lvId}})">← Nivel ${lvId}</button>
      <div>
        <h2>📖 Vocabulario</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin:0;">Toca una tarjeta para ver la traducción</p>
      </div>
    </div>

    <div class="vocab-controls">
      ${cats.map(c => `<button class="cat-filter${c === 'Todos' ? ' active' : ''}" data-cat="${c}" onclick="setVocabCat('${c}')">${c}</button>`).join('')}
    </div>

    <div class="vocab-grid" id="vocab-items"></div>

    <div style="text-align:center; margin-top:28px;">
      <button class="btn btn-primary" onclick="completeVocab(${lvId})">
        ✅ Marcar como completado (+30 XP)
      </button>
    </div>
  `;

  render();

  window.completeVocab = function(lvId) {
    markComplete(`l${lvId}_vocabulary`, 30);
    showToast('📖 ¡Vocabulario completado! +30 XP', 'success');
    navigate('level', { level: lvId });
  };
}

// ══════════════════════════════════════════════════════════
// PHRASES MODULE
// ══════════════════════════════════════════════════════════
function renderPhrases(el, lvId) {
  const data   = APP_DATA['level' + lvId];
  const phrases = data.phrases;

  el.innerHTML = `
    <div class="level-header">
      <button class="back-btn" onclick="navigate('level', {level: ${lvId}})">← Nivel ${lvId}</button>
      <div>
        <h2>💬 Frases Clave</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin:0;">${phrases.length} frases esenciales</p>
      </div>
    </div>

    <div class="phrase-list">
      ${phrases.map((p, i) => `
        <div class="phrase-item">
          <div class="p-en">💬 ${p.en}</div>
          <div class="p-es">🇪🇸 ${p.es}</div>
          ${p.tip ? `<div class="p-tip">💡 ${p.tip}</div>` : ''}
        </div>
      `).join('')}
    </div>

    <div style="text-align:center; margin-top:28px;">
      <button class="btn btn-primary" onclick="completePhrases(${lvId})">
        ✅ Marcar como completado (+25 XP)
      </button>
    </div>
  `;

  window.completePhrases = function(lvId) {
    markComplete(`l${lvId}_phrases`, 25);
    showToast('💬 ¡Frases aprendidas! +25 XP', 'success');
    navigate('level', { level: lvId });
  };
}

// ══════════════════════════════════════════════════════════
// GRAMMAR MODULE
// ══════════════════════════════════════════════════════════
function renderGrammar(el, lvId) {
  const data    = APP_DATA['level' + lvId];
  const lessons = data.grammar;

  el.innerHTML = `
    <div class="level-header">
      <button class="back-btn" onclick="navigate('level', {level: ${lvId}})">← Nivel ${lvId}</button>
      <div>
        <h2>📐 Gramática</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin:0;">${lessons.length} lecciones prácticas</p>
      </div>
    </div>

    <div class="grammar-list">
      ${lessons.map((g, i) => `
        <div class="grammar-item">
          <div class="g-header">
            <span style="font-size:1.5rem">📐</span>
            <div>
              <div class="g-title">${g.title}</div>
            </div>
          </div>
          <div class="g-body">
            <div class="g-exp">${g.explanation}</div>
            <div class="grammar-examples">
              ${g.examples.map(ex => `
                <div class="grammar-ex">
                  <div class="ex-en">🇬🇧 ${ex.en}</div>
                  <div class="ex-es">🇪🇸 ${ex.es}</div>
                </div>
              `).join('')}
            </div>
            <div class="grammar-rule">📌 Regla: ${g.rule}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <div style="text-align:center; margin-top:28px;">
      <button class="btn btn-primary" onclick="completeGrammar(${lvId})">
        ✅ Marcar como completado (+20 XP)
      </button>
    </div>
  `;

  window.completeGrammar = function(lvId) {
    markComplete(`l${lvId}_grammar`, 20);
    showToast('📐 ¡Gramática completada! +20 XP', 'success');
    navigate('level', { level: lvId });
  };
}

// ══════════════════════════════════════════════════════════
// QUIZ MODULE
// ══════════════════════════════════════════════════════════
function renderQuiz(el, lvId) {
  const questions = APP_DATA['level' + lvId].quiz;
  const qs = shuffle([...questions]); // randomize order

  STATE.quizState = {
    questions: qs,
    current:   0,
    score:     0,
    answers:   [],
  };

  renderQuizQuestion(el, lvId);
}

function renderQuizQuestion(el, lvId) {
  const qs  = STATE.quizState;
  const q   = qs.questions[qs.current];
  const tot = qs.questions.length;

  const dotsHtml = qs.questions.map((_, i) => {
    let cls = '';
    if (i < qs.current)      cls = qs.answers[i] ? 'correct' : 'wrong';
    else if (i === qs.current) cls = 'current';
    return `<div class="quiz-dot ${cls}"></div>`;
  }).join('');

  el.innerHTML = `
    <div class="level-header">
      <button class="back-btn" onclick="navigate('level', {level: ${lvId}})">← Nivel ${lvId}</button>
      <div>
        <h2>🧠 Quiz</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin:0;">Pregunta ${qs.current + 1} de ${tot}</p>
      </div>
    </div>

    <div class="quiz-container">
      <div class="quiz-progress">${dotsHtml}</div>

      <div class="quiz-card" id="quiz-card">
        <div>
          <div class="quiz-qnum">Pregunta ${qs.current + 1} / ${tot}</div>
          <div class="quiz-question">${q.question}</div>
          <div class="quiz-options">
            ${q.options.map((opt, i) => `
              <button class="quiz-opt" id="qopt-${i}" onclick="answerQuiz(${i}, ${lvId})">
                ${opt}
              </button>
            `).join('')}
          </div>
        </div>
        <div id="quiz-feedback"></div>
      </div>
    </div>
  `;
}

function answerQuiz(chosen, lvId) {
  const qs = STATE.quizState;
  const q  = qs.questions[qs.current];
  const correct = chosen === q.answer;

  qs.answers.push(correct);
  if (correct) qs.score++;

  // Disable all buttons and show result
  document.querySelectorAll('.quiz-opt').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    if (i === chosen && !correct) btn.classList.add('wrong');
  });

  const fb = $('quiz-feedback');
  if (correct) {
    fb.innerHTML = `<div class="quiz-feedback correct">✅ ¡Correcto! Bien hecho.</div>`;
  } else {
    fb.innerHTML = `<div class="quiz-feedback wrong">❌ Incorrecto. La respuesta correcta es: "${q.options[q.answer]}"</div>`;
  }

  setTimeout(() => {
    qs.current++;
    const el = $('active-screen');
    if (qs.current < qs.questions.length) {
      renderQuizQuestion(el, lvId);
    } else {
      renderQuizResult(el, lvId);
    }
  }, 1600);
}

function renderQuizResult(el, lvId) {
  const qs      = STATE.quizState;
  const score   = qs.score;
  const total   = qs.questions.length;
  const pct     = Math.round((score / total) * 100);
  const stars   = pct >= 90 ? 3 : pct >= 60 ? 2 : pct >= 40 ? 1 : 0;
  const xpEarned = stars * 35;
  const passed  = pct >= 60;

  if (passed) {
    launchConfetti();
    markComplete(`l${lvId}_quiz`, xpEarned);
  }

  const starsHtml = [1,2,3].map(s => `
    <span class="star ${s <= stars ? 'lit' : ''}" style="animation-delay:${(s-1)*0.15}s">⭐</span>
  `).join('');

  const msgs = {
    3: ['¡PERFECTO! 🏆', 'Eres increíble. ¡Nivel dominado!'],
    2: ['¡MUY BIEN! 🎉', '¡Gran resultado! Sigue practicando.'],
    1: ['¡BIEN! 👍',     '¡Lo conseguiste! Repasa y mejora.'],
    0: ['¡INTÉNTALO DE NUEVO! 💪', 'No pasa nada. Repasa el vocabulario y vuelve a intentarlo.'],
  };

  const [title, subtitle] = msgs[stars];

  el.innerHTML = `
    <div class="quiz-result">
      <h1 style="font-size:2rem">${title}</h1>
      <div class="stars-row">${starsHtml}</div>
      <p style="font-size:1.2rem; color: var(--text-primary); margin-bottom:8px;">${score} / ${total} correctas (${pct}%)</p>
      <p>${subtitle}</p>
      ${xpEarned > 0 ? `<div class="xp-gained">+${xpEarned} XP ganado 🎯</div>` : ''}

      <div style="display:flex; gap:12px; justify-content:center; margin-top:8px; flex-wrap:wrap;">
        <button class="btn btn-secondary" onclick="renderQuiz(document.getElementById('active-screen'), ${lvId})">
          🔄 Repetir Quiz
        </button>
        <button class="btn btn-primary" onclick="navigate('level', {level: ${lvId}})">
          ← Volver al Nivel
        </button>
        ${lvId < 5 && passed ? `
          <button class="btn btn-success" onclick="navigate('level', {level: ${lvId + 1}})">
            Nivel ${lvId + 1} →
          </button>
        ` : ''}
      </div>
    </div>
  `;
}

// ══════════════════════════════════════════════════════════
// SCENARIOS — Ktuin Mode
// ══════════════════════════════════════════════════════════
function renderScenarios(el) {
  const diffColors = { Elemental: 'badge-blue', Intermedio: 'badge-orange', Avanzado: 'badge-red', Experto: 'badge-purple' };

  el.innerHTML = `
    <div class="level-header">
      <button class="back-btn" onclick="navigate('home')">← Inicio</button>
      <div>
        <h2>🏪 Modo Ktuin</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin:0;">Escenarios reales de la tienda. ¡Practica como si fuera de verdad!</p>
      </div>
    </div>

    <div style="background:var(--bg-card); border:1px solid var(--border); border-radius:var(--radius-md); padding:14px 18px; margin-bottom:20px; display:flex; gap:10px; align-items:center;">
      <span style="font-size:1.5rem">💡</span>
      <p style="font-size:0.85rem; margin:0; color:var(--text-secondary);">
        Lee el diálogo línea por línea. Las frases <strong style="color:var(--accent-cyan)">en azul</strong> son las tuyas. Practica pronunciarlas en voz alta.
      </p>
    </div>

    <div class="scenarios-list">
      ${APP_DATA.scenarios.map(sc => {
        const done = isComplete('scenario_' + sc.id);
        return `
          <div class="card scenario-card" onclick="navigate('roleplay', {scenario: ${sc.id}})">
            <span class="sc-emoji">${sc.emoji}</span>
            <div class="sc-info">
              <div class="sc-title">${sc.title}</div>
              <div class="sc-desc">${sc.description}</div>
            </div>
            <div class="sc-meta">
              <span class="badge ${diffColors[sc.difficulty] || 'badge-blue'}">${sc.difficulty}</span>
              <span class="badge badge-green">+${sc.xpReward} XP</span>
              ${done ? '<span class="badge badge-green">✅ Hecho</span>' : ''}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// ══════════════════════════════════════════════════════════
// ROLE-PLAY SCREEN
// ══════════════════════════════════════════════════════════
function renderRoleplay(el, scId) {
  const sc = APP_DATA.scenarios.find(s => s.id === scId);

  STATE.rpState = {
    scenario:    sc,
    currentTurn: 0,
    showAll:     false,
  };

  renderRoleplayView(el);
}

function renderRoleplayView(el) {
  const { scenario, currentTurn } = STATE.rpState;
  const turns  = scenario.turns;
  const shown  = turns.slice(0, currentTurn + 1);
  const isLast = currentTurn >= turns.length - 1;

  const dotsHtml = turns.map((_, i) => {
    let cls = i < currentTurn ? 'done' : i === currentTurn ? 'active' : '';
    return `<div class="rp-dot ${cls}"></div>`;
  }).join('');

  const bubblesHtml = shown.map((t, i) => `
    <div class="roleplay-turn">
      <div class="turn-bubble ${t.role}" id="rp-turn-${i}">
        <div class="tb-role">${t.role === 'customer' ? '👤 Cliente' : '🏪 Tú (Ktuin)'}</div>
        <div class="tb-text">${t.text}</div>
        <div class="tb-translation">${t.translation}</div>
        ${t.tip ? `<div class="tb-tip">💡 ${t.tip}</div>` : ''}
      </div>
    </div>
  `).join('');

  el.innerHTML = `
    <div class="roleplay-header">
      <button class="back-btn" onclick="navigate('scenarios')">← Escenarios</button>
      <div style="flex:1">
        <h3>${scenario.emoji} ${scenario.title}</h3>
        <p style="font-size:0.8rem;color:var(--text-secondary);margin:0;">${currentTurn + 1} / ${turns.length} turnos</p>
      </div>
    </div>

    <div class="roleplay-progress">${dotsHtml}</div>

    <div id="rp-bubbles">${bubblesHtml}</div>

    <div style="height: 100px;"></div><!-- spacer for sticky bar -->

    <div class="rp-controls">
      ${!isLast
        ? `<button class="btn btn-secondary" onclick="replayScenario()">🔄 Reiniciar</button>
           <button class="btn btn-primary" onclick="advanceRoleplay()">Siguiente turno ▶</button>`
        : `<button class="btn btn-secondary" onclick="replayScenario()">🔄 Repetir</button>
           <button class="btn btn-success" onclick="completeScenario()">✅ ¡Completado! +${scenario.xpReward} XP</button>`
      }
    </div>
  `;

  // Scroll to latest bubble
  const lastBubble = document.getElementById(`rp-turn-${currentTurn}`);
  if (lastBubble) {
    setTimeout(() => lastBubble.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
  }
}

window.advanceRoleplay = function() {
  const el = $('active-screen');
  STATE.rpState.currentTurn++;
  renderRoleplayView(el);
};

window.replayScenario = function() {
  const el = $('active-screen');
  STATE.rpState.currentTurn = 0;
  renderRoleplayView(el);
};

window.completeScenario = function() {
  const sc  = STATE.rpState.scenario;
  const key = 'scenario_' + sc.id;
  const wasNew = !isComplete(key);
  markComplete(key, sc.xpReward);
  if (wasNew) {
    launchConfetti();
    showToast(`🏆 ¡Escenario completado! +${sc.xpReward} XP`, 'success', 3500);
  } else {
    showToast('¡Escenario repasado!', 'info');
  }
  navigate('scenarios');
};

// ══════════════════════════════════════════════════════════
// UTILITIES
// ══════════════════════════════════════════════════════════
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function resetProgress() {
  if (!confirm('¿Seguro que quieres borrar todo el progreso? Esta acción no se puede deshacer.')) return;
  localStorage.removeItem('kt_xp');
  localStorage.removeItem('kt_streak');
  localStorage.removeItem('kt_date');
  localStorage.removeItem('kt_completed');
  STATE.xp        = 0;
  STATE.streak    = 0;
  STATE.lastDate  = '';
  STATE.completed = {};
  updateTopBar();
  navigate('home');
  showToast('Progreso reiniciado', 'info');
}

// ══════════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  checkStreak();
  updateTopBar();
  navigate('home');
});
