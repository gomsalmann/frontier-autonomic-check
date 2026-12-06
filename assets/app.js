(() => {
  const BOOKING_URL = 'https://frontierneurology.co.kr';
  const MAP_URL = 'https://naver.me/Gow48nRK';
  const MAP_PIN_ICON = '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21.5s-7-6.35-7-11.3a7 7 0 1 1 14 0c0 4.95-7 11.3-7 11.3z"/><circle cx="12" cy="10" r="2.7"/></svg>';

  const AXES = {
    command: {
      key: 'command',
      step: 0,
      name: '지휘부 · 뇌',
      short: '지휘부',
      sub: '뇌',
      color: '#5A6FF0',
      summaryOk: '생각의 브레이크가 비교적 잘 작동하고 있습니다.',
      summaryMid: '긴장 스위치가 쉽게 켜지고 머리가 피로해지기 쉬운 상태입니다.',
      summaryHigh: '뇌의 경계 모드가 오래 켜져 있어 불안·예민·멍함이 쌓였습니다.'
    },
    relay: {
      key: 'relay',
      step: 1,
      name: '중계소 · 뇌간',
      short: '중계소',
      sub: '뇌간',
      color: '#7B57E0',
      summaryOk: '자세·호흡·심박을 맞추는 반사 조율이 안정적입니다.',
      summaryMid: '자세 변화나 피로가 겹칠 때 어지럼·두근거림이 올라오기 쉽습니다.',
      summaryHigh: '뇌와 몸을 잇는 자동 조율 스위치가 자주 흔들리는 신호입니다.'
    },
    field: {
      key: 'field',
      step: 2,
      name: '현장팀 · 말초',
      short: '현장팀',
      sub: '말초',
      color: '#B44AC9',
      summaryOk: '위장·혈관·근육 쪽 과긴장 반응은 크지 않습니다.',
      summaryMid: '스트레스 반응이 소화불량이나 목·어깨 뭉침으로 곧장 드러납니다.',
      summaryHigh: '말초 혈관과 위장·근육이 과도한 긴장 명령을 그대로 받고 있습니다.'
    },
    soil: {
      key: 'soil',
      step: 3,
      name: '토양 · 회복 바탕',
      short: '토양',
      sub: '회복',
      color: '#3F2B96',
      summaryOk: '수면과 기초 회복력이 버텨 주고 있습니다.',
      summaryMid: '회복 속도가 소모 속도를 못 따라가 피로가 누적되는 흐름입니다.',
      summaryHigh: '신경이 버틸 기초 체력과 회복 바탕이 바닥나 방전이 빠릅니다.'
    }
  };

  const FREQ_OPTIONS = [
    { value: 0, label: '전혀 없다', sub: '최근 2주간 거의 없었음' },
    { value: 1, label: '가끔 그렇다', sub: '주 1~2회 정도' },
    { value: 2, label: '자주 그렇다', sub: '일주일 절반 이상' },
    { value: 3, label: '거의 매일 그렇다', sub: '하루가 멀다 하고 느낌' }
  ];

  const RF_OPTIONS = [
    { value: 1, label: '예, 해당합니다' },
    { value: 0, label: '아니오, 해당하지 않습니다' }
  ];

  const QUESTIONS = [
    // 지휘부 · 뇌
    { id: 1, axis: 'command', kind: 'freq', text: '자려고 누우면 오늘 있었던 일이나 내일 걱정이 꼬리를 물고 안 멈춘다' },
    { id: 2, axis: 'command', kind: 'freq', text: '별일 아닌 소리나 빛, 사람 많은 곳에서 머리가 금방 예민해지고 피곤해진다' },
    { id: 3, axis: 'command', kind: 'freq', text: '특별한 이유 없이 마음이 불안하거나 가라앉고, 머리에 안개 낀 것처럼 멍한 날이 잦다' },
    // 중계소 · 뇌간
    { id: 4, axis: 'relay', kind: 'freq', text: '앉았다 일어날 때 눈앞이 아찔하거나, 걸을 때 땅이 살짝 뜨는 것처럼 중심이 흔들린다' },
    { id: 5, axis: 'relay', kind: 'freq', text: '가만히 있는데도 심장이 갑자기 빨리 뛰거나 숨이 자연스럽게 안 쉬어지는 느낌이 든다' },
    { id: 6, axis: 'relay', kind: 'freq', text: '몸은 녹초인데 잠들려다 깜짝 놀라 깨거나, 평소 안 들리던 심장 소리·귀 울림이 유독 크게 느껴진다' },
    // 현장팀 · 말초
    { id: 7, axis: 'field', kind: 'freq', text: '조금만 신경을 써도 속이 더부룩하고 얹히거나, 설사와 변비를 오간다' },
    { id: 8, axis: 'field', kind: 'freq', text: '손발이 유독 차갑다가도 얼굴이나 상체로 열이 확 오르고 식은땀이 난다' },
    { id: 9, axis: 'field', kind: 'freq', text: '뒷목과 어깨가 돌처럼 뭉쳐 있고, 관자놀이·뒤통수를 조이는 두통이 자주 온다' },
    // 토양 · 회복 바탕
    { id: 10, axis: 'soil', kind: 'freq', text: '7~8시간을 자고 일어나도 개운한 날이 거의 없고, 아침부터 몸이 무겁다' },
    { id: 11, axis: 'soil', kind: 'freq', text: '오후만 되면 배터리가 방전된 것처럼 급격히 가라앉고 집중이 끊긴다' },
    { id: 12, axis: 'soil', kind: 'freq', text: '입병이나 감기, 피부 트러블, 방광염 같은 잔병치레가 잦고 한 번 앓으면 오래 간다' },
    // Red Flag
    { id: 13, axis: 'redflag', kind: 'rf', label: '실신 또는 실신 전조', text: '눈앞이 캄캄해지며 쓰러질 뻔했거나, 실제로 정신을 잃고 쓰러진 적이 있다' },
    { id: 14, axis: 'redflag', kind: 'rf', label: '흉통·부정맥 의심·호흡곤란', text: '가슴이 쥐어짜듯 아프거나 맥박이 건너뛰는 느낌, 숨이 차오르는 증상이 같이 온다' },
    { id: 15, axis: 'redflag', kind: 'rf', label: '급성 신경학적 이상 신호', text: '한쪽 팔다리에 힘이 빠지거나 말이 어눌해지고, 갑자기 망치로 맞은 듯 심한 두통·시야 이상이 있었다' },
    { id: 16, axis: 'redflag', kind: 'rf', label: '중등도 이상 기능 저하·체중 감소', text: '최근 2주 넘게 일상생활이 버거울 만큼 불면·우울·불안이 이어지거나, 이유 없이 체중이 눈에 띄게 빠졌다' }
  ];

  const AXIS_INSIGHTS = {
    command: {
      title: '머리에서 비상벨이 안 꺼지는 상태예요',
      copy: '실제 위험이 없는데도 뇌의 경계 회로가 계속 작동하면, 잠자리에 들어서도 생각이 멈추지 않고 몸 전체에 긴장 신호를 내리게 됩니다. 마음을 다잡으려 애쓰기보다 뇌의 과각성을 가라앉히는 접근이 먼저입니다.'
    },
    relay: {
      title: '뇌와 몸 사이 신호 조율이 흔들리고 있어요',
      copy: '일어날 때 혈압을 맞추고, 심박과 호흡의 리듬을 자동으로 조율하는 뇌간(중계소) 쪽 부담이 두드러집니다. 단순히 기분 탓으로 넘기기보다 기립 반응과 전정·자율신경 균형을 함께 확인해 보는 편이 좋습니다.'
    },
    field: {
      title: '장기와 혈관이 과긴장 명령을 그대로 받고 있어요',
      copy: '위장이 자주 얹히거나 손발 냉감·상열감, 뒷목 뭉침처럼 몸의 말초 기관이 먼저 아우성을 치는 유형입니다. 증상이 있는 장기만 따로 검사하면 ‘정상’으로 나오기 쉬워, 전체 자율신경 흐름을 같이 봐야 합니다.'
    },
    soil: {
      title: '신경이 버틸 기초 체력과 바탕이 바닥났어요',
      copy: '자도 자도 개운하지 않고 오후에 급격히 방전되는 것은, 자율신경이 제자리를 지킬 에너지와 회복 바탕(수면·호르몬·면역·대사)이 고갈됐다는 신호입니다. 이 상태에서는 쉬어도 회복이 더뎌 원인을 짚어 보는 것이 안전합니다.'
    }
  };

  const state = {
    idx: 0,
    answers: Array(QUESTIONS.length).fill(null),
    locked: false
  };

  const el = {
    start: document.getElementById('screen-start'),
    quiz: document.getElementById('screen-quiz'),
    result: document.getElementById('screen-result'),
    startBtn: document.getElementById('startBtn'),
    backBtn: document.getElementById('backBtn'),
    topRetestBtn: document.getElementById('topRetestBtn'),
    qCount: document.getElementById('qCount'),
    progressBar: document.getElementById('progressBar'),
    stepPills: document.getElementById('stepPills'),
    qStage: document.getElementById('qStage'),
    qAxis: document.getElementById('qAxis'),
    rfBanner: document.getElementById('rfBanner'),
    qText: document.getElementById('qText'),
    qHint: document.getElementById('qHint'),
    options: document.getElementById('options'),
    resultMain: document.getElementById('resultMain')
  };

  function showScreen(name) {
    el.start.hidden = name !== 'start';
    el.quiz.hidden = name !== 'quiz';
    el.result.hidden = name !== 'result';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderQuestion() {
    const q = QUESTIONS[state.idx];
    const total = QUESTIONS.length;
    el.qCount.textContent = `${state.idx + 1} / ${total}`;
    el.progressBar.style.width = `${((state.idx + 1) / total) * 100}%`;

    const currentStep = q.kind === 'rf' ? 4 : AXES[q.axis].step;
    el.stepPills.querySelectorAll('span').forEach((pill, i) => {
      pill.classList.toggle('active', i === currentStep);
      pill.classList.toggle('done', i < currentStep);
    });

    if (q.kind === 'rf') {
      el.qAxis.textContent = '진료 필요 신호 확인';
      el.qAxis.classList.add('is-rf');
      el.rfBanner.hidden = false;
      el.qHint.textContent = '해당하는 경험이 한 번이라도 있었다면 ‘예’를 선택해 주세요.';
    } else {
      el.qAxis.textContent = AXES[q.axis].name;
      el.qAxis.classList.remove('is-rf');
      el.rfBanner.hidden = true;
      el.qHint.textContent = '최근 2주를 떠올려 가장 가까운 답을 골라 주세요.';
    }

    // Re-trigger subtle transition
    el.qStage.style.animation = 'none';
    void el.qStage.offsetWidth;
    el.qStage.style.animation = '';

    el.qText.textContent = q.text;

    const opts = q.kind === 'rf' ? RF_OPTIONS : FREQ_OPTIONS;
    const saved = state.answers[state.idx];
    el.options.innerHTML = '';

    opts.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt-card' + (saved === opt.value ? ' selected' : '');
      btn.innerHTML = `
        <span>
          <span class="opt-label">${opt.label}</span>
          ${opt.sub ? `<span class="opt-sub">${opt.sub}</span>` : ''}
        </span>
        <span class="opt-check" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      `;
      btn.addEventListener('click', () => handleSelect(opt.value, btn));
      el.options.appendChild(btn);
    });
  }

  function handleSelect(val, btnEl) {
    if (state.locked) return;
    state.locked = true;
    state.answers[state.idx] = val;

    el.options.querySelectorAll('.opt-card').forEach((b) => b.classList.remove('selected'));
    btnEl.classList.add('selected');

    setTimeout(() => {
      state.locked = false;
      if (state.idx < QUESTIONS.length - 1) {
        state.idx += 1;
        renderQuestion();
      } else {
        renderResult();
        showScreen('result');
      }
    }, 220);
  }

  function axisStatus(score) {
    if (score <= 2) return { cls: 'ok', label: '안정', descKey: 'summaryOk' };
    if (score <= 5) return { cls: 'mid', label: '부담 누적', descKey: 'summaryMid' };
    return { cls: 'high', label: '집중 관리 필요', descKey: 'summaryHigh' };
  }

  function buildRadarSvg(scores) {
    const cx = 150;
    const cy = 132;
    const maxR = 82;
    const order = [
      { key: 'command', label: '지휘부', sub: '뇌', dx: 0, dy: -1, lx: 0, ly: -18, anchor: 'middle' },
      { key: 'relay', label: '중계소', sub: '뇌간', dx: 1, dy: 0, lx: 14, ly: 2, anchor: 'start' },
      { key: 'field', label: '현장팀', sub: '말초', dx: 0, dy: 1, lx: 0, ly: 22, anchor: 'middle' },
      { key: 'soil', label: '토양', sub: '회복', dx: -1, dy: 0, lx: -14, ly: 2, anchor: 'end' }
    ];

    const gridPolys = [0.33, 0.66, 1].map((ratio) => {
      const pts = order.map((o) => `${cx + o.dx * maxR * ratio},${cy + o.dy * maxR * ratio}`).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="#E4E7F2" stroke-width="1"/>`;
    }).join('');

    const crossLines = `
      <line x1="${cx}" y1="${cy - maxR}" x2="${cx}" y2="${cy + maxR}" stroke="#E4E7F2" stroke-width="1"/>
      <line x1="${cx - maxR}" y1="${cy}" x2="${cx + maxR}" y2="${cy}" stroke="#E4E7F2" stroke-width="1"/>
    `;

    const dataPts = order.map((o) => {
      const ratio = Math.max(0.14, scores[o.key] / 9);
      return { x: cx + o.dx * maxR * ratio, y: cy + o.dy * maxR * ratio };
    });

    const polyStr = dataPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const dots = dataPts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#5E42E0" stroke="#FFFFFF" stroke-width="2"/>`).join('');

    const labels = order.map((o) => {
      const x = cx + o.dx * maxR + o.lx;
      const y = cy + o.dy * maxR + o.ly;
      return `
        <text x="${x}" y="${y - 4}" text-anchor="${o.anchor}" font-size="12.5" font-weight="700" fill="#171724">${o.label}</text>
        <text x="${x}" y="${y + 11}" text-anchor="${o.anchor}" font-size="11" font-weight="500" fill="#7C8094">${o.sub} ${scores[o.key]}/9</text>
      `;
    }).join('');

    return `
      <svg class="radar-svg" viewBox="0 0 300 264" role="img" aria-label="자율신경 4축 균형 차트">
        ${gridPolys}
        ${crossLines}
        <polygon points="${polyStr}" fill="rgba(94, 66, 224, 0.22)" stroke="#5E42E0" stroke-width="2.2" stroke-linejoin="round"/>
        ${dots}
        ${labels}
      </svg>
    `;
  }

  function renderResult() {
    const scores = { command: 0, relay: 0, field: 0, soil: 0 };
    const redFlags = [];

    QUESTIONS.forEach((q, i) => {
      const ans = state.answers[i] ?? 0;
      if (q.kind === 'rf') {
        if (ans === 1) redFlags.push(q.label);
      } else {
        scores[q.axis] += ans;
      }
    });

    const entries = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topScore = entries[0][1];
    const topAxes = entries.filter(([, s]) => s === topScore).map(([k]) => k);
    const totalScore = entries.reduce((acc, [, s]) => acc + s, 0);

    let insightTitle = '';
    let insightCopy = '';
    let insightKicker = '4축 점검 결과';

    if (totalScore <= 7) {
      insightKicker = '전반적으로 안정적인 흐름';
      insightTitle = '네 축 모두 큰 무리 없이 균형을 지키고 있어요';
      insightCopy = '지금은 자율신경 네 축에 쌓인 피로가 크지 않은 편입니다. 다만 수면 리듬이 깨지거나 스트레스가 몰리는 시기에는 가장 약한 고리부터 흔들릴 수 있으니, 평소의 회복 습관을 잘 지켜 주세요.';
    } else if (topAxes.length === 1) {
      const k = topAxes[0];
      insightKicker = `가장 지친 축 · ${AXES[k].name}`;
      insightTitle = AXIS_INSIGHTS[k].title;
      insightCopy = AXIS_INSIGHTS[k].copy;
    } else {
      const names = topAxes.map((k) => AXES[k].short).join('·');
      insightKicker = `복합 부담 · ${names}`;
      insightTitle = `${names} 축에 부담이 동시에 쌓여 있어요`;
      insightCopy = '한 곳의 문제라기보다 여러 축이 맞물려 서로를 지치게 만드는 상태입니다. 어느 한 증상만 가라앉히기보다, 뇌·뇌간·말초·회복 바탕 중 어디서 출발했는지 순서대로 짚어 보는 것이 좋습니다.';
    }

    const rfHtml = redFlags.length > 0 ? `
      <section class="rf-alert-card" aria-label="진료 우선 확인 안내">
        <span class="rf-kicker">먼저 확인해 주세요</span>
        <h2 class="rf-title">스스로 관리하기 전에, 의사에게 먼저 확인받아야 할 신호가 있어요</h2>
        <p class="rf-desc">아래 항목은 단순한 컨디션 저하로 넘기기보다, 다른 신경과·내과 질환을 감별하기 위해 전문의 진료를 권하는 신호입니다. 해당한다고 모두 심각한 것은 아니지만 확인은 미루지 마세요.</p>
        <ul class="rf-list">
          ${redFlags.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        <a class="btn primary" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">프론티어신경과 진료·상담 예약하기</a>
        <p class="rf-119">갑자기 한쪽 팔다리에 힘이 빠지거나 말이 어눌해지고, 의식이 흐려지는 경우에는 바로 119에 연락하거나 가까운 응급실을 이용해 주세요.</p>
      </section>
    ` : '';

    const axisRowsHtml = Object.keys(AXES).map((k) => {
      const ax = AXES[k];
      const sc = scores[k];
      const st = axisStatus(sc);
      const pct = Math.round((sc / 9) * 100);
      return `
        <div class="axis-row">
          <div class="axis-row-top">
            <span class="axis-row-name">${ax.name}</span>
            <div class="axis-row-right">
              <span class="axis-score">${sc} / 9</span>
              <span class="status-pill ${st.cls}">${st.label}</span>
            </div>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${ax.color}"></div></div>
          <p class="axis-row-desc">${ax[st.descKey]}</p>
        </div>
      `;
    }).join('');

    el.resultMain.innerHTML = `
      ${rfHtml}
      <section class="summary-hero">
        <span class="summary-kicker">${insightKicker}</span>
        <h1 class="summary-title">${insightTitle}</h1>
        <p class="summary-copy">${insightCopy}</p>
      </section>

      <section class="panel-card">
        <div class="panel-head">
          <h2>내 몸의 4축 균형표</h2>
          <span>점수가 높을수록 부담이 큼</span>
        </div>
        <div class="radar-wrap">${buildRadarSvg(scores)}</div>
        <div class="axis-rows">${axisRowsHtml}</div>
      </section>

      <section class="doctor-note">
        <span class="doctor-tag">신경과 전문의 김승재 원장의 한마디</span>
        <h2>‘자율신경실조증’은 1순위 진단이 아닙니다</h2>
        <p>자율신경실조증이라는 이름 뒤에는 실제로 치료 가능한 신경과 질환이 숨어 있는 경우가 많습니다. 혼자 참거나 막연히 영양제만 늘리기 전에, 정확히 어느 축부터 흔들렸는지 객관적인 검사로 확인해 보세요.</p>
        <div class="cta-stack">
          ${redFlags.length === 0 ? `<a class="btn primary" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">프론티어신경과 상담·예약하기</a>` : ''}
          <a class="btn naver" href="${MAP_URL}" target="_blank" rel="noopener noreferrer" aria-label="네이버지도에서 프론티어신경과 위치 열기, 강남대로 331 (새 창)">${MAP_PIN_ICON}<span>네이버지도 열기<span class="naver-addr"> (강남대로 331)</span></span></a>
          <button class="btn ghost" id="retestBtn" type="button">테스트 다시 하기</button>
        </div>
      </section>

      <p class="disclaimer">이 결과는 의학적 진단이 아니라 스스로 상태를 점검하기 위한 참고용입니다. 답변 내용은 저장되거나 외부로 전송되지 않습니다.</p>
    `;

    const retestBtn = document.getElementById('retestBtn');
    if (retestBtn) retestBtn.addEventListener('click', resetTest);
  }

  function resetTest() {
    state.idx = 0;
    state.answers = Array(QUESTIONS.length).fill(null);
    state.locked = false;
    showScreen('start');
  }

  el.startBtn.addEventListener('click', () => {
    state.idx = 0;
    renderQuestion();
    showScreen('quiz');
  });

  el.backBtn.addEventListener('click', () => {
    if (state.idx === 0) {
      showScreen('start');
    } else {
      state.idx -= 1;
      renderQuestion();
    }
  });

  el.topRetestBtn.addEventListener('click', resetTest);
})();
