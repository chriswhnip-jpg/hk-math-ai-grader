import {
  CURRICULUM_TOPICS,
  SAMPLE_QUESTIONS,
  ERROR_TAG_OPTIONS,
  getTopicLabel,
  parseRubricItems
} from './curriculum.js';

const STORAGE_CONFIG_KEY = 'hk_math_ai_grader_config_v1';
const STORAGE_HISTORY_KEY = 'hk_math_ai_grader_history_v1';
const STORAGE_STUDENT_KEY = 'hk_math_ai_grader_student_v1';

// ================= APPLICATION STATE =================
const state = {
  mode: 'bank', // 'bank' | 'custom' | 'generated'
  gradingMode: 'ai', // 'ai' | 'self'
  filterLevel: 'all',
  filterStrand: 'all',
  selectedSampleId: SAMPLE_QUESTIONS[0].id,
  activeQuestion: { ...SAMPLE_QUESTIONS[0] },
  questionImages: [],
  answerImages: [],
  lastFocusedInput: null,
  isGrading: false,
  isGenerating: false,
  serverStatus: null,
  clientConfig: loadClientConfig(),
  studentProfile: loadStudentProfile(),
  history: loadHistory(),
  // Self-check state
  selfRubricItems: [],
  selfChecked: new Set(),
  selfErrorTags: new Set(),
  // Practice chain: [{ label, question, result, driveSynced }]
  chain: [],
  activeChainIndex: -1,
  gasScriptCode: ''
};

// ================= DOM REFERENCES =================
const $ = id => document.getElementById(id);

const els = {
  btnOpenSettings: $('btn-open-settings'),
  aiStatusText: $('ai-status-text'),
  btnOpenAnalytics: $('btn-open-analytics'),
  btnOpenHistory: $('btn-open-history'),
  historyCount: $('history-count'),

  stuClass: $('stu-class'),
  stuNo: $('stu-no'),
  stuName: $('stu-name'),
  driveBarStatus: $('drive-bar-status'),

  chainBar: $('chain-bar'),
  chainNodes: $('chain-nodes'),
  btnResetChain: $('btn-reset-chain'),

  tabBank: $('tab-bank'),
  tabCustom: $('tab-custom'),
  panelBank: $('panel-bank'),
  panelCustom: $('panel-custom'),
  filterLevel: $('filter-level'),
  filterStrand: $('filter-strand'),
  sampleList: $('sample-question-list'),

  customTopic: $('custom-topic'),
  customLang: $('custom-lang'),
  customMarks: $('custom-marks'),
  customQuestionText: $('custom-question-text'),
  customMarkingScheme: $('custom-marking-scheme'),
  dropzoneQuestion: $('dropzone-question'),
  inputQuestionFiles: $('input-question-files'),
  thumbsQuestion: $('thumbs-question'),

  activeQuestionBox: $('active-question-box'),
  activeQMeta: $('active-q-meta'),
  activeQPrompt: $('active-q-prompt'),
  activeQWeakness: $('active-q-weakness'),
  activeQHintWrap: $('active-q-hint-wrap'),
  btnToggleHint: $('btn-toggle-hint'),
  activeQHintContent: $('active-q-hint-content'),

  tabGradeAi: $('tab-grade-ai'),
  tabGradeSelf: $('tab-grade-self'),
  panelGradeAi: $('panel-grade-ai'),
  panelGradeSelf: $('panel-grade-self'),

  dropzoneAnswer: $('dropzone-answer'),
  inputAnswerFiles: $('input-answer-files'),
  thumbsAnswer: $('thumbs-answer'),
  symbolBar: $('symbol-bar'),
  studentSteps: $('student-steps'),
  studentFinalAnswer: $('student-final-answer'),
  submitError: $('submit-error'),
  btnGrade: $('btn-grade'),
  btnGradeLabel: $('btn-grade-label'),

  selfScoreLive: $('self-score-live'),
  selfRefSolution: $('self-ref-solution'),
  selfRefAnswer: $('self-ref-answer'),
  selfRubricList: $('self-rubric-list'),
  selfErrorTags: $('self-error-tags'),
  selfReflection: $('self-reflection'),
  btnSubmitSelf: $('btn-submit-self'),

  reportEmpty: $('report-empty'),
  reportLoading: $('report-loading'),
  reportLoadingText: $('report-loading-text'),
  reportResult: $('report-result'),
  reportDriveBadge: $('report-drive-badge'),
  btnExportCurrentPdf: $('btn-export-current-pdf'),
  reportNotice: $('report-notice'),
  scoreRingFg: $('score-ring-fg'),
  scorePctText: $('score-pct-text'),
  scoreFraction: $('score-fraction'),
  scoreCaption: $('score-caption'),
  scoreTags: $('score-tags'),
  stepMarksList: $('step-marks-list'),
  diagStrength: $('diag-strength'),
  diagError: $('diag-error'),
  solutionDetails: $('solution-details'),
  workedSolution: $('worked-solution'),
  finalAnswerBar: $('final-answer-bar'),
  similarFocusText: $('similar-focus-text'),

  settingsModal: $('settings-modal'),
  btnCloseSettings: $('btn-close-settings'),
  btnCancelSettings: $('btn-cancel-settings'),
  btnSaveSettings: $('btn-save-settings'),
  tabCfgAi: $('tab-cfg-ai'),
  tabCfgGdrive: $('tab-cfg-gdrive'),
  panelCfgAi: $('panel-cfg-ai'),
  panelCfgGdrive: $('panel-cfg-gdrive'),
  cfgGeminiFields: $('cfg-gemini-fields'),
  cfgOpenaiFields: $('cfg-openai-fields'),
  cfgGeminiKey: $('cfg-gemini-key'),
  cfgGeminiModel: $('cfg-gemini-model'),
  cfgOpenaiBase: $('cfg-openai-base'),
  cfgOpenaiKey: $('cfg-openai-key'),
  cfgOpenaiModel: $('cfg-openai-model'),
  cfgGdriveUrl: $('cfg-gdrive-url'),
  cfgGdriveSecret: $('cfg-gdrive-secret'),
  cfgGdriveAutoSync: $('cfg-gdrive-autosync'),
  cfgGdriveImages: $('cfg-gdrive-images'),
  btnTestGdrive: $('btn-test-gdrive'),
  btnCopyGas: $('btn-copy-gas'),
  gdriveTestResult: $('gdrive-test-result'),
  gasCodePreview: $('gas-code-preview'),
  cfgSaveServer: $('cfg-save-server'),
  serverGeminiHint: $('server-gemini-hint'),
  serverOpenaiHint: $('server-openai-hint'),

  analyticsModal: $('analytics-modal'),
  btnCloseAnalytics: $('btn-close-analytics'),
  btnDoneAnalytics: $('btn-done-analytics'),
  analyticsClassFilter: $('analytics-class-filter'),
  btnSyncAllDrive: $('btn-sync-all-drive'),
  btnExportCsv: $('btn-export-csv'),
  analyticsSyncBanner: $('analytics-sync-banner'),
  kpiTotal: $('kpi-total'),
  kpiStudents: $('kpi-students'),
  kpiAvg: $('kpi-avg'),
  kpiPass: $('kpi-pass'),
  analyticsErrorBars: $('analytics-error-bars'),
  analyticsTopicTbody: $('analytics-topic-tbody'),
  analyticsRecordsTbody: $('analytics-records-tbody'),

  historyDrawer: $('history-drawer'),
  historyFilter: $('history-filter'),
  btnExportHistoryPdf: $('btn-export-history-pdf'),
  btnCloseHistory: $('btn-close-history'),
  btnDoneHistory: $('btn-done-history'),
  btnClearHistory: $('btn-clear-history'),
  historyList: $('history-list'),

  printNotebook: $('print-notebook')
};

// ================= STORAGE HELPERS =================
function loadClientConfig() {
  const defaults = {
    provider: 'gemini',
    geminiApiKey: '',
    geminiModel: 'gemini-2.5-flash',
    openaiApiKey: '',
    openaiBaseUrl: 'https://api.openai.com/v1',
    openaiModel: 'gpt-4o-mini',
    gdriveWebhookUrl: '',
    gdriveSecret: '',
    gdriveAutoSync: true,
    gdriveIncludeImages: false
  };
  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

function saveClientConfig(cfg) {
  state.clientConfig = cfg;
  try {
    localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(cfg));
  } catch {
    // ignore quota issues
  }
}

function loadStudentProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_STUDENT_KEY);
    return raw ? JSON.parse(raw) : { className: '', studentNo: '', studentName: '' };
  } catch {
    return { className: '', studentNo: '', studentName: '' };
  }
}

function saveStudentProfile() {
  state.studentProfile = {
    className: els.stuClass.value.trim(),
    studentNo: els.stuNo.value.trim(),
    studentName: els.stuName.value.trim()
  };
  try {
    localStorage.setItem(STORAGE_STUDENT_KEY, JSON.stringify(state.studentProfile));
  } catch {
    // ignore
  }
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persistHistory() {
  try {
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(state.history.slice(0, 40)));
  } catch {
    // ignore
  }
  els.historyCount.textContent = String(state.history.length);
}

// ================= KATEX & SAFE HELPERS =================
function renderMath(el) {
  if (!el) return;
  const doRender = () => {
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          throwOnError: false,
          strict: false
        });
      } catch {
        // graceful fallback
      }
    }
  };
  if (typeof window.renderMathInElement === 'function') {
    doRender();
  } else {
    setTimeout(doRender, 450);
  }
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function parseJsonSafe(resp) {
  const text = await resp.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`伺服器回應格式異常（HTTP ${resp.status}），請稍後再試。`);
  }
}

// ================= IMAGE COMPRESSION =================
function compressImageFile(file, maxDim = 1600, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => reject(new Error('圖片載入失敗'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('讀取圖片失敗'));
    reader.readAsDataURL(file);
  });
}

async function handleImageFiles(fileList, targetKey) {
  const files = Array.from(fileList || []).filter(f => f.type.startsWith('image/'));
  if (!files.length) return;
  const arr = targetKey === 'question' ? state.questionImages : state.answerImages;
  for (const file of files) {
    if (arr.length >= 4) break;
    try {
      const dataUrl = await compressImageFile(file);
      arr.push(dataUrl);
    } catch {
      // skip invalid file
    }
  }
  renderThumbnails(targetKey);
}

function renderThumbnails(targetKey) {
  const arr = targetKey === 'question' ? state.questionImages : state.answerImages;
  const container = targetKey === 'question' ? els.thumbsQuestion : els.thumbsAnswer;
  container.innerHTML = '';
  arr.forEach((src, idx) => {
    const item = document.createElement('div');
    item.className = 'thumb-item';
    item.innerHTML = `<img src="${src}" alt="上傳圖片 ${idx + 1}" /><button type="button" class="thumb-remove" aria-label="移除圖片">&times;</button>`;
    item.querySelector('.thumb-remove').addEventListener('click', () => {
      arr.splice(idx, 1);
      renderThumbnails(targetKey);
    });
    container.appendChild(item);
  });
}

// ================= CURRICULUM & QUESTION RENDERING =================
function populateCustomTopicSelect() {
  const junior = CURRICULUM_TOPICS.filter(t => t.level === 'junior');
  const senior = CURRICULUM_TOPICS.filter(t => t.level === 'senior');
  els.customTopic.innerHTML = `
    <option value="">自動由 AI 辨識課題</option>
    <optgroup label="高中 HKDSE 必修部分（中四至中六）">
      ${senior.map(t => `<option value="${t.id}">${escapeHtml(t.name)}</option>`).join('')}
    </optgroup>
    <optgroup label="初中必修部分（中一至中三）">
      ${junior.map(t => `<option value="${t.id}">${escapeHtml(t.name)}</option>`).join('')}
    </optgroup>
  `;
}

function renderSampleQuestionList() {
  const filtered = SAMPLE_QUESTIONS.filter(q => {
    const okLevel = state.filterLevel === 'all' || q.level === state.filterLevel;
    const okStrand = state.filterStrand === 'all' || q.strand === state.filterStrand;
    return okLevel && okStrand;
  });

  if (!filtered.length) {
    els.sampleList.innerHTML = '<div style="padding:14px; font-size:13px; color:var(--ink-muted); text-align:center;">此篩選條件下暫無示範題，可切換至「自訂／影相任意題」輸入任何題目。</div>';
    return;
  }

  els.sampleList.innerHTML = filtered
    .map(q => {
      const selected = state.mode === 'bank' && state.selectedSampleId === q.id;
      return `
        <button type="button" class="q-item ${selected ? 'is-selected' : ''}" data-qid="${q.id}" role="option" aria-selected="${selected}">
          <div class="q-item-main">
            <div class="q-item-title">${escapeHtml(q.title)}</div>
            <div class="q-item-meta">${escapeHtml(getTopicLabel(q.topicId))}</div>
          </div>
          <span class="q-item-marks">${q.marks} 分</span>
        </button>
      `;
    })
    .join('');

  els.sampleList.querySelectorAll('.q-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = SAMPLE_QUESTIONS.find(item => item.id === btn.dataset.qid);
      if (!q) return;
      state.selectedSampleId = q.id;
      state.mode = 'bank';
      state.activeQuestion = { ...q };
      state.chain = [];
      state.activeChainIndex = -1;
      clearStudentInputs();
      renderChainBar();
      renderSampleQuestionList();
      renderActiveQuestionCard();
      rebuildSelfCheckPanel();
      showEmptyReport();
    });
  });
}

function renderActiveQuestionCard() {
  if (state.mode === 'custom') {
    els.activeQuestionBox.hidden = true;
    return;
  }

  const q = state.activeQuestion;
  if (!q) {
    els.activeQuestionBox.hidden = true;
    return;
  }

  els.activeQuestionBox.hidden = false;

  const tags = [];
  if (q.isGenerated) {
    tags.push(`<span class="meta-tag is-generated">類題練習 · ${escapeHtml(q.difficultyLabel || '同級類題')}</span>`);
  }
  if (q.verified) {
    tags.push(`<span class="meta-tag is-verified">已雙重驗算 ✓</span>`);
  }
  const topicText = q.topicName || getTopicLabel(q.topicId);
  tags.push(`<span class="meta-tag">${escapeHtml(topicText)}</span>`);
  tags.push(`<span class="meta-tag">滿分 ${q.marks || 5} 分</span>`);
  els.activeQMeta.innerHTML = tags.join('');

  els.activeQPrompt.textContent = q.prompt || '';
  renderMath(els.activeQPrompt);

  if (q.targetWeakness) {
    els.activeQWeakness.hidden = false;
    els.activeQWeakness.textContent = `本題重點針對：${q.targetWeakness}`;
  } else {
    els.activeQWeakness.hidden = true;
  }

  if (q.hints) {
    els.activeQHintWrap.hidden = false;
    els.activeQHintContent.hidden = true;
    els.btnToggleHint.textContent = '顯示解題提示';
    els.activeQHintContent.textContent = q.hints;
    renderMath(els.activeQHintContent);
  } else {
    els.activeQHintWrap.hidden = true;
  }
}

function setMode(nextMode) {
  state.mode = nextMode;
  const isCustom = nextMode === 'custom';
  els.tabBank.classList.toggle('is-active', !isCustom);
  els.tabBank.setAttribute('aria-selected', String(!isCustom));
  els.tabCustom.classList.toggle('is-active', isCustom);
  els.tabCustom.setAttribute('aria-selected', String(isCustom));
  els.panelBank.hidden = isCustom;
  els.panelCustom.hidden = !isCustom;
  renderActiveQuestionCard();
  rebuildSelfCheckPanel();
}

function setGradingMode(next) {
  state.gradingMode = next;
  const isSelf = next === 'self';
  els.tabGradeAi.classList.toggle('is-active', !isSelf);
  els.tabGradeAi.setAttribute('aria-selected', String(!isSelf));
  els.tabGradeSelf.classList.toggle('is-active', isSelf);
  els.tabGradeSelf.setAttribute('aria-selected', String(isSelf));
  els.panelGradeAi.hidden = isSelf;
  els.panelGradeSelf.hidden = !isSelf;
  if (isSelf) rebuildSelfCheckPanel();
}

function clearStudentInputs() {
  els.studentSteps.value = '';
  els.studentFinalAnswer.value = '';
  els.selfReflection.value = '';
  state.answerImages = [];
  state.selfChecked = new Set();
  state.selfErrorTags = new Set();
  renderThumbnails('answer');
  els.submitError.hidden = true;
}

// ================= STUDENT SELF-CHECK MARKING SCHEME =================
function getEffectiveQuestionForSelfCheck() {
  if (state.mode === 'custom') {
    const topicId = els.customTopic.value;
    return {
      title: '自訂數學題目',
      topicId,
      topicName: topicId ? getTopicLabel(topicId) : '中學數學（必修部分）',
      marks: Number(els.customMarks.value) || 5,
      prompt: els.customQuestionText.value.trim() || '（自訂題目）',
      markingScheme: els.customMarkingScheme.value.trim(),
      workedSolution: els.customMarkingScheme.value.trim() || '請對照老師提供或教科書的標準步驟逐項核對。',
      finalAnswer: ''
    };
  }
  return state.activeQuestion;
}

function rebuildSelfCheckPanel() {
  const q = getEffectiveQuestionForSelfCheck();
  state.selfRubricItems = parseRubricItems(q);
  state.selfChecked = new Set();
  state.selfErrorTags = new Set();

  els.selfRefSolution.textContent = q.workedSolution || q.markingScheme || '（如屬自訂題目，可於上方「進階選項」貼入 Marking Scheme）';
  els.selfRefAnswer.textContent = q.finalAnswer ? `標準答案：${q.finalAnswer}` : '請核對每一步 M 分（方法分）與 A 分（答案分）';

  els.selfRubricList.innerHTML = state.selfRubricItems
    .map((item, idx) => `
      <label class="rubric-check-item" data-ridx="${idx}">
        <input type="checkbox" data-ridx="${idx}" />
        <div class="rubric-crit-text math-body">
          <span class="rubric-part-tag">${escapeHtml(item.part)}</span>${escapeHtml(item.criterion)}
        </div>
        <span class="step-mark-badge">${escapeHtml(item.markType)}</span>
      </label>
    `)
    .join('');

  els.selfRubricList.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      const idx = Number(cb.dataset.ridx);
      const row = cb.closest('.rubric-check-item');
      if (cb.checked) {
        state.selfChecked.add(idx);
        row?.classList.add('is-checked');
      } else {
        state.selfChecked.delete(idx);
        row?.classList.remove('is-checked');
      }
      updateSelfScoreLive();
    });
  });

  // Error tag picker
  els.selfErrorTags.innerHTML = ERROR_TAG_OPTIONS.map(
    tag => `<button type="button" class="tag-toggle-btn" data-etag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`
  ).join('');
  els.selfErrorTags.querySelectorAll('.tag-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.dataset.etag;
      if (state.selfErrorTags.has(tag)) {
        state.selfErrorTags.delete(tag);
        btn.classList.remove('is-selected');
      } else {
        state.selfErrorTags.add(tag);
        btn.classList.add('is-selected');
      }
    });
  });

  updateSelfScoreLive();
  renderMath(els.panelGradeSelf);
}

function updateSelfScoreLive() {
  const totalPossible = state.selfRubricItems.reduce((s, it) => s + Number(it.marks || 1), 0) || 5;
  let earned = 0;
  state.selfRubricItems.forEach((it, idx) => {
    if (state.selfChecked.has(idx)) earned += Number(it.marks || 1);
  });
  const pct = Math.round((earned / totalPossible) * 100);
  els.selfScoreLive.textContent = `${earned} / ${totalPossible} 分 (${pct}%)`;
}

async function handleSelfCheckSubmit() {
  const q = getEffectiveQuestionForSelfCheck();
  const totalPossible = state.selfRubricItems.reduce((s, it) => s + Number(it.marks || 1), 0) || Number(q.marks) || 5;
  let scoreEarned = 0;
  const missedCriteria = [];

  const stepMarks = state.selfRubricItems.map((it, idx) => {
    const ok = state.selfChecked.has(idx);
    const marks = Number(it.marks || 1);
    if (ok) scoreEarned += marks;
    else missedCriteria.push(`${it.part} ${it.criterion}`);
    return {
      part: it.part,
      criterion: it.criterion,
      markType: it.markType,
      marksPossible: marks,
      marksAwarded: ok ? marks : 0,
      awarded: ok,
      studentLine: ok ? '學生自核：已做到此步驟' : '學生自核：未做到或出錯',
      comment: ok ? '已取得此項分數' : '建議重溫此步驟並做一題類似題目鞏固'
    };
  });

  const percentage = Math.round((scoreEarned / totalPossible) * 100);
  const errorTags = Array.from(state.selfErrorTags);
  const reflection = els.selfReflection.value.trim();

  const result = {
    mode: 'self-check',
    gradingMethod: '學生自對 Marking Scheme',
    gradedBy: '學生自對 Marking Scheme 勾選計分',
    detectedQuestion: q.prompt,
    detectedTopic: q.topicName || getTopicLabel(q.topicId),
    maxMarks: totalPossible,
    scoreEarned,
    percentage,
    stepMarks,
    errorTags,
    strengths: scoreEarned > 0
      ? `已完成自我核對，成功掌握 ${stepMarks.filter(s => s.awarded).length} / ${stepMarks.length} 個關鍵得分點。`
      : '誠實核對得分點係進步嘅第一步，建議先細閱標準步驟再試一題較淺嘅類題！',
    errorDiagnosis: missedCriteria.length > 0
      ? `${reflection ? `自我筆記：${reflection}\n` : ''}漏分位置：${missedCriteria.slice(0, 2).join('；')}`
      : (reflection ? `全部得分點均已掌握！自我筆記：${reflection}` : '全部 M/A 得分點均已掌握，表現出色！'),
    workedSolution: q.workedSolution || q.markingScheme || '',
    finalAnswer: q.finalAnswer || '',
    nextPracticeFocus: errorTags.length > 0
      ? `重點改善「${errorTags.join('、')}」，重做同類型題目驗證`
      : (missedCriteria[0] ? `重點補強：${missedCriteria[0].slice(0, 48)}` : '挑戰進階變形題以鞏固滿分水平')
  };

  await finalizeGradedAttempt({
    resolvedQuestion: { ...q, marks: totalPossible },
    result,
    gradingMethod: '學生自對計分',
    images: []
  });
}

// ================= UNIFIED RECORD SAVING & GOOGLE DRIVE SYNC =================
async function finalizeGradedAttempt({ resolvedQuestion, result, gradingMethod, images = [] }) {
  if (state.chain.length === 0) {
    state.chain = [{ label: '原題', question: resolvedQuestion, result, driveSynced: false }];
    state.activeChainIndex = 0;
  } else if (state.activeChainIndex >= 0 && state.chain[state.activeChainIndex]) {
    state.chain[state.activeChainIndex].question = resolvedQuestion;
    state.chain[state.activeChainIndex].result = result;
  }

  const currentRoundLabel = state.chain[state.activeChainIndex]?.label || '原題';

  // Render report immediately
  renderChainBar();
  renderGradingReport(result, null);

  // Save to local history drawer
  const histEntry = {
    id: `rec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    roundLabel: currentRoundLabel,
    gradingMethod,
    question: resolvedQuestion,
    result
  };
  state.history.unshift(histEntry);
  persistHistory();
  renderHistoryDrawer();

  // Save to server class analytics + auto-sync to School Google Drive
  try {
    const resp = await fetch('/api/records', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: histEntry.id,
        createdAt: histEntry.createdAt,
        className: state.studentProfile.className || '未填班別',
        studentNo: state.studentProfile.studentNo || '',
        studentName: state.studentProfile.studentName || '匿名學生',
        topicName: result.detectedTopic || resolvedQuestion.topicName || getTopicLabel(resolvedQuestion.topicId),
        questionTitle: resolvedQuestion.title || result.detectedTopic || '數學練習',
        roundLabel: currentRoundLabel,
        gradingMethod,
        scoreEarned: result.scoreEarned,
        maxMarks: result.maxMarks,
        percentage: result.percentage,
        errorTags: result.errorTags || [],
        errorDiagnosis: result.errorDiagnosis || '',
        nextPracticeFocus: result.nextPracticeFocus || '',
        questionSnippet: String(resolvedQuestion.prompt || '').replace(/\$/g, '').slice(0, 180),
        images,
        clientConfig: state.clientConfig
      })
    });
    const saved = await parseJsonSafe(resp);
    if (saved.ok && state.chain[state.activeChainIndex]) {
      state.chain[state.activeChainIndex].driveSynced = Boolean(saved.driveSync?.ok);
      updateReportDriveBadge(saved.driveSync);
    }
  } catch {
    updateReportDriveBadge({ ok: false, error: '暫存於本機紀錄' });
  }
}

function updateReportDriveBadge(driveSync) {
  if (!driveSync) {
    els.reportDriveBadge.className = 'drive-sync-pill';
    els.reportDriveBadge.textContent = '正在寫入統計紀錄...';
    return;
  }
  if (driveSync.ok) {
    els.reportDriveBadge.className = 'drive-sync-pill is-synced';
    els.reportDriveBadge.textContent = `✓ 已自動同步至學校 Google Drive${driveSync.spreadsheetName ? `（${driveSync.spreadsheetName}）` : ''}`;
  } else if (driveSync.skipped) {
    els.reportDriveBadge.className = 'drive-sync-pill';
    els.reportDriveBadge.textContent = '✓ 已記入本機全班統計（可於設定連結學校 Google Drive）';
  } else {
    els.reportDriveBadge.className = 'drive-sync-pill';
    els.reportDriveBadge.textContent = `✓ 已記入本機統計（Drive 暫未同步：${String(driveSync.error || '').slice(0, 40)}）`;
  }
}

// ================= PRACTICE CHAIN BAR =================
function renderChainBar() {
  if (state.chain.length === 0) {
    els.chainBar.hidden = true;
    return;
  }
  els.chainBar.hidden = false;
  els.chainNodes.innerHTML = '';

  state.chain.forEach((node, idx) => {
    if (idx > 0) {
      const arrow = document.createElement('span');
      arrow.className = 'chain-arrow';
      arrow.textContent = '→';
      els.chainNodes.appendChild(arrow);
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    const isActive = idx === state.activeChainIndex;
    const isPassed = node.result && node.result.percentage >= 80;
    btn.className = `chain-node ${isActive ? 'is-active' : ''} ${isPassed ? 'is-passed' : ''}`;
    const scoreBadge = node.result
      ? `<span class="node-score">${node.result.scoreEarned}/${node.result.maxMarks}</span>`
      : `<span class="node-score">作答中</span>`;
    btn.innerHTML = `<span>${escapeHtml(node.label)}</span>${scoreBadge}`;
    btn.addEventListener('click', () => {
      state.activeChainIndex = idx;
      state.mode = node.question.isGenerated ? 'generated' : 'bank';
      state.activeQuestion = node.question;
      els.tabBank.classList.add('is-active');
      els.tabCustom.classList.remove('is-active');
      els.panelBank.hidden = node.question.isGenerated;
      els.panelCustom.hidden = true;
      renderActiveQuestionCard();
      rebuildSelfCheckPanel();
      renderChainBar();
      if (node.result) {
        renderGradingReport(node.result, { ok: node.driveSynced, skipped: !node.driveSynced });
      } else {
        showEmptyReport();
      }
    });
    els.chainNodes.appendChild(btn);
  });
}

// ================= GRADING REPORT RENDERING =================
function showEmptyReport() {
  els.reportEmpty.hidden = false;
  els.reportLoading.hidden = true;
  els.reportResult.hidden = true;
}

function showLoadingReport(message) {
  els.reportEmpty.hidden = true;
  els.reportLoading.hidden = false;
  els.reportResult.hidden = true;
  els.reportLoadingText.textContent = message;
}

function renderGradingReport(result, driveSync = null) {
  els.reportEmpty.hidden = true;
  els.reportLoading.hidden = true;
  els.reportResult.hidden = false;
  if (driveSync !== undefined) updateReportDriveBadge(driveSync);

  if (result.aiWarning) {
    els.reportNotice.hidden = false;
    els.reportNotice.innerHTML = `<span>${escapeHtml(result.aiWarning)}</span><button type="button" class="notice-link" id="inline-open-settings">檢查 AI 設定</button>`;
  } else if (result.mode === 'demo-fallback') {
    els.reportNotice.hidden = false;
    els.reportNotice.innerHTML = `<span>目前為<strong>示範評分模式</strong>（僅作關鍵數值比對）。填入 Gemini API Key 即可啟用手寫圖片視覺批改，或使用左側「學生自對 Marking Scheme 計分」。</span><button type="button" class="notice-link" id="inline-open-settings">立即設定</button>`;
  } else {
    els.reportNotice.hidden = true;
  }

  const inlineSettingsBtn = $('inline-open-settings');
  if (inlineSettingsBtn) {
    inlineSettingsBtn.addEventListener('click', () => openSettingsModal('ai'));
  }

  const pct = Math.max(0, Math.min(100, Number(result.percentage || 0)));
  const circumference = 2 * Math.PI * 35;
  const offset = circumference * (1 - pct / 100);
  els.scoreRingFg.style.strokeDashoffset = String(offset);
  els.scoreRingFg.classList.remove('is-high', 'is-mid', 'is-low');
  els.scoreRingFg.classList.add(pct >= 80 ? 'is-high' : pct >= 50 ? 'is-mid' : 'is-low');

  els.scorePctText.textContent = `${pct}%`;
  els.scoreFraction.textContent = `${result.scoreEarned} / ${result.maxMarks} 分`;
  els.scoreCaption.textContent = `${result.detectedTopic || '中學數學（必修部分）'} · ${result.gradedBy || 'AI 閱卷引擎'}`;

  const tags = Array.isArray(result.errorTags) ? result.errorTags : [];
  if (tags.length === 0 && pct >= 80) {
    els.scoreTags.innerHTML = '<span class="ok-chip">步驟完整準確 · 過關！</span>';
  } else {
    els.scoreTags.innerHTML = tags.map(t => `<span class="err-chip">${escapeHtml(t)}</span>`).join('');
  }

  const steps = Array.isArray(result.stepMarks) ? result.stepMarks : [];
  els.stepMarksList.innerHTML = steps
    .map(st => {
      const ok = Boolean(st.awarded);
      const badgeTxt = st.marksPossible != null && st.marksAwarded != null
        ? `${st.marksAwarded}/${st.marksPossible} (${st.markType || 'M/A'})`
        : (st.markType || (ok ? '得分' : '失分'));
      return `
        <div class="step-row">
          <div class="step-icon ${ok ? 'is-ok' : 'is-miss'}">${ok ? '✓' : '✕'}</div>
          <div>
            <div class="step-criterion math-body">${escapeHtml(st.part ? `${st.part} ` : '')}${escapeHtml(st.criterion || '')}</div>
            ${st.studentLine ? `<div class="step-student-line">你的做法：${escapeHtml(st.studentLine)}</div>` : ''}
            ${st.comment ? `<div class="step-comment math-body">${escapeHtml(st.comment)}</div>` : ''}
          </div>
          <span class="step-mark-badge ${ok ? 'is-ok' : ''}">${escapeHtml(badgeTxt)}</span>
        </div>
      `;
    })
    .join('');

  els.diagStrength.textContent = result.strengths || '已完成作答提交。';
  els.diagError.textContent = result.errorDiagnosis || '請對照下方標準步驟檢查。';
  els.workedSolution.textContent = result.workedSolution || '（暫無詳細步驟）';
  els.finalAnswerBar.textContent = `標準答案：${result.finalAnswer || '見上方步驟'}`;
  els.solutionDetails.open = pct < 100;

  els.similarFocusText.textContent = result.nextPracticeFocus
    ? `本輪重點補強：${result.nextPracticeFocus}`
    : '系統會根據剛才的錯處，生成一題全新數值的同構題並作獨立驗算。';

  renderMath(els.reportResult);
}

// ================= PDF MISTAKE NOTEBOOK EXPORT =================
function exportPdfMistakeNotebook(entries, subtitle = '個人數學錯題訂正本') {
  if (!entries || entries.length === 0) {
    alert('目前沒有可匯出的紀錄。');
    return;
  }
  const stu = state.studentProfile;
  const studentLabel = [stu.className, stu.studentNo ? `(${stu.studentNo})` : '', stu.studentName]
    .filter(Boolean)
    .join(' ') || '未填寫姓名';
  const dateStr = new Date().toLocaleDateString('zh-HK', { year: 'numeric', month: 'long', day: 'numeric' });

  const cardsHtml = entries
    .map((entry, idx) => {
      const q = entry.question || {};
      const r = entry.result || {};
      const errTags = Array.isArray(r.errorTags) && r.errorTags.length > 0 ? r.errorTags.join('、') : '無明顯錯因';
      return `
        <article class="pn-card">
          <div class="pn-card-head">
            <span>第 ${idx + 1} 題 · ${escapeHtml(r.detectedTopic || q.topicName || q.title || '中學數學（必修部分）')}</span>
            <span>得分：${r.scoreEarned ?? 0} / ${r.maxMarks ?? q.marks ?? 5} 分（${r.percentage ?? 0}%）</span>
          </div>
          <div class="pn-section-label">【題目】</div>
          <div class="pn-box">${escapeHtml(q.prompt || r.detectedQuestion || '')}</div>
          <div class="pn-section-label">【錯因與診斷】（標籤：${escapeHtml(errTags)}）</div>
          <div class="pn-box">${escapeHtml(r.errorDiagnosis || '')}</div>
          <div class="pn-section-label">【標準參考步驟與答案】</div>
          <div class="pn-box">${escapeHtml(r.workedSolution || q.workedSolution || '')}${r.finalAnswer ? `\n標準答案：${escapeHtml(r.finalAnswer)}` : ''}</div>
          <div class="pn-notes-lines">
            <div class="pn-section-label" style="color:#475569;">【學生訂正與重做欄】</div>
            <div class="pn-line"></div>
            <div class="pn-line"></div>
            <div class="pn-line"></div>
          </div>
        </article>
      `;
    })
    .join('');

  els.printNotebook.innerHTML = `
    <div class="pn-header">
      <div>
        <h1 class="pn-title">數理閱卷室 · ${escapeHtml(subtitle)}</h1>
        <div class="pn-meta">學生：${escapeHtml(studentLabel)} ｜ 共 ${entries.length} 題 ｜ 列印日期：${escapeHtml(dateStr)}</div>
      </div>
      <div class="pn-meta">香港中學數學（必修部分）</div>
    </div>
    ${cardsHtml}
  `;

  renderMath(els.printNotebook);
  setTimeout(() => {
    window.print();
  }, 180);
}

// ================= API ACTIONS =================
async function fetchServerStatus() {
  try {
    const resp = await fetch('/api/status');
    if (resp.ok) {
      state.serverStatus = await resp.json();
    }
  } catch {
    state.serverStatus = null;
  }
  updateStatusBadges();
}

function hasEffectiveApiKey() {
  const provider = state.clientConfig.provider || state.serverStatus?.provider || 'gemini';
  if (provider === 'openai') {
    return Boolean(state.clientConfig.openaiApiKey || state.serverStatus?.hasServerOpenaiKey);
  }
  return Boolean(state.clientConfig.geminiApiKey || state.serverStatus?.hasServerGeminiKey);
}

function hasEffectiveGdrive() {
  return Boolean(state.clientConfig.gdriveWebhookUrl || state.serverStatus?.hasGdriveWebhook);
}

function updateStatusBadges() {
  const live = hasEffectiveApiKey();
  const provider = state.clientConfig.provider || state.serverStatus?.provider || 'gemini';
  const model = provider === 'openai'
    ? (state.clientConfig.openaiModel || state.serverStatus?.openaiModel || 'gpt-4o-mini')
    : (state.clientConfig.geminiModel || state.serverStatus?.geminiModel || 'gemini-2.5-flash');

  els.btnOpenSettings.classList.toggle('is-live', live);
  els.aiStatusText.textContent = live
    ? `⚙ AI 已連線（${model}）`
    : '⚙ 系統設定（AI / Drive）';

  const driveConnected = hasEffectiveGdrive();
  els.driveBarStatus.classList.toggle('is-synced', driveConnected);
  els.driveBarStatus.innerHTML = driveConnected
    ? '<span>✓ 學校 Google Drive 已連結 · 管理設定</span>'
    : '<span>學校 Google Drive：未連結 · 點此設定</span>';
}

function buildCurrentQuestionPayload() {
  if (state.mode === 'custom') {
    const topicId = els.customTopic.value;
    const topicObj = CURRICULUM_TOPICS.find(t => t.id === topicId);
    return {
      questionText: els.customQuestionText.value.trim(),
      questionImages: state.questionImages,
      markingScheme: els.customMarkingScheme.value.trim(),
      workedSolution: '',
      finalAnswer: '',
      topicId: topicId || '',
      topicName: topicObj ? `${topicObj.level === 'junior' ? '初中' : '高中 DSE'} · ${topicObj.name}` : '',
      maxMarks: els.customMarks.value ? Number(els.customMarks.value) : null,
      language: els.customLang.value || 'zh'
    };
  }

  const q = state.activeQuestion;
  return {
    questionText: q.prompt || '',
    questionImages: [],
    markingScheme: q.markingScheme || '',
    workedSolution: q.workedSolution || '',
    finalAnswer: q.finalAnswer || '',
    topicId: q.topicId || '',
    topicName: q.topicName || getTopicLabel(q.topicId),
    maxMarks: q.marks || 5,
    language: 'zh'
  };
}

async function handleGradeSubmit() {
  if (state.isGrading) return;
  els.submitError.hidden = true;

  const qPayload = buildCurrentQuestionPayload();
  const studentSteps = els.studentSteps.value.trim();
  const studentAnswerText = els.studentFinalAnswer.value.trim();

  if (!qPayload.questionText && qPayload.questionImages.length === 0) {
    els.submitError.hidden = false;
    els.submitError.textContent = '請先輸入題目內容，或上傳題目圖片。';
    return;
  }
  if (!studentSteps && !studentAnswerText && state.answerImages.length === 0) {
    els.submitError.hidden = false;
    els.submitError.textContent = '請輸入你的解題步驟／答案，或上傳手寫作答圖片。';
    return;
  }

  state.isGrading = true;
  els.btnGrade.disabled = true;
  els.btnGradeLabel.innerHTML = '<span class="spinner" aria-hidden="true"></span> AI 正在批改並計算 M/A 分...';
  showLoadingReport('AI 正在逐行批改你的步驟與算式...');

  try {
    const resp = await fetch('/api/grade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...qPayload,
        studentSteps,
        studentAnswerText,
        studentImages: state.answerImages,
        clientConfig: state.clientConfig
      })
    });
    const data = await parseJsonSafe(resp);
    if (!resp.ok || !data.ok) {
      throw new Error(data.error || '批改失敗，請稍後再試');
    }

    const result = data.result;
    const resolvedQuestion = state.mode === 'custom'
      ? {
          id: `custom-${Date.now()}`,
          title: result.detectedTopic || '自訂數學題目',
          topicId: qPayload.topicId,
          topicName: result.detectedTopic || qPayload.topicName || '中學數學（必修部分）',
          marks: result.maxMarks,
          prompt: result.detectedQuestion || qPayload.questionText || '（圖片題目）',
          markingScheme: qPayload.markingScheme,
          workedSolution: result.workedSolution,
          finalAnswer: result.finalAnswer,
          isGenerated: false
        }
      : { ...state.activeQuestion };

    await finalizeGradedAttempt({
      resolvedQuestion,
      result,
      gradingMethod: result.mode === 'ai-live' ? 'AI 改卷' : 'AI 示範改卷',
      images: state.answerImages
    });
  } catch (err) {
    els.submitError.hidden = false;
    els.submitError.textContent = err.message || '改卷過程發生錯誤';
    showEmptyReport();
  } finally {
    state.isGrading = false;
    els.btnGrade.disabled = false;
    els.btnGradeLabel.textContent = '交給 AI 改卷並核對得分';
  }
}

async function handleGenerateSimilar(difficultyMode) {
  if (state.isGenerating) return;
  const currentNode = state.chain[state.activeChainIndex];
  const baseQuestion = currentNode?.question || state.activeQuestion;
  const lastResult = currentNode?.result || null;

  if (!baseQuestion || !baseQuestion.prompt) return;

  state.isGenerating = true;
  document.querySelectorAll('.similar-btn').forEach(b => (b.disabled = true));
  showLoadingReport('正在根據錯因創作類似題目，並進行獨立數學雙重驗算...');

  try {
    const previousGeneratedPrompts = state.chain.map(n => n.question?.prompt).filter(Boolean);
    const resp = await fetch('/api/generate-similar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        originalQuestion: baseQuestion.prompt,
        topicId: baseQuestion.topicId || '',
        topicName: lastResult?.detectedTopic || baseQuestion.topicName || getTopicLabel(baseQuestion.topicId),
        maxMarks: lastResult?.maxMarks || baseQuestion.marks || 5,
        language: els.customLang.value || 'zh',
        difficultyMode,
        errorDiagnosis: lastResult?.errorDiagnosis || '',
        nextPracticeFocus: lastResult?.nextPracticeFocus || '',
        previousGeneratedPrompts,
        clientConfig: state.clientConfig
      })
    });
    const data = await parseJsonSafe(resp);
    if (!resp.ok || !data.ok) {
      throw new Error(data.error || '生成類似題目失敗');
    }

    const newQ = {
      ...data.question,
      topicId: baseQuestion.topicId || '',
      isGenerated: true,
      verified: Boolean(data.verified),
      verificationNote: data.verificationNote || ''
    };

    const nextNum = state.chain.length;
    state.chain.push({
      label: `類題 #${nextNum}`,
      question: newQ,
      result: null,
      driveSynced: false
    });
    state.activeChainIndex = state.chain.length - 1;
    state.mode = 'generated';
    state.activeQuestion = newQ;

    els.panelBank.hidden = true;
    els.panelCustom.hidden = true;
    els.tabBank.classList.add('is-active');
    els.tabCustom.classList.remove('is-active');

    clearStudentInputs();
    renderChainBar();
    renderActiveQuestionCard();
    rebuildSelfCheckPanel();
    showEmptyReport();
    els.activeQuestionBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (err) {
    if (lastResult) renderGradingReport(lastResult);
    els.submitError.hidden = false;
    els.submitError.textContent = err.message || '生成類似題目時發生錯誤';
  } finally {
    state.isGenerating = false;
    document.querySelectorAll('.similar-btn').forEach(b => (b.disabled = false));
  }
}

// ================= TEACHER CLASS ANALYTICS MODAL =================
async function loadAndRenderAnalytics() {
  const cls = els.analyticsClassFilter.value || 'all';
  els.analyticsSyncBanner.hidden = true;

  try {
    const resp = await fetch(`/api/analytics?className=${encodeURIComponent(cls)}`);
    const data = await parseJsonSafe(resp);
    if (!resp.ok || !data.ok) throw new Error(data.error || '載入統計失敗');

    const a = data.analytics;

    // Populate class dropdown cleanly while keeping selected value
    const prevVal = cls;
    els.analyticsClassFilter.innerHTML =
      '<option value="all">全部班別</option>' +
      (a.classes || []).map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
    if ([...els.analyticsClassFilter.options].some(o => o.value === prevVal)) {
      els.analyticsClassFilter.value = prevVal;
    }

    els.kpiTotal.textContent = String(a.totalSubmissions);
    els.kpiStudents.textContent = String(a.uniqueStudents);
    els.kpiAvg.textContent = `${a.avgPct}%`;
    els.kpiPass.textContent = `${a.passRate}%`;

    // Error bars
    if (!a.errorStats.length) {
      els.analyticsErrorBars.innerHTML = '<div style="font-size:13px; color:var(--ink-muted); padding:10px 0;">暫無錯因紀錄。</div>';
    } else {
      const maxC = a.errorStats[0].count || 1;
      els.analyticsErrorBars.innerHTML = a.errorStats
        .map(item => `
          <div class="bar-row">
            <div>
              <div style="font-weight:600; color:var(--ink-primary);">${escapeHtml(item.tag)}</div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.round((item.count / maxC) * 100)}%;"></div></div>
            </div>
            <div style="text-align:right; font-family:var(--font-mono); font-weight:700;">${item.count} 次</div>
          </div>
        `)
        .join('');
    }

    // Topic table
    if (!a.topicStats.length) {
      els.analyticsTopicTbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--ink-muted);">暫無作答資料</td></tr>';
    } else {
      els.analyticsTopicTbody.innerHTML = a.topicStats
        .map(t => `
          <tr>
            <td style="font-weight:600;">${escapeHtml(t.topicName)}</td>
            <td style="font-family:var(--font-mono);">${t.attempts}</td>
            <td style="font-family:var(--font-mono); font-weight:700; color:${t.avgPct >= 80 ? 'var(--success-ink)' : t.avgPct < 55 ? 'var(--danger-ink)' : 'var(--warn-ink)'};">${t.avgPct}%</td>
            <td>${escapeHtml(t.topError)}</td>
          </tr>
        `)
        .join('');
    }

    // Recent records table
    if (!a.recentRecords.length) {
      els.analyticsRecordsTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:var(--ink-muted);">尚未有學生提交紀錄。完成任何一次改卷或自對計分即會顯示於此。</td></tr>';
    } else {
      els.analyticsRecordsTbody.innerHTML = a.recentRecords
        .map(r => {
          const dt = new Date(r.createdAt).toLocaleString('zh-HK', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
          const tags = Array.isArray(r.errorTags) && r.errorTags.length ? r.errorTags.join('、') : '—';
          return `
            <tr>
              <td style="white-space:nowrap; font-family:var(--font-mono);">${escapeHtml(dt)}</td>
              <td>${escapeHtml(r.className)} ${escapeHtml(r.studentNo ? `(${r.studentNo})` : '')} ${escapeHtml(r.studentName)}</td>
              <td>${escapeHtml(r.topicName)}</td>
              <td>${escapeHtml(r.gradingMethod || 'AI 改卷')}</td>
              <td style="font-family:var(--font-mono); font-weight:700;">${r.scoreEarned}/${r.maxMarks} (${r.percentage}%)</td>
              <td>${escapeHtml(tags)}</td>
              <td style="font-weight:700; color:${r.syncedToDrive ? 'var(--success-ink)' : 'var(--ink-muted)'};">${r.syncedToDrive ? '✓ 已同步' : '待同步'}</td>
            </tr>
          `;
        })
        .join('');
    }
  } catch (err) {
    els.analyticsSyncBanner.hidden = false;
    els.analyticsSyncBanner.textContent = err.message || '載入統計失敗';
  }
}

async function handleSyncAllToDrive() {
  els.btnSyncAllDrive.disabled = true;
  els.analyticsSyncBanner.hidden = false;
  els.analyticsSyncBanner.textContent = '正在將本地統計紀錄同步至學校 Google Drive...';
  try {
    const resp = await fetch('/api/gdrive/sync-all', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clientConfig: state.clientConfig })
    });
    const data = await parseJsonSafe(resp);
    if (!resp.ok || !data.ok) {
      throw new Error(data.error || '同步失敗，請先於設定連結學校 Google Drive');
    }
    els.analyticsSyncBanner.textContent = `✓ 同步成功！新增寫入 ${data.appended ?? 0} 筆紀錄至學校 Google Drive${data.spreadsheetName ? `「${data.spreadsheetName}」` : ''}。`;
    await loadAndRenderAnalytics();
  } catch (err) {
    els.analyticsSyncBanner.textContent = err.message;
  } finally {
    els.btnSyncAllDrive.disabled = false;
  }
}

// ================= SETTINGS MODAL =================
function setSettingsTab(tab) {
  const isDrive = tab === 'gdrive';
  els.tabCfgAi.classList.toggle('is-active', !isDrive);
  els.tabCfgAi.setAttribute('aria-selected', String(!isDrive));
  els.tabCfgGdrive.classList.toggle('is-active', isDrive);
  els.tabCfgGdrive.setAttribute('aria-selected', String(isDrive));
  els.panelCfgAi.hidden = isDrive;
  els.panelCfgGdrive.hidden = !isDrive;
  if (isDrive && !state.gasScriptCode) {
    loadGasScriptPreview();
  }
}

async function loadGasScriptPreview() {
  try {
    const resp = await fetch('/api/gdrive/script');
    const data = await parseJsonSafe(resp);
    if (data.ok && data.code) {
      state.gasScriptCode = data.code;
      els.gasCodePreview.textContent = data.code;
    }
  } catch {
    els.gasCodePreview.textContent = '無法載入 Code.gs，請直接開啟專案資料夾內的 google-apps-script/Code.gs。';
  }
}

function syncProviderFields(provider) {
  const isOpenai = provider === 'openai';
  els.cfgGeminiFields.hidden = isOpenai;
  els.cfgOpenaiFields.hidden = !isOpenai;
}

function openSettingsModal(initialTab = 'ai') {
  const provider = state.clientConfig.provider || state.serverStatus?.provider || 'gemini';
  const radio = document.querySelector(`input[name="ai-provider"][value="${provider}"]`);
  if (radio) radio.checked = true;
  syncProviderFields(provider);

  els.cfgGeminiKey.value = state.clientConfig.geminiApiKey || '';
  els.cfgGeminiModel.value = state.clientConfig.geminiModel || state.serverStatus?.geminiModel || 'gemini-2.5-flash';
  els.cfgOpenaiBase.value = state.clientConfig.openaiBaseUrl || state.serverStatus?.openaiBaseUrl || 'https://api.openai.com/v1';
  els.cfgOpenaiKey.value = state.clientConfig.openaiApiKey || '';
  els.cfgOpenaiModel.value = state.clientConfig.openaiModel || state.serverStatus?.openaiModel || 'gpt-4o-mini';

  els.cfgGdriveUrl.value = state.clientConfig.gdriveWebhookUrl || state.serverStatus?.gdriveWebhookUrl || '';
  els.cfgGdriveSecret.value = state.clientConfig.gdriveSecret || '';
  els.cfgGdriveAutoSync.checked = state.clientConfig.gdriveAutoSync !== false;
  els.cfgGdriveImages.checked = Boolean(state.clientConfig.gdriveIncludeImages || state.serverStatus?.gdriveIncludeImages);
  els.gdriveTestResult.hidden = true;

  if (state.serverStatus?.hasServerGeminiKey) {
    els.serverGeminiHint.textContent = `伺服器已保存 Gemini Key（${state.serverStatus.geminiKeyMasked}）；如無需更改可留空。`;
  }
  if (state.serverStatus?.hasServerOpenaiKey) {
    els.serverOpenaiHint.textContent = `伺服器已保存 API Key（${state.serverStatus.openaiKeyMasked}）；如無需更改可留空。`;
  }

  setSettingsTab(initialTab);
  els.settingsModal.hidden = false;
}

function closeSettingsModal() {
  els.settingsModal.hidden = true;
}

async function handleTestGdrive() {
  els.gdriveTestResult.hidden = false;
  els.gdriveTestResult.textContent = '正在連線至學校 Google Drive Apps Script 測試...';
  try {
    const resp = await fetch('/api/gdrive/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        gdriveWebhookUrl: els.cfgGdriveUrl.value.trim(),
        gdriveSecret: els.cfgGdriveSecret.value.trim(),
        clientConfig: state.clientConfig
      })
    });
    const data = await parseJsonSafe(resp);
    if (!resp.ok || !data.ok) {
      throw new Error(data.error || '測試連線失敗');
    }
    els.gdriveTestResult.textContent = `✓ 連線成功！已連接試算表「${data.spreadsheetName}」（現有 ${data.existingRows ?? 0} 筆紀錄）。`;
  } catch (err) {
    els.gdriveTestResult.textContent = `✕ ${err.message}`;
  }
}

async function handleCopyGasScript() {
  if (!state.gasScriptCode) await loadGasScriptPreview();
  if (!state.gasScriptCode) return;
  try {
    await navigator.clipboard.writeText(state.gasScriptCode);
    els.gdriveTestResult.hidden = false;
    els.gdriveTestResult.textContent = '✓ 已複製 Code.gs 完整腳本！請貼到學校 Google 試算表的「擴充功能 > Apps Script」。';
  } catch {
    els.gdriveTestResult.hidden = false;
    els.gdriveTestResult.textContent = '請展開下方「查看 2 分鐘設定教學與 Code.gs 預覽」手動複製程式碼。';
  }
}

async function handleSaveSettings() {
  const provider = document.querySelector('input[name="ai-provider"]:checked')?.value || 'gemini';
  const nextCfg = {
    provider,
    geminiApiKey: els.cfgGeminiKey.value.trim(),
    geminiModel: els.cfgGeminiModel.value,
    openaiBaseUrl: els.cfgOpenaiBase.value.trim() || 'https://api.openai.com/v1',
    openaiApiKey: els.cfgOpenaiKey.value.trim(),
    openaiModel: els.cfgOpenaiModel.value.trim() || 'gpt-4o-mini',
    gdriveWebhookUrl: els.cfgGdriveUrl.value.trim(),
    gdriveSecret: els.cfgGdriveSecret.value.trim(),
    gdriveAutoSync: els.cfgGdriveAutoSync.checked,
    gdriveIncludeImages: els.cfgGdriveImages.checked
  };

  saveClientConfig(nextCfg);

  if (els.cfgSaveServer.checked) {
    try {
      const payload = {
        provider: nextCfg.provider,
        geminiModel: nextCfg.geminiModel,
        openaiBaseUrl: nextCfg.openaiBaseUrl,
        openaiModel: nextCfg.openaiModel,
        gdriveWebhookUrl: nextCfg.gdriveWebhookUrl,
        gdriveAutoSync: nextCfg.gdriveAutoSync,
        gdriveIncludeImages: nextCfg.gdriveIncludeImages
      };
      if (nextCfg.geminiApiKey) payload.geminiApiKey = nextCfg.geminiApiKey;
      if (nextCfg.openaiApiKey) payload.openaiApiKey = nextCfg.openaiApiKey;
      if (nextCfg.gdriveSecret) payload.gdriveSecret = nextCfg.gdriveSecret;

      const resp = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        state.serverStatus = await resp.json();
      }
    } catch {
      // keep clientConfig saved locally
    }
  }

  updateStatusBadges();
  closeSettingsModal();
}

// ================= HISTORY / MISTAKE NOTEBOOK DRAWER =================
function getFilteredHistory() {
  const mode = els.historyFilter.value || 'all';
  if (mode === 'mistakes') {
    return state.history.filter(item => Number(item.result?.percentage ?? 100) < 100);
  }
  return state.history;
}

function renderHistoryDrawer() {
  els.historyCount.textContent = String(state.history.length);
  const items = getFilteredHistory();

  if (items.length === 0) {
    els.historyList.innerHTML = '<div style="padding:36px 12px; text-align:center; color:var(--ink-muted); font-size:13.5px;">此分類下暫無練習紀錄。完成任何一次改卷或自對計分後會自動保存在這裡，並可隨時匯出 PDF 錯題本。</div>';
    return;
  }

  els.historyList.innerHTML = items
    .map(item => {
      const timeStr = new Date(item.createdAt).toLocaleString('zh-HK', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      return `
        <button type="button" class="history-item" data-hid="${escapeHtml(item.id)}">
          <div class="history-top">
            <span class="history-topic">${escapeHtml(item.result?.detectedTopic || item.question?.title || '數學練習')}</span>
            <span class="history-score">${item.result?.scoreEarned ?? 0}/${item.result?.maxMarks ?? 5} 分</span>
          </div>
          <div class="history-snippet">${escapeHtml((item.question?.prompt || '').replace(/\$/g, ''))}</div>
          <div class="history-time">${escapeHtml(timeStr)} · ${escapeHtml(item.gradingMethod || 'AI 改卷')}</div>
        </button>
      `;
    })
    .join('');

  els.historyList.querySelectorAll('.history-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = state.history.find(h => h.id === btn.dataset.hid);
      if (!item) return;
      state.mode = 'generated';
      state.activeQuestion = item.question;
      state.chain = [{ label: item.roundLabel || '歷史題目', question: item.question, result: item.result, driveSynced: false }];
      state.activeChainIndex = 0;
      els.panelBank.hidden = true;
      els.panelCustom.hidden = true;
      renderChainBar();
      renderActiveQuestionCard();
      rebuildSelfCheckPanel();
      renderGradingReport(item.result, { ok: false, skipped: true });
      els.historyDrawer.hidden = true;
    });
  });
}

// ================= EVENT BINDINGS =================
function bindDropzone(zoneEl, inputEl, targetKey) {
  inputEl.addEventListener('change', e => {
    handleImageFiles(e.target.files, targetKey);
    inputEl.value = '';
  });
  zoneEl.addEventListener('dragover', e => {
    e.preventDefault();
    zoneEl.classList.add('is-dragover');
  });
  zoneEl.addEventListener('dragleave', () => zoneEl.classList.remove('is-dragover'));
  zoneEl.addEventListener('drop', e => {
    e.preventDefault();
    zoneEl.classList.remove('is-dragover');
    handleImageFiles(e.dataTransfer?.files, targetKey);
  });
}

function bindEvents() {
  [els.stuClass, els.stuNo, els.stuName].forEach(inp => {
    inp.addEventListener('input', saveStudentProfile);
  });

  els.tabBank.addEventListener('click', () => {
    state.chain = [];
    state.activeChainIndex = -1;
    state.activeQuestion = SAMPLE_QUESTIONS.find(q => q.id === state.selectedSampleId) || SAMPLE_QUESTIONS[0];
    setMode('bank');
    renderChainBar();
    renderSampleQuestionList();
  });

  els.tabCustom.addEventListener('click', () => {
    state.chain = [];
    state.activeChainIndex = -1;
    setMode('custom');
    renderChainBar();
  });

  els.customMarkingScheme.addEventListener('input', () => {
    if (state.gradingMode === 'self') rebuildSelfCheckPanel();
  });
  els.customMarks.addEventListener('input', () => {
    if (state.gradingMode === 'self') rebuildSelfCheckPanel();
  });

  els.tabGradeAi.addEventListener('click', () => setGradingMode('ai'));
  els.tabGradeSelf.addEventListener('click', () => setGradingMode('self'));
  els.btnSubmitSelf.addEventListener('click', handleSelfCheckSubmit);

  els.filterLevel.addEventListener('change', () => {
    state.filterLevel = els.filterLevel.value;
    renderSampleQuestionList();
  });
  els.filterStrand.addEventListener('change', () => {
    state.filterStrand = els.filterStrand.value;
    renderSampleQuestionList();
  });

  els.btnToggleHint.addEventListener('click', () => {
    const willShow = els.activeQHintContent.hidden;
    els.activeQHintContent.hidden = !willShow;
    els.btnToggleHint.textContent = willShow ? '隱藏解題提示' : '顯示解題提示';
  });

  els.btnResetChain.addEventListener('click', () => {
    state.chain = [];
    state.activeChainIndex = -1;
    state.activeQuestion = SAMPLE_QUESTIONS.find(q => q.id === state.selectedSampleId) || SAMPLE_QUESTIONS[0];
    setMode('bank');
    clearStudentInputs();
    renderChainBar();
    renderSampleQuestionList();
    showEmptyReport();
  });

  bindDropzone(els.dropzoneQuestion, els.inputQuestionFiles, 'question');
  bindDropzone(els.dropzoneAnswer, els.inputAnswerFiles, 'answer');

  document.addEventListener('paste', e => {
    const items = Array.from(e.clipboardData?.items || []);
    const imgFiles = items.filter(i => i.type.startsWith('image/')).map(i => i.getAsFile()).filter(Boolean);
    if (!imgFiles.length) return;
    const isCustomFocused = document.activeElement === els.customQuestionText;
    handleImageFiles(imgFiles, isCustomFocused ? 'question' : 'answer');
  });

  [els.studentSteps, els.studentFinalAnswer, els.customQuestionText].forEach(el => {
    el.addEventListener('focus', () => {
      state.lastFocusedInput = el;
    });
  });

  els.symbolBar.querySelectorAll('.sym-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = state.lastFocusedInput || els.studentSteps;
      const sym = btn.dataset.sym || '';
      const start = target.selectionStart ?? target.value.length;
      const end = target.selectionEnd ?? target.value.length;
      target.value = target.value.slice(0, start) + sym + target.value.slice(end);
      target.focus();
      const pos = start + sym.length;
      target.setSelectionRange(pos, pos);
    });
  });

  els.btnGrade.addEventListener('click', handleGradeSubmit);

  document.querySelectorAll('.similar-btn').forEach(btn => {
    btn.addEventListener('click', () => handleGenerateSimilar(btn.dataset.diff || 'same'));
  });

  // PDF Export from current report / practice chain
  els.btnExportCurrentPdf.addEventListener('click', () => {
    const gradedChain = state.chain.filter(n => n.result);
    if (gradedChain.length > 0) {
      exportPdfMistakeNotebook(gradedChain, gradedChain.length > 1 ? '類題練習鏈與訂正報告' : '數學改卷與訂正報告');
    }
  });

  // Settings modal
  els.btnOpenSettings.addEventListener('click', () => openSettingsModal('ai'));
  els.driveBarStatus.addEventListener('click', () => openSettingsModal('gdrive'));
  els.tabCfgAi.addEventListener('click', () => setSettingsTab('ai'));
  els.tabCfgGdrive.addEventListener('click', () => setSettingsTab('gdrive'));
  els.btnCloseSettings.addEventListener('click', closeSettingsModal);
  els.btnCancelSettings.addEventListener('click', closeSettingsModal);
  els.btnSaveSettings.addEventListener('click', handleSaveSettings);
  els.btnTestGdrive.addEventListener('click', handleTestGdrive);
  els.btnCopyGas.addEventListener('click', handleCopyGasScript);
  els.settingsModal.addEventListener('click', e => {
    if (e.target === els.settingsModal) closeSettingsModal();
  });
  document.querySelectorAll('input[name="ai-provider"]').forEach(r => {
    r.addEventListener('change', () => syncProviderFields(r.value));
  });

  // Teacher Class Analytics modal
  els.btnOpenAnalytics.addEventListener('click', () => {
    els.analyticsModal.hidden = false;
    loadAndRenderAnalytics();
  });
  els.btnCloseAnalytics.addEventListener('click', () => (els.analyticsModal.hidden = true));
  els.btnDoneAnalytics.addEventListener('click', () => (els.analyticsModal.hidden = true));
  els.analyticsModal.addEventListener('click', e => {
    if (e.target === els.analyticsModal) els.analyticsModal.hidden = true;
  });
  els.analyticsClassFilter.addEventListener('change', loadAndRenderAnalytics);
  els.btnSyncAllDrive.addEventListener('click', handleSyncAllToDrive);
  els.btnExportCsv.addEventListener('click', () => {
    const cls = els.analyticsClassFilter.value || 'all';
    window.location.href = `/api/analytics/export.csv?className=${encodeURIComponent(cls)}`;
  });

  // History / Mistake Notebook drawer
  els.btnOpenHistory.addEventListener('click', () => {
    renderHistoryDrawer();
    els.historyDrawer.hidden = false;
  });
  els.historyFilter.addEventListener('change', renderHistoryDrawer);
  els.btnExportHistoryPdf.addEventListener('click', () => {
    const items = getFilteredHistory();
    const label = els.historyFilter.value === 'mistakes' ? '個人未滿分錯題本' : '個人數學練習與訂正本';
    exportPdfMistakeNotebook(items, label);
  });
  els.btnCloseHistory.addEventListener('click', () => (els.historyDrawer.hidden = true));
  els.btnDoneHistory.addEventListener('click', () => (els.historyDrawer.hidden = true));
  els.historyDrawer.addEventListener('click', e => {
    if (e.target === els.historyDrawer) els.historyDrawer.hidden = true;
  });
  els.btnClearHistory.addEventListener('click', () => {
    state.history = [];
    persistHistory();
    renderHistoryDrawer();
  });
}

// ================= BOOTSTRAP =================
function init() {
  els.stuClass.value = state.studentProfile.className || '';
  els.stuNo.value = state.studentProfile.studentNo || '';
  els.stuName.value = state.studentProfile.studentName || '';

  populateCustomTopicSelect();
  renderSampleQuestionList();
  renderActiveQuestionCard();
  rebuildSelfCheckPanel();
  renderHistoryDrawer();
  bindEvents();
  fetchServerStatus();
}

init();
