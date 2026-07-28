// ═══════════════════════════════════════════════════════════
// APP LOGIC
// Course content (COURSES) is loaded from content.js, included
// before this file — see content.js for the data schema.
// ═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════
let state = {
  name: "",
  course: null,
  qIdx: 0,          // current question index within course
  answered: false,
  correct: false,
  allCorrect: true,  // tracks if every question answered correctly
  sugIdx: -1,
  filtered: [],
};

// ═══════════════════════════════════════════════════════════
// FUZZY SIMILARITY  (bigram Dice coefficient)
// ═══════════════════════════════════════════════════════════
function bigrams(s) {
  s = s.toLowerCase().replace(/[^a-zа-яіїєґ0-9]/g,' ').trim();
  const bg = new Set();
  for (let i = 0; i < s.length - 1; i++) bg.add(s.slice(i, i+2));
  return bg;
}
function dice(a, b) {
  const ba = bigrams(a), bb = bigrams(b);
  let inter = 0;
  ba.forEach(g => { if (bb.has(g)) inter++; });
  const total = ba.size + bb.size;
  return total === 0 ? 0 : (2 * inter) / total;
}

function scoreCoarse(query, course) {
  const q = query.toLowerCase();
  const name = course.name.toLowerCase();
  const tags = course.tags.join(' ').toLowerCase();
  if (name.includes(q) || tags.includes(q)) return 1;
  return Math.max(dice(q, name), dice(q, tags), dice(q, course.name));
}

function findMatches(query) {
  if (!query.trim()) return [...COURSES];
  return COURSES
    .map(c => ({ c, score: scoreCoarse(query, c) }))
    .filter(x => x.score > 0.05)
    .sort((a, b) => b.score - a.score)
    .map(x => x.c);
}

// ═══════════════════════════════════════════════════════════
// SCREEN NAVIGATION
// ═══════════════════════════════════════════════════════════
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function goToName() { show('s-name'); }

function goToCourse() {
  const n = document.getElementById('inp-name').value.trim();
  if (!n) { document.getElementById('inp-name').focus(); return; }
  state.name = n;
  state.course = null;
  state.answered = false;
  state.correct = false;
  state.qIdx = 0;
  state.allCorrect = true;
  document.getElementById('inp-course').value = '';
  document.getElementById('suggestions').innerHTML = '';
  state.filtered = [...COURSES];
  renderSuggestions(COURSES);
  show('s-course');
  setTimeout(() => document.getElementById('inp-course').focus(), 100);
}

// ═══════════════════════════════════════════════════════════
// SEARCH LOGIC
// ═══════════════════════════════════════════════════════════
function onSearch(val) {
  state.sugIdx = -1;
  if (!val.trim()) {
    state.filtered = [...COURSES];
    renderSuggestions(COURSES);
    return;
  }
  const matches = findMatches(val);
  state.filtered = matches;
  renderSuggestions(matches, val);
}

function onSearchKey(e) {
  const items = document.querySelectorAll('.sug-item');
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    state.sugIdx = Math.min(state.sugIdx + 1, items.length - 1);
    items.forEach((el, i) => el.classList.toggle('focused', i === state.sugIdx));
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    state.sugIdx = Math.max(state.sugIdx - 1, 0);
    items.forEach((el, i) => el.classList.toggle('focused', i === state.sugIdx));
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (state.sugIdx >= 0 && items[state.sugIdx]) {
      items[state.sugIdx].click();
    } else if (state.filtered.length > 0) {
      selectCourse(state.filtered[0]);
    } else {
      goToReading();
    }
  }
}

function renderSuggestions(list, query) {
  const box = document.getElementById('suggestions');
  if (!list.length) {
    box.innerHTML = `<div class="no-match">No exact match — we'll use the closest available question.</div>`;
    return;
  }
  box.innerHTML = list.slice(0, 8).map((c, i) =>
    `<div class="sug-item" onclick="selectCourse(COURSES.find(x=>x.id===${c.id}))">
      <span>${c.name}<span style="color:var(--sub);font-size:.8rem;margin-left:8px">${c.tags.slice(0,3).join(', ')}</span></span>
      <span class="ects-badge">${c.competence}</span>
    </div>`
  ).join('');
}

function selectCourse(course) {
  state.course = course;
  document.getElementById('inp-course').value = course.name;
  document.getElementById('suggestions').innerHTML = '';
}

function goToReading() {
  const val = document.getElementById('inp-course').value.trim();
  if (!state.course) {
    const matches = findMatches(val);
    state.course = matches.length ? matches[0] : COURSES[Math.floor(Math.random() * COURSES.length)];
  }
  renderReading();
  show('s-reading');
}

function renderReading() {
  const c = state.course;
  const r = c.reading || { competences: [], sections: [], links: [] };

  document.getElementById('r-course-name').textContent = c.name;
  document.getElementById('r-course-meta').textContent =
    `${c.competence} · Preparatory reading · ${c.tags.join(', ')}`;

  document.getElementById('r-competences').innerHTML =
    r.competences.map(x => `<li>${x}</li>`).join('');

  document.getElementById('r-sections').innerHTML =
    r.sections.map((s, i) => `
      <div class="reading-section">
        <div class="reading-section-num">${String(i + 1).padStart(2, '0')}</div>
        <div>
          <h3>${s.heading}</h3>
          <p>${s.text}</p>
        </div>
      </div>`).join('');

  document.getElementById('r-links').innerHTML =
    r.links.map(l => {
      let domain = '';
      try { domain = new URL(l.url).hostname.replace(/^www\./, ''); } catch (e) {}
      return `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer">
        <span class="rl-label">${l.label}</span>
        <span class="rl-domain">${domain} ↗</span>
      </a></li>`;
    }).join('');
}

function startQuiz() {
  const val = document.getElementById('inp-course').value.trim();
  if (!state.course) {
    const matches = findMatches(val);
    state.course = matches.length ? matches[0] : COURSES[Math.floor(Math.random() * COURSES.length)];
  }
  state.qIdx = 0;
  state.allCorrect = true;
  renderQuiz();
  show('s-quiz');
}


// ═══════════════════════════════════════════════════════════
// THEORY BLOCKS  — per question
// ═══════════════════════════════════════════════════════════


function renderTheory(q) {
  const box = document.getElementById('q-theory');
  const t = q.theory;
  if (!t) { box.style.display = 'none'; return; }
  box.style.display = 'block';
  const pts = t.points.map(p => `<li>${p}</li>`).join('');
  const code = t.code
    ? `<div class="theory-code"><pre>${t.code}</pre></div>`
    : '';
  box.innerHTML = `<div class="theory-title">Key concepts</div>
<ul class="theory-list">${pts}</ul>${code}`;
}

// ═══════════════════════════════════════════════════════════
// QUIZ
// ═══════════════════════════════════════════════════════════
function renderQuiz() {
  const c = state.course;
  const q = c.questions[state.qIdx];
  state.answered = false;

  document.getElementById('q-course-name').textContent = c.name;
  document.getElementById('q-course-meta').textContent =
    `${c.competence} · Question ${state.qIdx + 1} of ${c.questions.length} · ${c.tags.join(', ')}`;

  // Render question text — preserve newlines as <br>
  const qEl = document.getElementById('q-text');
  qEl.innerHTML = q.q.replace(/\n/g, '<br><code style="display:block;background:#f0ede9;border-left:3px solid #8B0000;padding:10px 14px;margin:12px 0;font-size:.88rem;line-height:1.6;border-radius:0 4px 4px 0;white-space:pre;font-family:monospace">').replace(/<code[^>]*>([\s\S]*?)(?=<br><br>|<\/code>|$)/, (m,p1) => {
    // simpler approach: split on first \n that follows the question
    return m;
  });
  // Simpler: just use pre-wrap on the element
  qEl.style.whiteSpace = 'pre-wrap';
  qEl.textContent = q.q;

  const optBox = document.getElementById('q-options');
  optBox.innerHTML = q.options.map((opt, i) =>
    `<button class="option-btn" onclick="pickOption(${i})">${opt.replace(/\n/g,'<br>')}</button>`
  ).join('');

  const fb = document.getElementById('q-feedback');
  fb.className = 'feedback';
  fb.textContent = '';

  document.getElementById('q-actions').style.display = 'none';
  document.getElementById('btn-cert').style.display = 'none';
  renderTheory(q);
}

function pickOption(idx) {
  if (state.answered) return;
  state.answered = true;

  const c = state.course;
  const q = c.questions[state.qIdx];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach((btn, i) => {
    btn.onclick = null;
    if (i === q.answer) btn.classList.add('correct');
    else if (i === idx) btn.classList.add('wrong');
  });
  btns[idx].classList.add('selected');

  const fb = document.getElementById('q-feedback');
  const correct = (idx === q.answer);
  if (!correct) state.allCorrect = false;

  const isLast = (state.qIdx === c.questions.length - 1);

  if (correct) {
    fb.className = 'feedback ok show';
    fb.innerHTML = `<strong>✓ Correct!</strong> ${q.explain}`;
  } else {
    fb.className = 'feedback fail show';
    fb.innerHTML = `<strong>✗ Not quite.</strong> The correct answer was: <em>${q.options[q.answer]}</em>. ${q.explain}`;
  }

  const actBox = document.getElementById('q-actions');
  actBox.style.display = 'flex';

  const btnCert = document.getElementById('btn-cert');
  if (isLast) {
    if (state.allCorrect) {
      btnCert.textContent = '🏅 Get badge';
      btnCert.style.display = 'inline-flex';
    } else {
            btnCert.style.display = 'none';
      // Try again button
      let tbtn = document.getElementById('btn-tryagain');
      if (!tbtn) {
        tbtn = document.createElement('button');
        tbtn.id = 'btn-tryagain';
        tbtn.className = 'btn btn-primary';
        actBox.appendChild(tbtn);
      }
      tbtn.textContent = '\u21ba Try again';
      tbtn.style.display = 'inline-flex';
      tbtn.onclick = () => {
        state.qIdx = 0; state.allCorrect = true;
        document.getElementById('btn-tryagain').style.display = 'none';
        renderQuiz();
      };
    }
    // replace next-question button with try-again
    const nb = document.getElementById('btn-next');
    if (nb) nb.style.display = 'none';
  } else {
    btnCert.style.display = 'none';
    // show next-question button
    let nb = document.getElementById('btn-next');
    if (!nb) {
      nb = document.createElement('button');
      nb.id = 'btn-next';
      nb.className = 'btn btn-primary';
      actBox.appendChild(nb);
    }
    nb.textContent = `Next question (${state.qIdx + 2}/${c.questions.length}) →`;
    nb.style.display = 'inline-flex';
    nb.onclick = nextQuestion;
  }
}

function nextQuestion() {
  state.qIdx++;
  renderQuiz();
}

// ═══════════════════════════════════════════════════════════
// CERTIFICATE  (canvas-drawn)
// ═══════════════════════════════════════════════════════════
function showCert() {
  drawCert();
  show('s-cert');
}

function drawCert() {
  const canvas = document.getElementById('cert-canvas');
  const ctx    = canvas.getContext('2d');
  const W = 800, H = 560;
  canvas.width = W; canvas.height = H;

  const RED   = '#8B0000';
  const RED2  = '#6B0000';
  const CREAM = '#FDF8F5';
  const GOLD  = '#C4A35A';
  const DARK  = '#1A1A1A';
  const MID   = '#555';
  const SUB   = '#888';
  const WHITE = '#FFFFFF';

  // ── Full background ───────────────────────────────────────
  ctx.fillStyle = CREAM;
  ctx.fillRect(0, 0, W, H);

  // ── Outer border (double-line) ────────────────────────────
  ctx.strokeStyle = RED;
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 16, W-32, H-32);

  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(26, 26, W-52, H-52);

  // ── Top red band ──────────────────────────────────────────
  const BAND_H = 96;
  ctx.fillStyle = RED;
  ctx.fillRect(16, 16, W-32, BAND_H);

  // Org line 1
  ctx.fillStyle = 'rgba(255,220,220,0.85)';
  ctx.font = '500 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SE&MIT Badges  ·  Knowledge Quiz & Digital Badge System', W/2, 44);

  // Badge title
  ctx.fillStyle = WHITE;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText('Digital Badge', W/2, 84);


  // ── "Awarded to" label ────────────────────────────────────
  ctx.fillStyle = SUB;
  ctx.font = '400 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Awarded to', W/2, 158);

  // ── Learner name — large ──────────────────────────────────
  ctx.fillStyle = DARK;
  ctx.font = 'bold 46px Georgia, serif';
  ctx.textAlign = 'center';
  // shrink if too wide
  let nameSize = 46;
  while (ctx.measureText(state.name).width > W - 120 && nameSize > 22) {
    nameSize--;
    ctx.font = `bold ${nameSize}px Georgia, serif`;
  }
  ctx.fillText(state.name, W/2, 216);

  // Gold underline beneath name
  const nw = ctx.measureText(state.name).width;
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W/2 - nw/2 - 16, 228);
  ctx.lineTo(W/2 + nw/2 + 16, 228);
  ctx.stroke();

  // ── "has demonstrated knowledge in" ──────────────────────
  ctx.fillStyle = MID;
  ctx.font = '400 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('has demonstrated knowledge in', W/2, 266);

  // ── Course name — large, red ──────────────────────────────
  ctx.fillStyle = RED;
  const wrapWidth = W - 100;
  // measure and potentially wrap to 2 lines
  ctx.font = 'bold 34px Georgia, serif';
  if (ctx.measureText(state.course.name).width <= wrapWidth) {
    ctx.fillText(state.course.name, W/2, 318);
  } else {
    ctx.font = 'bold 28px Georgia, serif';
    const words = state.course.name.split(' ');
    let l1 = '', l2 = '';
    for (const w of words) {
      if (ctx.measureText((l1 + ' ' + w).trim()).width < wrapWidth - 60) {
        l1 = (l1 + ' ' + w).trim();
      } else {
        l2 = (l2 + ' ' + w).trim();
      }
    }
    ctx.fillText(l1, W/2, 308);
    ctx.fillText(l2, W/2, 342);
  }

  // ── Competence pill ────────────────────────────────────────
  const ectsStr = state.course.competence;
  ctx.font = '700 15px sans-serif';
  const pillW = ctx.measureText(ectsStr).width + 36;
  const pillX = W/2 - pillW/2, pillY = 368;
  ctx.fillStyle = RED2;
  roundRect(ctx, pillX, pillY, pillW, 30, 15);
  ctx.fill();
  ctx.fillStyle = WHITE;
  ctx.textAlign = 'center';
  ctx.fillText(ectsStr, W/2, pillY + 20);

  // ── Topics ────────────────────────────────────────────────
  ctx.fillStyle = SUB;
  ctx.font = '13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.course.tags.join('  ·  '), W/2, 422);

  // ── Bottom gold divider + timestamp ──────────────────────
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 1;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(60, 448); ctx.lineTo(W-60, 448);
  ctx.stroke();
  ctx.setLineDash([]);

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', {day:'2-digit', month:'long', year:'numeric'});
  ctx.fillStyle = SUB;
  ctx.font = '13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Issued ' + dateStr, W/2, 482);

  // ── Corner ornaments ──────────────────────────────────────
  [[36,36],[W-36,36],[36,H-36],[W-36,H-36]].forEach(([cx,cy]) => {
    ctx.strokeStyle = RED;
    ctx.lineWidth = 1.8;
    const s = 14;
    const sx = cx < W/2 ? 1 : -1;
    const sy = cy < H/2 ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy*s); ctx.lineTo(cx, cy); ctx.lineTo(cx + sx*s, cy);
    ctx.stroke();
  });
}


function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.lineTo(x+w-r,y); ctx.quadraticCurveTo(x+w,y,x+w,y+r);
  ctx.lineTo(x+w,y+h-r); ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  ctx.lineTo(x+r,y+h); ctx.quadraticCurveTo(x,y+h,x,y+h-r);
  ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y);
  ctx.closePath();
}

function downloadCert() {
  const canvas = document.getElementById('cert-canvas');
  const link = document.createElement('a');
  link.download = `badge_${state.name.replace(/\s+/g,'_')}_${state.course.name.replace(/\s+/g,'_')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}