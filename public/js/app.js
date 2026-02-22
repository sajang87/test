/* ════════════════════════════════════════
   전장 심리 테스트 — app.js
   애플리케이션 로직
   ════════════════════════════════════════ */

const App = (() => {

  // ── 상태 ──────────────────────────────
  let scores  = { S:0, A:0, T:0, I:0, R:0, F:0, H:0, C:0 };
  let current = 0;

  // 축 레이블 & 설명 (결과 화면용)
  const AXIS_LABELS = {
    S: '전략형', A: '돌격형',
    T: '팀플형', I: '독립형',
    R: '원칙형', F: '유연형',
    H: '열정형', C: '냉철형',
  };

  const AXIS_DESCS = {
    S: '생각 후 행동', A: '행동 후 생각',
    T: '함께 해결',   I: '혼자 해결',
    R: '규정이 기준', F: '상황이 기준',
    H: '사명감·열정', C: '이성·통제',
  };

  const AXIS_NAMES = ['전략 축', '관계 축', '원칙 축', '에너지 축'];

  // ── 화면 전환 ─────────────────────────
  function show(id) {
    ['screen-intro', 'screen-quiz', 'screen-result'].forEach(s => {
      const el = document.getElementById(s);
      el.style.display = 'none';
      el.classList.remove('screen');
    });
    const target = document.getElementById(id);
    target.style.display = (id === 'screen-intro') ? 'flex' : 'block';
    // 강제 리플로우 후 애니메이션 재실행
    void target.offsetWidth;
    target.classList.add('screen');
  }

  // ── 질문 렌더링 ───────────────────────
  function renderQ() {
    const q       = questions[current];
    const total   = questions.length;
    const pct     = (current / total) * 100;
    const alphas  = ['A', 'B', 'C', 'D'];

    document.getElementById('q-number').textContent = `Q.${String(current + 1).padStart(2, '0')}`;
    document.getElementById('q-text').textContent   = q.text;
    document.getElementById('prog-num').textContent = `${current} / ${total}`;
    document.getElementById('prog-fill').style.width = `${pct}%`;

    const optsEl  = document.getElementById('options');
    optsEl.innerHTML = '';

    // 선택지 순서 매번 셔플 → 패턴 암기 방지
    const shuffled = [...q.opts].sort(() => Math.random() - 0.5);

    shuffled.forEach((opt, i) => {
      const btn       = document.createElement('button');
      btn.className   = 'option-btn';
      btn.innerHTML   = `<span class="opt-alpha">${alphas[i]}</span><span>${opt.text}</span>`;
      btn.onclick     = () => selectAnswer(opt.scores);
      optsEl.appendChild(btn);
    });
  }

  // ── 답변 선택 ─────────────────────────
  function selectAnswer(scoreObj) {
    // 복합 점수 누적
    Object.entries(scoreObj).forEach(([k, v]) => {
      scores[k] = (scores[k] || 0) + v;
    });

    current++;

    if (current >= questions.length) {
      showResult();
    } else {
      // 퀴즈 화면 애니메이션 재실행
      const quiz = document.getElementById('screen-quiz');
      quiz.classList.remove('screen');
      void quiz.offsetWidth;
      quiz.classList.add('screen');
      renderQ();
    }
  }

  // ── 결과 계산 & 렌더링 ────────────────
  function showResult() {
    // 각 축의 우세 결정
    const axis1 = scores.S >= scores.A ? 'S' : 'A';
    const axis2 = scores.T >= scores.I ? 'T' : 'I';
    const axis3 = scores.R >= scores.F ? 'R' : 'F';
    const axis4 = scores.H >= scores.C ? 'H' : 'C';
    const code  = axis1 + axis2 + axis3 + axis4;
    const type  = types[code];

    // 결과 헤더
    document.getElementById('res-code').textContent  = code;
    document.getElementById('res-emoji').textContent = type.emoji;
    document.getElementById('res-name').textContent  = type.name;
    document.getElementById('res-desc').textContent  = type.desc;

    // 축 카드 4개
    const axesCodes = [axis1, axis2, axis3, axis4];
    const axesEl    = document.getElementById('res-axes');
    axesEl.innerHTML = '';
    axesCodes.forEach((c, i) => {
      axesEl.innerHTML += `
        <div class="axis-result-card">
          <div class="ar-label">${AXIS_NAMES[i]}</div>
          <div class="ar-value">${AXIS_LABELS[c]}</div>
          <div class="ar-desc">${AXIS_DESCS[c]}</div>
        </div>`;
    });

    // 태그
    document.getElementById('res-tags').innerHTML =
      type.tags.map(t => `<span class="tag">${t}</span>`).join('');

    // 닮은 인물
    document.getElementById('res-famous').innerHTML = `
      <span class="famous-icon">🎖️</span>
      <div class="famous-text">${type.famous}</div>`;

    show('screen-result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── 공개 API ──────────────────────────
  function start() {
    scores  = { S:0, A:0, T:0, I:0, R:0, F:0, H:0, C:0 };
    current = 0;
    show('screen-quiz');
    renderQ();
  }

  function retry() {
    start();
  }

  return { start, retry };

})();
