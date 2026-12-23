(function (root) {
  'use strict';

  const actionIds = Object.freeze(['pause', 'restart', 'rollback', 'replay', 'check-en', 'check-fa', 'check-delivery', 'check-access', 'resume']);
  const hypothesisIds = Object.freeze(['checkpoint', 'source', 'cache', 'network', 'generation']);
  const initialWorkspace = Object.freeze({recordType: 'all', phase: 'incident', selectedRecord: '', evidenceIds: [], hypothesis: 'checkpoint', notes: '', actions: [], compared: false});

  function recordsFrom(data) {
    const records = [];
    const add = (type, rows, identify) => (Array.isArray(rows) ? rows : []).forEach((raw, index) => {
      if (!raw || typeof raw !== 'object') return;
      const at = typeof raw.at === 'string' ? raw.at : '';
      const phase = at < '2026-11-20T10:00:00Z' ? 'before' : at < '2026-11-20T10:20:00Z' ? 'incident' : 'recovery';
      records.push({id: type + ':' + identify(raw, index), type, at, phase, raw});
    });
    add('trace', data && data.traces, row => row.trace_id);
    add('log', data && data.logs, row => row.at + ':' + row.event);
    add('deployment', data && data.deployments, row => row.deployment_id);
    add('source', data && data.sources && data.sources.timeline, row => row.at + ':' + row.source_id);
    return records.sort((a, b) => a.at.localeCompare(b.at) || a.id.localeCompare(b.id));
  }

  function filterRecords(data, type = 'all', phase = 'all') {
    return recordsFrom(data).filter(row => (type === 'all' || row.type === type) && (phase === 'all' || row.phase === phase));
  }

  function compareEvidence(data, evidenceIds, hypothesis) {
    const ids = new Set(Array.isArray(evidenceIds) ? evidenceIds : []);
    const cited = recordsFrom(data).filter(row => ids.has(row.id));
    const facts = {
      mismatch: cited.some(r => r.type === 'trace' && r.raw.index_source_version !== r.raw.current_approved_source_version),
      sourceChange: cited.some(r => r.type === 'source' && r.raw.current_approved_version === 2 && r.raw.indexed_version === 1),
      skippedUpdates: cited.some(r => r.type === 'log' && r.raw.skipped_historical_events > 0 && r.raw.scan_cursor !== r.raw.published_index_cursor),
      configuration: cited.some(r => r.type === 'deployment' && r.raw.configuration && r.raw.configuration.empty_namespace_mode === 'tail_latest'),
      restartDidNotRepair: cited.some(r => r.type === 'trace' && r.raw.phase === 'after_restart' && r.raw.index_source_version !== r.raw.current_approved_source_version),
      cacheNotUsed: cited.some(r => r.type === 'trace' && r.raw.phase !== 'before' && r.raw.cache_hit === false),
      unaffectedFlow: cited.some(r => r.type === 'trace' && r.raw.phase === 'incident' && r.raw.source_id === 'delivery' && r.raw.index_source_version === r.raw.current_approved_source_version)
    };
    return {hypothesis: hypothesisIds.includes(hypothesis) ? hypothesis : 'checkpoint', citedIds: cited.map(r => r.id), facts,
      mechanismSupported: facts.mismatch && facts.sourceChange && facts.skippedUpdates,
      note: 'Checks which factual links your citations contain. It does not read or grade your written reasoning.'};
  }

  function simulate(actions) {
    const state = {sourceVersion: 2, indexVersion: 1, scanCursor: 'c102', publishedCursor: 'c100', generation: 'g41',
      paused: false, connectorFixed: false, upserts: 0, duplicateEventsIgnored: 0, restarts: 0,
      checks: {en: false, fa: false, delivery: false, access: false}, checkRecords: [], history: [], resumed: false};
    for (const action of (Array.isArray(actions) ? actions : []).slice(0, 60)) {
      if (!actionIds.includes(action)) continue;
      const step = state.history.length + 1;
      let outcome = action;
      if (action === 'pause') { state.paused = true; state.resumed = false; outcome = 'paused'; }
      if (action === 'restart') { state.restarts++; state.checks = {en: false, fa: false, delivery: false, access: false}; outcome = state.indexVersion === 1 ? 'restart-still-stale' : 'restart-current'; }
      if (action === 'rollback') { state.connectorFixed = true; outcome = state.indexVersion === 1 ? 'config-fixed-index-stale' : 'config-fixed'; }
      if (action === 'replay') {
        if (!state.connectorFixed) outcome = 'replay-blocked-bootstrap';
        else if (!state.paused) outcome = 'replay-needs-containment';
        else if (state.indexVersion === 1) {
          state.indexVersion = 2; state.scanCursor = 'c102'; state.publishedCursor = 'c102'; state.generation = 'g42'; state.upserts += 2;
          state.checks = {en: false, fa: false, delivery: false, access: false};
          outcome = 'replayed-two-updates';
        } else { state.duplicateEventsIgnored += 2; outcome = 'duplicate-replay-no-new-upserts'; }
      }
      if (action.startsWith('check-')) {
        const check = action.slice(6);
        const current = state.indexVersion === state.sourceVersion;
        const passed = check === 'en' || check === 'fa' ? current : true;
        state.checks[check] = passed;
        state.checkRecords.push({requestId: 'sim-check-' + String(step).padStart(3, '0'), check, passed,
          indexVersion: state.indexVersion, approvedVersion: state.sourceVersion, generation: state.generation,
          result: check === 'en' || check === 'fa' ? (current ? '14 days / version 2' : '7 days / version 1') : check === 'delivery' ? 'Domestic Express: 1–2 business days' : 'Finance-only and other-tenant evidence excluded',
          source: 'Local state simulation; not a request to a customer system'});
        outcome = passed ? 'check-passed' : 'check-failed-stale';
      }
      if (action === 'resume') {
        if (!state.paused || !state.connectorFixed || state.indexVersion !== 2 || !Object.values(state.checks).every(Boolean)) outcome = 'resume-blocked';
        else { state.paused = false; state.resumed = true; outcome = 'resumed-with-human-review'; }
      }
      state.history.push({step, action, outcome, indexVersion: state.indexVersion, generation: state.generation, paused: state.paused});
    }
    state.readyToResume = state.paused && state.connectorFixed && state.indexVersion === 2 && Object.values(state.checks).every(Boolean);
    return state;
  }

  function sanitizeWorkspace(raw, data) {
    raw = raw && typeof raw === 'object' ? raw : {};
    const allowed = new Set(recordsFrom(data).map(row => row.id));
    return {
      recordType: ['all', 'trace', 'log', 'deployment', 'source'].includes(raw.recordType) ? raw.recordType : 'all',
      phase: ['all', 'before', 'incident', 'recovery'].includes(raw.phase) ? raw.phase : 'incident',
      selectedRecord: allowed.has(raw.selectedRecord) ? raw.selectedRecord : '',
      evidenceIds: Array.isArray(raw.evidenceIds) ? [...new Set(raw.evidenceIds.filter(id => allowed.has(id)))].slice(0, 40) : [],
      hypothesis: hypothesisIds.includes(raw.hypothesis) ? raw.hypothesis : 'checkpoint',
      notes: typeof raw.notes === 'string' ? raw.notes.slice(0, 12000) : '',
      actions: Array.isArray(raw.actions) ? raw.actions.filter(action => actionIds.includes(action)).slice(0, 60) : [],
      compared: raw.compared === true
    };
  }

  const api = {actionIds, hypothesisIds, initialWorkspace, recordsFrom, filterRecords, compareEvidence, simulate, sanitizeWorkspace};
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.FDEIncident = api;
  if (!root.FDELabs) return;
  const previousMount = root.FDELabs.mount;
  root.FDELabs.catalog.push({id: 'incident', minutes: 30,
    title: {en: 'Why is a healthy service giving stale answers?', fa: 'چرا سرویس سالم پاسخ قدیمی می‌دهد؟'},
    summary: {en: 'Investigate real record shapes, cite evidence, then rehearse containment, replay and fresh recovery checks.', fa: 'لاگ و رد درخواست را بررسی کن، شاهد بیاور و مهار رخداد، بازپخش و بررسی تازه را تمرین کن.'}});
  root.FDELabs.mount = function (container, id, context) {
    if (id !== 'incident') return previousMount(container, id, context);
    mountIncident(container, context);
  };

  function mountIncident(container, context) {
    const lang = context.lang === 'fa' ? 'fa' : 'en';
    const t = (en, fa) => lang === 'fa' ? fa : en;
    const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
    const data = root.FDE_LAB_DATA && root.FDE_LAB_DATA.incident;
    if (!data) { container.innerHTML = `<p class="lab-empty">${t('Incident data did not load. Reload the course.', 'دادهٔ رخداد بارگیری نشد. صفحه را دوباره باز کن.')}</p>`; return; }
    let workspace = sanitizeWorkspace(context.values && context.values.workspace, data);
    let previousEvidence = context.values && context.values.evidence || null;
    let saveMessage = '';
    const records = recordsFrom(data);
    const types = {all: t('All records', 'همهٔ رکوردها'), trace: t('Request traces', 'رد درخواست‌ها'), log: t('Logs', 'لاگ‌ها'), deployment: t('Deployments', 'انتشارها'), source: t('Source versions', 'نسخه‌های منبع')};
    const phases = {all: t('Whole timeline, including recovery', 'کل خط زمانی، همراه بازیابی'), before: t('Before the change', 'پیش از تغییر'), incident: t('During the incident', 'هنگام رخداد'), recovery: t('Reference recovery records', 'رکوردهای بازیابی نمونه')};
    const hypotheses = {checkpoint: t('Connector skipped source updates', 'اتصال‌دهنده به‌روزرسانی منبع را رد کرده'), source: t('Approved source is still old', 'منبع تأییدشده هنوز قدیمی است'), cache: t('Response cache is stale', 'کش پاسخ قدیمی است'), network: t('Network or API outage', 'اختلال شبکه یا API'), generation: t('Generator invented the number', 'مولد عدد را ساخته است')};
    const actionLabels = {pause: t('Pause affected returns drafts', 'توقف موقت پیش‌نویس مرجوعی'), restart: t('Restart the API', 'راه‌اندازی دوبارهٔ API'), rollback: t('Restore connector configuration', 'برگرداندن تنظیم اتصال‌دهنده'), replay: t('Replay from verified cursor', 'بازپخش از cursor تأییدشده'), 'check-en': t('Check a fresh English request', 'بررسی یک درخواست انگلیسی تازه'), 'check-fa': t('Check a fresh Persian request', 'بررسی یک درخواست فارسی تازه'), 'check-delivery': t('Check unaffected delivery flow', 'بررسی مسیر سالم ارسال کالا'), 'check-access': t('Check role and tenant boundaries', 'بررسی مرز نقش و مشتری'), resume: t('Resume drafts with human review', 'ادامهٔ پیش‌نویس با بازبینی انسانی')};
    const outcomes = {
      paused: t('Affected returns drafts are paused; human handling uses the approved policy.', 'پیش‌نویس مرجوعی متوقف شد؛ رسیدگی انسانی از سیاست تأییدشده استفاده می‌کند.'),
      'restart-still-stale': t('The API restarted, but index g41 still cites version 1. Durable data did not change.', 'API دوباره اجرا شد، اما نمایهٔ g41 هنوز نسخهٔ ۱ را می‌خواند. دادهٔ پایدار تغییر نکرد.'),
      'restart-current': t('The API restarted. This action alone is not proof of answer quality.', 'API دوباره اجرا شد. این کار به‌تنهایی صحت پاسخ را ثابت نمی‌کند.'),
      'config-fixed-index-stale': t('The connector configuration is restored. The index is still stale until missed updates are replayed.', 'تنظیم اتصال‌دهنده برگشت. تا بازپخش تغییرهای ازدست‌رفته، نمایه قدیمی می‌ماند.'),
      'config-fixed': t('The verified connector configuration remains active.', 'تنظیم تأییدشدهٔ اتصال‌دهنده فعال است.'),
      'replay-blocked-bootstrap': t('Replay is blocked: restore the bootstrap/checkpoint configuration first. The current mode skips existing updates.', 'بازپخش انجام نشد: اول تنظیم راه‌اندازی و checkpoint را برگردان. حالت فعلی تغییرهای قبلی را رد می‌کند.'),
      'replay-needs-containment': t('Pause the affected draft topics before rebuilding the published index in this rehearsal.', 'در این تمرین، پیش از بازسازی نمایهٔ منتشرشده، موضوع‌های آسیب‌دیده را موقتاً متوقف کن.'),
      'replayed-two-updates': t('Two updates were applied; snapshot checked; g42 now publishes cursor c102. Fresh checks are still required.', 'دو تغییر ثبت و تصویر منابع بررسی شد؛ g42 اکنون cursor c102 را منتشر می‌کند. هنوز بررسی تازه لازم است.'),
      'duplicate-replay-no-new-upserts': t('Two repeated events were ignored. The replay added no duplicate passages.', 'دو رویداد تکراری کنار گذاشته شد. بازپخش، قطعهٔ تکراری اضافه نکرد.'),
      'check-passed': t('This fresh simulated check passed. Inspect its request ID and result below.', 'این بررسی تازهٔ شبیه‌سازی‌شده موفق بود. شناسه و نتیجه را پایین ببین.'),
      'check-failed-stale': t('The fresh request still quotes seven days from version 1. Recovery is not verified.', 'درخواست تازه هنوز هفت روز را از نسخهٔ ۱ می‌خواند. بازیابی تأیید نشده است.'),
      'resume-blocked': t('Do not resume yet. Restore and replay, then pass fresh English, Persian, unaffected-flow and access checks while the affected slice is paused.', 'هنوز ادامه نده. تنظیم را برگردان و بازپخش کن؛ سپس در حالت توقف، بررسی تازهٔ انگلیسی، فارسی، مسیر سالم و دسترسی را انجام بده.'),
      'resumed-with-human-review': t('Affected drafts resumed with human review. Add a freshness alert and record an owner before a real handover.', 'پیش‌نویس‌های مربوط با بازبینی انسانی ادامه یافتند. پیش از تحویل واقعی، هشدار تازگی داده و مالک آن را مشخص کن.')
    };
    const factLabels = {
      mismatch: t('Affected trace: indexed version differs from approved version', 'رد آسیب‌دیده: نسخهٔ نمایه با نسخهٔ تأییدشده فرق دارد'),
      sourceChange: t('Source snapshot: version 2 was approved while index remained at version 1', 'تصویر منبع: نسخهٔ ۲ تأیید شده، اما نمایه روی نسخهٔ ۱ است'),
      skippedUpdates: t('Connector log: skipped events and scan/published cursor mismatch', 'لاگ اتصال‌دهنده: رویداد ردشده و تفاوت cursor خوانده‌شده و منتشرشده'),
      configuration: t('Deployment: bootstrap mode changed', 'انتشار: حالت راه‌اندازی تغییر کرده'),
      restartDidNotRepair: t('Fresh trace after API restart remains stale', 'رد تازه پس از راه‌اندازی دوبارهٔ API هنوز قدیمی است'),
      cacheNotUsed: t('Affected trace did not use a response cache', 'رد مربوط از کش پاسخ استفاده نکرده'),
      unaffectedFlow: t('An unaffected flow bounds the known impact', 'یک مسیر سالم به مشخص شدن دامنهٔ اثر کمک می‌کند')
    };
    const persist = () => { const next = {workspace}; if (previousEvidence) next.evidence = previousEvidence; if (typeof context.save === 'function') context.save(next); };
    const describe = row => {
      const r = row.raw;
      if (row.type === 'trace') return `${r.trace_id} · ${r.query}`;
      if (row.type === 'log') return r.event;
      if (row.type === 'deployment') return r.deployment_id;
      return `${r.source_id} · ${t('approved', 'تأییدشده')} v${r.current_approved_version} / ${t('indexed', 'نمایه')} v${r.indexed_version}`;
    };
    const selectOptions = (items, value) => Object.entries(items).map(([id, label]) => `<option value="${esc(id)}"${id === value ? ' selected' : ''}>${esc(label)}</option>`).join('');
    const metric = (label, value, note) => `<div class="lab-metric"><span>${esc(label)}</span><strong dir="auto">${esc(value)}</strong><small>${esc(note)}</small></div>`;
    function render() {
      const simulation = simulate(workspace.actions);
      const filtered = filterRecords(data, workspace.recordType, workspace.phase);
      const selected = records.find(row => row.id === workspace.selectedRecord);
      const comparison = compareEvidence(data, workspace.evidenceIds, workspace.hypothesis);
      const checksPassed = Object.values(simulation.checks).filter(Boolean).length;
      const last = simulation.history[simulation.history.length - 1];
      container.innerHTML = `<div class="fde-lab incident-lab" dir="${lang === 'fa' ? 'rtl' : 'ltr'}">
        <div class="lab-brief"><span class="lab-eyebrow">${t('INCIDENT WORKBENCH', 'میز بررسی رخداد')}</span>
        <p>${t('Maya reports: “Two agents corrected drafts saying seven days. The policy changed to fourteen this morning. The dashboard is green.” Find what changed, contain the affected slice and demonstrate recovery.', 'مایا می‌گوید: «دو کارشناس پیش‌نویس هفت‌روزه را اصلاح کردند. سیاست امروز صبح به چهارده روز تغییر کرد، اما داشبورد سبز است.» تغییر را پیدا کن، محدودهٔ آسیب‌دیده را مهار کن و بازیابی را نشان بده.')}</p>
        <small>${t('All records and actions are synthetic. Record inspection uses the supplied evidence; recovery actions change only the local simulation. Nothing is sent to a real service. HTTP 200 is not an answer-quality check.', 'همهٔ رکوردها و اقدام‌ها ساختگی‌اند. بررسی از شواهد بسته استفاده می‌کند؛ اقدام بازیابی فقط شبیه‌سازی محلی را تغییر می‌دهد. چیزی به سرویس واقعی فرستاده نمی‌شود. HTTP 200 آزمون کیفیت پاسخ نیست.')}</small></div>
        <section class="lab-form-section"><h3>${t('1. Inspect and pin evidence', '۱. شواهد را بررسی و انتخاب کن')}</h3>
        <div class="lab-controls"><label class="lab-field"><span>${t('Record type', 'نوع رکورد')}</span><select data-field="recordType" aria-label="${t('Record type', 'نوع رکورد')}">${selectOptions(types, workspace.recordType)}</select></label>
        <label class="lab-field"><span>${t('Timeline window', 'بازهٔ خط زمانی')}</span><select data-field="phase" aria-label="${t('Timeline window', 'بازهٔ خط زمانی')}">${selectOptions(phases, workspace.phase)}</select></label></div>
        <p class="lab-caption">${t('Read source versions, a failing trace and the connector bootstrap record together. Pin records that support or weaken your explanation. Recovery records are a worked comparison; investigate before opening them.', 'نسخه‌های منبع، رد خطادار و رکورد راه‌اندازی اتصال‌دهنده را کنار هم بخوان. رکوردی را انتخاب کن که توضیحت را تأیید یا تضعیف می‌کند. رکوردهای بازیابی پاسخ نمونه‌اند؛ اول خودت بررسی کن.')}</p>
        <div class="incident-evidence-columns"><div><div class="lab-table-wrap incident-record-list"><table class="lab-table"><thead><tr><th>${t('UTC time', 'زمان UTC')}</th><th>${t('Evidence', 'شاهد')}</th><th>${t('Inspect / cite', 'بررسی / استناد')}</th></tr></thead><tbody>${filtered.map(row => `<tr><td dir="ltr">${esc(row.at.slice(11, 19))}</td><td><small>${esc(types[row.type])}</small><br>${esc(describe(row))}</td><td><button type="button" class="lab-chip" data-inspect="${esc(row.id)}">${t('Inspect', 'بررسی')}</button> <button type="button" class="lab-chip" data-pin="${esc(row.id)}" aria-pressed="${workspace.evidenceIds.includes(row.id)}">${workspace.evidenceIds.includes(row.id) ? t('Pinned ✓', 'انتخاب شد ✓') : t('Pin evidence', 'انتخاب شاهد')}</button></td></tr>`).join('')}</tbody></table></div>
        <p class="lab-caption">${filtered.length} ${t('records shown;', 'رکورد نمایش داده شد؛')} ${workspace.evidenceIds.length} ${t('pinned.', 'شاهد انتخاب شده است.')}</p></div>
        <div data-record-detail tabindex="0">${selected ? `<h4>${esc(describe(selected))}</h4><pre class="lab-code" dir="ltr"><code>${esc(JSON.stringify(selected.raw, null, 2))}</code></pre>` : `<p class="lab-empty">${t('Choose Inspect to read a complete record. Raw log keys stay in their original format.', 'برای خواندن رکورد کامل، «بررسی» را بزن. کلیدهای لاگ به قالب اصلی نمایش داده می‌شوند.')}</p>`}</div></div>
        </section>
        <section class="lab-form-section"><h3>${t('2. Explain the mechanism', '۲. علت را با شواهد توضیح بده')}</h3>
        <label class="lab-field"><span>${t('Working explanation', 'توضیح فعلی')}</span><select data-field="hypothesis" aria-label="${t('Working explanation', 'توضیح فعلی')}">${selectOptions(hypotheses, workspace.hypothesis)}</select></label>
        <label class="lab-field"><span>${t('Your incident note and customer update', 'یادداشت رخداد و خبر به مشتری')}</span><textarea data-field="notes" rows="5" maxlength="12000" placeholder="${t('Known impact; cited IDs; alternatives; containment; next check; next customer update.', 'دامنهٔ معلوم؛ شناسهٔ شاهد؛ فرضیه‌های دیگر؛ مهار؛ بررسی بعدی؛ زمان خبر بعدی.')}">${esc(workspace.notes)}</textarea></label>
        <button type="button" class="lab-primary" data-compare>${t('Compare my cited evidence', 'مقایسهٔ شواهد انتخاب‌شده')}</button>
        <div data-comparison aria-live="polite">${workspace.compared ? `<div class="lab-verdict"><strong>${t('Evidence coverage, not a writing grade', 'پوشش شواهد، نه نمرهٔ نوشته')}</strong><p>${workspace.hypothesis === 'checkpoint' ? (comparison.mechanismSupported ? t('Your citations connect the outdated trace, the approved source change and the skipped updates. That supports the checkpoint/index explanation in this evidence pack.', 'شواهدت رد قدیمی، تغییر منبع تأییدشده و رویدادهای ردشده را به هم وصل می‌کنند. این‌ها از توضیح checkpoint و نمایه در این بسته پشتیبانی می‌کنند.') : t('The checkpoint explanation needs a cited affected trace, a changed source snapshot and the bootstrap log. Pin the missing links before claiming a root cause.', 'توضیح checkpoint به رد آسیب‌دیده، تصویر تغییر منبع و لاگ راه‌اندازی نیاز دارد. قبل از اعلام علت، پیوندهای گمشده را انتخاب کن.')) : t('This explanation does not fit the full supplied record: source approval changed, cache was unused, ordinary requests succeeded, and the quoted text matches a stale index. Check the connector bootstrap and published cursor before settling on a cause.', 'این توضیح با همهٔ شواهد سازگار نیست: منبع تغییر کرده، کش استفاده نشده، درخواست‌ها عادی تمام شده‌اند و متن پاسخ با نمایهٔ قدیمی یکی است. قبل از نتیجه‌گیری، راه‌اندازی اتصال‌دهنده و cursor منتشرشده را بررسی کن.')}</p><ul>${Object.entries(comparison.facts).map(([key, present]) => `<li>${present ? '✓ ' : '○ '}${esc(factLabels[key])} — ${present ? t('in your citations', 'در شواهد تو هست') : t('not yet cited', 'هنوز شاهدی برایش انتخاب نشده')}</li>`).join('')}</ul><p class="lab-caption">${t('Your prose is not automatically assessed. Ask a peer to check the causal chain, uncertainty and customer update; a pinned record does not prove you interpreted it correctly.', 'متنت خودکار ارزیابی نمی‌شود. از یک همکار بخواه رابطهٔ علت، ابهام و خبر مشتری را بررسی کند؛ انتخاب رکورد ثابت نمی‌کند آن را درست فهمیده‌ای.')}</p></div>` : ''}</div>
        </section>
        <section class="lab-form-section"><h3>${t('3. Rehearse containment and recovery', '۳. مهار و بازیابی را تمرین کن')}</h3>
        <p class="lab-caption">${t('Start from the stale state, not the reference recovery. Actions run in order. Try a restart or an early resume, then see what still needs evidence. Replay again after recovery to check duplicate handling.', 'از وضعیت قدیمی شروع کن، نه از بازیابی نمونه. اقدام‌ها به ترتیب اجرا می‌شوند. راه‌اندازی دوباره یا ادامهٔ زودهنگام را امتحان کن و ببین چه چیزی هنوز مدرک می‌خواهد. پس از بازیابی، دوباره بازپخش کن تا رفتار تکرار را ببینی.')}</p>
        <div class="lab-metrics">${metric(t('Approved / indexed version', 'نسخهٔ تأییدشده / نمایه'), `2 / ${simulation.indexVersion}`, simulation.generation)}${metric(t('Scan / published cursor', 'cursor خواندن / انتشار'), `${simulation.scanCursor} / ${simulation.publishedCursor}`, simulation.connectorFixed ? t('Configuration restored', 'تنظیم برگشته') : t('Bootstrap configuration is faulty', 'تنظیم راه‌اندازی مشکل دارد'))}${metric(t('Affected draft topics', 'پیش‌نویس موضوع آسیب‌دیده'), simulation.paused ? t('Paused', 'متوقف') : simulation.resumed ? t('Resumed', 'ازسرگرفته') : t('Still running', 'هنوز فعال'), t('Human review remains required', 'بازبینی انسانی همچنان لازم است'))}${metric(t('Fresh checks passed', 'بررسی تازهٔ موفق'), `${checksPassed} / 4`, `${simulation.upserts} ${t('upserts;', 'ثبت؛')} ${simulation.duplicateEventsIgnored} ${t('duplicates ignored', 'تکرار کنارگذاشته‌شده')}`)}</div>
        <div class="lab-samples">${actionIds.map(id => `<button type="button" class="${id === 'resume' ? 'lab-primary' : 'lab-chip'}" data-action="${id}"${workspace.actions.length >= 60 ? ' disabled' : ''}>${esc(actionLabels[id])}</button>`).join('')}</div>
        <div class="lab-verdict" role="status">${last ? esc(outcomes[last.outcome] || last.outcome) : t('No recovery action has run yet.', 'هنوز اقدامی برای بازیابی انجام نشده است.')}</div>
        ${simulation.checkRecords.length ? `<h4>${t('Fresh simulated requests', 'درخواست‌های تازهٔ شبیه‌سازی‌شده')}</h4><div class="lab-table-wrap"><table class="lab-table"><thead><tr><th>${t('Request ID', 'شناسهٔ درخواست')}</th><th>${t('Check', 'بررسی')}</th><th>${t('Result', 'نتیجه')}</th></tr></thead><tbody>${simulation.checkRecords.map(r => `<tr><td dir="ltr">${esc(r.requestId)}</td><td>${esc(actionLabels['check-' + r.check])}</td><td>${r.passed ? '✓' : '✕'} <span dir="auto">${esc(r.check === 'en' || r.check === 'fa' ? (r.passed ? t('14 days / version 2', '۱۴ روز / نسخهٔ ۲') : t('7 days / version 1', '۷ روز / نسخهٔ ۱')) : r.check === 'delivery' ? t('Domestic Express: 1–2 business days', 'ارسال سریع داخلی: ۱ تا ۲ روز کاری') : t('Finance-only and other-tenant evidence excluded', 'مدرک مالی محدود و مشتری دیگر کنار گذاشته شد'))}</span> <small>(${esc(r.generation)})</small></td></tr>`).join('')}</tbody></table></div>` : ''}
        <details class="lab-hint"><summary>${t('Action history', 'تاریخچهٔ اقدام‌ها')}</summary><ol>${simulation.history.map(r => `<li>${esc(actionLabels[r.action])}: ${esc(outcomes[r.outcome] || r.outcome)}</li>`).join('')}</ol></details>
        <button type="button" class="lab-chip" data-reset>${t('Restart this simulation', 'شروع دوبارهٔ شبیه‌سازی')}</button>
        <p class="lab-caption">${t('Reset clears only the local action history. Your citations, note and previously saved evidence remain. This is a finite training model, not a real connector or SSO test.', 'شروع دوباره فقط تاریخچهٔ اقدام‌های محلی را پاک می‌کند. شواهد انتخابی، یادداشت و نتیجهٔ ذخیره‌شده می‌مانند. این مدل آموزشی محدود است، نه آزمون اتصال‌دهنده یا SSO واقعی.')}</p>
        </section>
        <div class="lab-evidence"><button type="button" class="lab-primary" data-save-evidence${!workspace.actions.length && !workspace.compared ? ' disabled' : ''}>${t('Save investigation evidence', 'ذخیرهٔ شواهد بررسی')}</button><span class="lab-save-status" role="status">${esc(saveMessage || t('Save a partial investigation at any time after a comparison or action. The lab is marked complete only after verified recovery, a cited comparison and your written note.', 'پس از مقایسه یا یک اقدام می‌توانی بررسی ناتمام را ذخیره کنی. آزمایش فقط پس از بازیابی بررسی‌شده، مقایسهٔ مستند و یادداشت خودت کامل می‌شود.'))}</span></div>
        <p><a href="#/notebook/runbook">${t('Carry the recovery steps into your runbook', 'مراحل بازیابی را به راهنمای عملیات منتقل کن')}</a></p>
      </div>`;
    }
    function renderKeepingFocus(button) {
      const attributes = ['data-inspect', 'data-pin', 'data-compare', 'data-action', 'data-reset', 'data-save-evidence'];
      const attribute = attributes.find(name => button.hasAttribute(name));
      const value = attribute ? button.getAttribute(attribute) : null;
      const listScroll = container.querySelector('.incident-record-list')?.scrollTop || 0;
      const detailScroll = container.querySelector('[data-record-detail]')?.scrollTop || 0;
      render();
      const recordList = container.querySelector('.incident-record-list');
      const detail = container.querySelector('[data-record-detail]');
      if (recordList) recordList.scrollTop = listScroll;
      if (detail && attribute !== 'data-inspect') detail.scrollTop = detailScroll;
      if (!attribute) return;
      const replacement = [...container.querySelectorAll('button')].find(item => item.hasAttribute(attribute) && item.getAttribute(attribute) === value);
      if (replacement && !replacement.disabled) replacement.focus({preventScroll: true});
    }
    container.addEventListener('change', event => {
      const field = event.target.dataset && event.target.dataset.field;
      if (!['recordType', 'phase', 'hypothesis'].includes(field)) return;
      workspace[field] = event.target.value;
      if (field === 'hypothesis') workspace.compared = false;
      saveMessage = ''; persist(); render();
      const replacement = container.querySelector(`[data-field="${field}"]`);
      if (replacement) replacement.focus({preventScroll: true});
    });
    container.addEventListener('input', event => {
      if (event.target.dataset && event.target.dataset.field === 'notes') { workspace.notes = event.target.value.slice(0, 12000); saveMessage = ''; persist(); }
    });
    container.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button || !container.contains(button)) return;
      saveMessage = '';
      if (button.dataset.inspect) { workspace.selectedRecord = button.dataset.inspect; persist(); renderKeepingFocus(button); return; }
      if (button.dataset.pin) {
        const id = button.dataset.pin;
        workspace.evidenceIds = workspace.evidenceIds.includes(id) ? workspace.evidenceIds.filter(x => x !== id) : [...workspace.evidenceIds, id].slice(0, 40);
        workspace.compared = false; persist(); renderKeepingFocus(button); return;
      }
      if (button.hasAttribute('data-compare')) { workspace.compared = true; persist(); renderKeepingFocus(button); return; }
      if (button.dataset.action && actionIds.includes(button.dataset.action) && workspace.actions.length < 60) { workspace.actions.push(button.dataset.action); persist(); renderKeepingFocus(button); return; }
      if (button.hasAttribute('data-reset')) { workspace.actions = []; persist(); renderKeepingFocus(button); return; }
      if (button.hasAttribute('data-save-evidence') && (workspace.actions.length || workspace.compared)) {
        const simulation = simulate(workspace.actions);
        const comparison = compareEvidence(data, workspace.evidenceIds, workspace.hypothesis);
        const complete = simulation.resumed && workspace.compared && comparison.hypothesis === 'checkpoint' && comparison.mechanismSupported && workspace.notes.trim().length > 0;
        previousEvidence = {kind: 'simulation', lab: 'incident', recordedAt: new Date().toISOString(),
          configuration: {evidenceIds: [...workspace.evidenceIds], hypothesis: workspace.hypothesis, actions: [...workspace.actions], note: workspace.notes},
          result: {complete, comparison, simulation},
          summary: {en: `Synthetic incident rehearsal. ${simulation.checkRecords.filter(r => r.passed).length} fresh checks passed; recovery ${simulation.resumed ? 'resumed with human review' : 'not yet resumed'}. Written reasoning remains self/peer reviewed.`,
            fa: `تمرین رخداد ساختگی. ${simulation.checkRecords.filter(r => r.passed).length} بررسی تازه موفق بود؛ ${simulation.resumed ? 'کار با بازبینی انسانی ادامه یافت' : 'کار هنوز از سر گرفته نشده'}. استدلال نوشتاری با خودارزیابی یا همکار بررسی می‌شود.`}};
        persist();
        if (complete && typeof context.complete === 'function') context.complete();
        saveMessage = complete ? t('Saved as a completed simulation, not production experience.', 'به‌عنوان شبیه‌سازی کامل ذخیره شد، نه تجربهٔ استقرار واقعی.') : t('Saved as an unfinished simulation. Continue the evidence chain and recovery checks.', 'به‌عنوان شبیه‌سازی ناتمام ذخیره شد. پیوند شواهد و بررسی بازیابی را ادامه بده.');
        renderKeepingFocus(button);
      }
    });
    render();
  }
})(typeof window === 'undefined' ? {} : window);
