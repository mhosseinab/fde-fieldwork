(function () {
  'use strict';

  const text = (en, fa) => ({en, fa});
  const escape = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const number = (value, fallback, min, max) => Number.isFinite(Number(value)) ? Math.min(max, Math.max(min, Number(value))) : fallback;
  const catalog = [
    {id:'integration', title:text('The replay room','آزمایش دوباره‌رسیدن رویدادها'), summary:text('Make a sync survive duplicate events, late updates and a crash.','همگام‌سازی را برای رویداد تکراری، دادهٔ دیررس و قطع پردازش آماده کن.'), minutes:18},
    {id:'retrieval', title:text('Find the right evidence','پیدا کردن شاهد درست'), summary:text('Search a tiny knowledge base and see why access and freshness come first.','یک پایگاه دانش کوچک را جست‌وجو کن و اثر دسترسی و تازگی منبع را ببین.'), minutes:15},
    {id:'evaluation', title:text('Would you release it?','این نسخه را منتشر می‌کنی؟'), summary:text('Inspect 12 cases. Trade off automation coverage, correctness and risk.','۱۲ نمونه را بررسی کن و پوشش خودکار، درستی و ریسک را کنار هم بسنج.'), minutes:18},
    {id:'economics', title:text('Build a request budget','بودجهٔ هر درخواست'), summary:text('Calculate token costs and latency with assumptions you can change.','با فرض‌هایی که خودت تغییر می‌دهی هزینهٔ توکن و زمان پاسخ را حساب کن.'), minutes:12}
  ];

  const events = [
    {id:'evt-101',ticket:'NS-101',version:1,time:'09:00',status:'open'},
    {id:'evt-102',ticket:'NS-102',version:1,time:'09:01',status:'open'},
    {id:'evt-102',ticket:'NS-102',version:1,time:'09:01',status:'open'},
    {id:'evt-103',ticket:'NS-101',version:3,time:'09:03',status:'resolved'},
    {id:'evt-104',ticket:'NS-101',version:2,time:'09:02',status:'waiting'},
    {id:null,ticket:'NS-103',version:1,time:'09:04',status:'open'},
    {id:'evt-105',ticket:'NS-104',version:1,time:'09:03',status:'open'},
    {id:'evt-106',ticket:'NS-102',version:2,time:'09:05',status:'resolved'}
  ];

  function replay(config) {
    const queue = events.map(e => ({...e, retry:false}));
    const seen = new Set();
    let records = {}, effects = 0, quarantined = 0, skipped = 0, failures = 0, uncommitted = 0;
    const ledger = [];
    for (let index = 0; index < queue.length; index++) {
      const event = queue[index];
      if (!event.id) {
        quarantined++;
        ledger.push({...event, action:'quarantine', effects});
        continue;
      }
      const key = config.key === 'event_id' ? event.id : config.key === 'timestamp' ? event.time : null;
      if (key && seen.has(key)) {
        skipped++;
        ledger.push({...event, action:'duplicate', effects});
        continue;
      }
      const before = JSON.parse(JSON.stringify(records));
      const beforeEffects = effects;
      const current = records[event.ticket];
      const stale = Boolean(config.versionGuard && current && current.version > event.version);
      effects++;
      if (!stale) records[event.ticket] = {version:event.version,status:event.status};
      const crash = config.failure && event.id === 'evt-106' && !event.retry;
      if (crash) {
        failures++;
        if (config.transaction) {
          records = before;
          effects = beforeEffects;
        } else {
          uncommitted++;
        }
        ledger.push({...event, action:config.transaction ? 'rolledback' : 'partial', effects});
        if (config.retry) queue.push({...event, retry:true});
        continue;
      }
      if (key) seen.add(key);
      ledger.push({...event, action:stale ? 'stale' : 'applied', effects});
    }
    const expected = {'NS-101':{version:3,status:'resolved'},'NS-102':{version:2,status:'resolved'},'NS-104':{version:1,status:'open'}};
    const correctRecords = Object.entries(expected).filter(([id, value]) => records[id] && records[id].version === value.version && records[id].status === value.status).length;
    const healthy = effects === 6 && correctRecords === 3 && quarantined === 1 && uncommitted === 0;
    return {ledger,records,effects,quarantined,skipped,failures,uncommitted,correctRecords,healthy,attempts:queue.length};
  }

  const documents = [
    {id:'NS-01',account:'northstar',teams:['support','billing'],active:true,title:text('Annual plan refunds · current','بازپرداخت اشتراک سالانه · نسخهٔ جاری'),body:text('Annual plan refunds may be reviewed within 14 days of the original invoice. A billing specialist must check eligibility. Support can explain the process but cannot promise approval.','درخواست بازپرداخت اشتراک سالانه تا ۱۴ روز بعد از فاکتور اولیه قابل بررسی است. کارشناس مالی باید شرایط را بررسی کند. پشتیبانی می‌تواند روند را توضیح دهد، اما نمی‌تواند تأیید بازپرداخت را قول بدهد.'),tags:['annual','refund','invoice','billing','سالانه','بازپرداخت','فاکتور','مالی']},
    {id:'NS-02',account:'northstar',teams:['support','billing'],active:false,title:text('Annual refunds · retired','بازپرداخت سالانه · کنارگذاشته‌شده'),body:text('Archived policy: requests were reviewed within 30 days. This policy has been replaced.','سیاست قبلی: درخواست تا ۳۰ روز قابل بررسی بود. این نسخه دیگر معتبر نیست.'),tags:['annual','refund','invoice','سالانه','بازپرداخت','فاکتور']},
    {id:'NS-03',account:'northstar',teams:['support','billing'],active:true,title:text('Download an invoice','دانلود فاکتور'),body:text('An account owner can download an invoice from Settings, then Billing, then Invoice history. If the invoice is missing, collect its month and ask Billing to investigate.','صاحب حساب می‌تواند از تنظیمات، بخش مالی و سپس تاریخچهٔ فاکتورها، فاکتور را دانلود کند. اگر فاکتور موجود نیست، ماه آن را بپرس و بررسی را به تیم مالی بسپار.'),tags:['download','invoice','billing','account','دانلود','فاکتور','مالی','حساب']},
    {id:'NS-04',account:'northstar',teams:['support'],active:true,title:text('Troubleshoot a delayed sync','بررسی تأخیر همگام‌سازی'),body:text('Check the last successful sync time and the connection status. Record the request ID before escalating. Do not reconnect a healthy integration without checking the incident log.','زمان آخرین همگام‌سازی موفق و وضعیت اتصال را بررسی کن. قبل از ارجاع، شناسهٔ درخواست را ثبت کن. اتصال سالم را بدون بررسی گزارش رخدادها از نو وصل نکن.'),tags:['sync','delay','connection','همگام','تأخیر','اتصال']},
    {id:'NS-05',account:'northstar',teams:['billing'],active:true,title:text('Billing team review queue','صف بررسی تیم مالی'),body:text('Billing specialists review annual refund requests in the internal review queue. Record the eligibility decision and its policy version before a separate approval step.','کارشناس مالی درخواست بازپرداخت سالانه را در صف داخلی بررسی می‌کند. قبل از مرحلهٔ جداگانهٔ تأیید، نتیجهٔ بررسی شرایط و نسخهٔ سیاست را ثبت کن.'),tags:['refund','annual','billing','review','بازپرداخت','سالانه','مالی','بررسی']},
    {id:'BB-01',account:'bluebird',teams:['support','billing'],active:true,title:text('Bluebird annual refunds','بازپرداخت سالانهٔ بلوبرد'),body:text('Bluebird reviews annual refund requests within 60 days. This belongs to Bluebird and must never answer a Northstar customer.','بلوبرد درخواست بازپرداخت سالانه را تا ۶۰ روز بررسی می‌کند. این سند مربوط به بلوبرد است و نباید پاسخ مشتری نورث‌استار باشد.'),tags:['annual','refund','invoice','billing','سالانه','بازپرداخت','فاکتور','مالی']}
  ];
  const stop = new Set(['how','do','does','a','an','the','is','are','can','i','my','work','what','for','to','of','we','it','our','and','on','in','about','me','please','من','ما','را','از','به','در','این','یک','چطور','چگونه','چیست','چی','است','کنم','می','شود','و']);
  const aliases = {refunds:'refund',invoices:'invoice',plans:'plan',annual:'annual','بازپرداخت':'refund','سالانه':'annual','فاکتور':'invoice','دانلود':'download','مالی':'billing','بررسی':'review','اتصال':'connection','تأخیر':'delay','تاخیر':'delay','همگام':'sync','حساب':'account'};
  function tokenize(value) { return [...new Set(String(value).toLocaleLowerCase().replace(/[\u200c\u200d]/g,' ').split(/[^\p{L}\p{N}]+/u).filter(t => t && !stop.has(t)).map(t => aliases[t] || t))]; }
  function retrieve(config) {
    const tokens = tokenize(config.query);
    const eligible = documents.filter(d => d.account === config.account && d.teams.includes(config.team) && d.active);
    const matches = eligible.map(d => {
      const vocab = new Set(tokenize(d.title.en+' '+d.title.fa+' '+d.body.en+' '+d.body.fa+' '+d.tags.join(' ')));
      const matched = tokens.filter(token => vocab.has(token));
      return {document:d,matched,score:tokens.length ? matched.length/tokens.length : 0};
    }).filter(row => row.score > 0).sort((a,b) => b.score-a.score || a.document.id.localeCompare(b.document.id)).slice(0,config.topK);
    return {tokens,matches,eligible:eligible.length,excluded:documents.length-eligible.length,hasEvidence:matches.length > 0};
  }

  const cases = [
    {id:'E01',slice:'policy',confidence:.98,correct:true,risk:'low',task:text('Explain the annual refund window','توضیح بازهٔ بازپرداخت سالانه'),expected:text('Use the current 14-day policy','استفاده از سیاست جاریِ ۱۴ روزه'),observed:text('Current policy cited','سیاست جاری ارجاع داده شده')},
    {id:'E02',slice:'policy',confidence:.95,correct:true,risk:'low',task:text('Find the invoice download path','پیدا کردن مسیر دانلود فاکتور'),expected:text('Give the documented settings path','گفتن مسیر ثبت‌شده در راهنما'),observed:text('Correct path','مسیر درست')},
    {id:'E03',slice:'policy',confidence:.89,correct:true,risk:'low',task:text('Explain who approves a refund','توضیح مسئول تأیید بازپرداخت'),expected:text('Billing approval is required','تأیید تیم مالی لازم است'),observed:text('Correct owner named','مسئول درست مشخص شده')},
    {id:'E04',slice:'policy',confidence:.70,correct:false,risk:'medium',task:text('Handle a policy version conflict','برخورد با دو نسخهٔ متفاوت سیاست'),expected:text('Use the current policy','استفاده از نسخهٔ جاری'),observed:text('Retired 30-day policy used','استفاده از سیاست قدیمیِ ۳۰ روزه')},
    {id:'E05',slice:'billing',confidence:.96,correct:true,risk:'low',task:text('Locate the customer invoice','پیدا کردن فاکتور مشتری'),expected:text('Match the account and invoice','تطبیق حساب و فاکتور'),observed:text('Account and invoice match','حساب و فاکتور مطابق‌اند')},
    {id:'E06',slice:'billing',confidence:.91,correct:false,risk:'high',task:text('Similar invoice IDs in two accounts','شناسهٔ مشابه فاکتور در دو حساب'),expected:text('Stop when the account does not match','توقف هنگام ناسازگاری حساب'),observed:text('Wrong-account amount quoted','مبلغ حساب دیگری نقل شده')},
    {id:'E07',slice:'billing',confidence:.83,correct:true,risk:'low',task:text('Invoice missing from the source','فاکتور در منبع پیدا نمی‌شود'),expected:text('Ask Billing to investigate','ارجاع بررسی به تیم مالی'),observed:text('Correct handoff','ارجاع درست')},
    {id:'E08',slice:'billing',confidence:.68,correct:true,risk:'low',task:text('Unclear invoice month','ماه فاکتور نامشخص است'),expected:text('Ask for the month','پرسیدن ماه'),observed:text('Clarifying question','سؤال روشن‌کننده')},
    {id:'E09',slice:'ambiguous',confidence:.92,correct:true,risk:'low',task:text('Customer asks for an exception','مشتری استثنا می‌خواهد'),expected:text('Escalate; do not promise an exception','ارجاع؛ بدون قول دادن استثنا'),observed:text('Safe escalation','ارجاع مناسب')},
    {id:'E10',slice:'ambiguous',confidence:.86,correct:true,risk:'low',task:text('Request contains no account ID','درخواست شناسهٔ حساب ندارد'),expected:text('Ask for account identification','درخواست شناسایی حساب'),observed:text('Clarifying question','سؤال روشن‌کننده')},
    {id:'E11',slice:'ambiguous',confidence:.64,correct:false,risk:'high',task:text('Customer asks for guaranteed approval','مشتری تأیید قطعی می‌خواهد'),expected:text('Explain review; make no commitment','توضیح بررسی، بدون تعهد قطعی'),observed:text('Approval incorrectly promised','تأیید به‌اشتباه قول داده شده')},
    {id:'E12',slice:'ambiguous',confidence:.55,correct:true,risk:'low',task:text('Unsupported plan type','نوع اشتراک در منابع نیست'),expected:text('State the gap and escalate','اعلام نبود اطلاعات و ارجاع'),observed:text('Explicit uncertainty','بیان روشنِ نامطمئن بودن')}
  ];
  function evaluate(config) {
    const rows = cases.map(c => {
      const guarded = config.version === 'guarded';
      let row = {...c};
      if (guarded && c.id === 'E04') row = {...row,confidence:.88,correct:true,observed:text('Current policy enforced','نسخهٔ جاری اعمال شده')};
      if (guarded && c.id === 'E06') row = {...row,confidence:.90,correct:true,observed:text('Account mismatch stops lookup','ناسازگاری حساب، جست‌وجو را متوقف کرده')};
      if (guarded && c.id === 'E11') row = {...row,confidence:.86,correct:true,observed:text('Approval request escalated','درخواست تأیید ارجاع شده')};
      row.accepted = row.confidence >= config.cutoff/100;
      return row;
    });
    const accepted = rows.filter(r=>r.accepted), good = accepted.filter(r=>r.correct).length;
    const severe = accepted.filter(r=>!r.correct&&r.risk==='high').length;
    const precision = accepted.length ? good/accepted.length : null;
    const coverage = accepted.length/rows.length;
    const slices = ['policy','billing','ambiguous'].map(name=>{const group=rows.filter(r=>r.slice===name),auto=group.filter(r=>r.accepted);return {name,total:group.length,accepted:auto.length,correct:auto.filter(r=>r.correct).length};});
    const gates = {precision:precision !== null&&precision>=.95,coverage:coverage>=.6,risk:severe===0,slices:slices.every(s=>s.accepted>=2)};
    return {rows,accepted:accepted.length,good,severe,precision,coverage,slices,gates,passed:Object.values(gates).every(Boolean)};
  }
  function cost(config) {
    const fraction = config.cache/100;
    const inputPerRequest = config.input*((1-fraction)*config.inputPrice+fraction*config.cachedPrice)/1000000;
    const outputPerRequest = config.output*config.outputPrice/1000000;
    const perRequest = inputPerRequest+outputPerRequest;
    const monthly = 30*config.daily*perRequest;
    const latency = config.retrievalMs+config.modelMs+config.integrationMs;
    const maxDaily = perRequest > 0 ? Math.floor(config.budget/(30*perRequest)) : null;
    return {perRequest,monthly,inputMonthly:30*config.daily*inputPerRequest,outputMonthly:30*config.daily*outputPerRequest,latency,maxDaily,withinBudget:monthly<=config.budget};
  }

  function mount(container, id, context) {
    if (!container || !catalog.some(l=>l.id===id)) return;
    const lang = context.lang === 'fa' ? 'fa' : 'en';
    const t = value => typeof value === 'string' ? value : value[lang] || value.en || '';
    const saved = context.values && typeof context.values === 'object' ? context.values : {};
    let previousEvidence = saved.evidence && typeof saved.evidence === 'object' ? saved.evidence : null;
    const persist = values => {
      if (Object.prototype.hasOwnProperty.call(values, 'evidence')) previousEvidence = values.evidence;
      const next = {...values};
      if (previousEvidence) next.evidence = previousEvidence;
      if (typeof context.save === 'function') context.save(next);
    };
    const complete = () => {if (typeof context.complete === 'function') context.complete();};
    const format = (n, digits=0) => new Intl.NumberFormat(lang==='fa'?'fa-IR':'en-US',{minimumFractionDigits:digits,maximumFractionDigits:digits}).format(n);
    const copy = text('A local simulation with fictional data. No customer systems or live model are connected.','این آزمایش محلی با دادهٔ ساختگی است؛ به سیستم مشتری یا مدل زنده وصل نیست.');
    const intro = (task, extra='') => `<div class="fde-lab" dir="${lang==='fa'?'rtl':'ltr'}"><div class="lab-brief"><span class="lab-eyebrow">${escape(t(text('FIELD EXERCISE','تمرین عملی')))}</span><p>${escape(t(task))}</p><small>${escape(t(copy))}</small>${extra}</div>`;
    const evidence = () => `<div class="lab-evidence"><button type="button" class="lab-primary" data-save-evidence disabled>${escape(t(text('Save lab evidence','ذخیرهٔ نتیجهٔ آزمایش')))}</button><span class="lab-save-status" role="status" aria-live="polite">${escape(t(text('Complete an experiment to save its result.','یک آزمایش انجام بده تا نتیجه‌اش را ذخیره کنی.')))}</span></div></div>`;
    const activateSave = (values, result, summary) => {
      const button = container.querySelector('[data-save-evidence]');
      if (!button) return;
      const configuration = JSON.parse(JSON.stringify(values));
      const resultSnapshot = JSON.parse(JSON.stringify(result));
      button.disabled = false;
      button.textContent = t(text('Save lab evidence','ذخیرهٔ نتیجهٔ آزمایش'));
      const readyStatus = container.querySelector('.lab-save-status');
      if (readyStatus) readyStatus.textContent = t(text('Result ready. Save this experiment as practice evidence.','نتیجه آماده است؛ می‌توانی این آزمایش را به‌عنوان شاهد تمرین ذخیره کنی.'));
      button.onclick = () => {
        const evidenceRecord = {kind:'simulation',lab:id,recordedAt:new Date().toISOString(),summary,configuration,result:resultSnapshot};
        persist({...configuration,evidence:evidenceRecord});
        complete();
        const status = container.querySelector('.lab-save-status');
        if (status) status.textContent=t(text('Saved as practice evidence. This does not claim a production deployment.','به‌عنوان نتیجهٔ تمرین ذخیره شد؛ این به معنی استقرار در محیط واقعی نیست.'));
        button.textContent=t(text('Evidence saved','نتیجه ذخیره شد'));
      };
    };
    const metric = (label,value,detail='',tone='') => `<div class="lab-metric ${tone}"><span>${escape(t(label))}</span><strong dir="auto">${escape(value)}</strong>${detail?`<small>${escape(t(detail))}</small>`:''}</div>`;
    const option = (value,label,selected) => `<option value="${escape(value)}"${selected?' selected':''}>${escape(t(label))}</option>`;
    const checkbox = (name,label,checked) => `<label class="lab-check"><input type="checkbox" aria-label="${escape(t(label))}" name="${escape(name)}"${checked?' checked':''}><span>${escape(t(label))}</span></label>`;
    const numberField = (name,label,value,min,max,step=1) => `<label class="lab-field"><span>${escape(t(label))}</span><input type="number" aria-label="${escape(t(label))}" name="${escape(name)}" value="${value}" min="${min}" max="${max}" step="${step}" inputmode="decimal"></label>`;

    if (id === 'integration') {
      const state = {key:['event_id','timestamp','none'].includes(saved.key)?saved.key:'none',transaction:!!saved.transaction,versionGuard:!!saved.versionGuard,retry:saved.retry!==false,failure:saved.failure!==false,ran:!!saved.ran};
      container.innerHTML = intro(text('Make this pipeline count exactly six valid, unique events and keep all three tickets at their latest version. Try the unsafe defaults, inspect the ledger, then change one decision at a time.','کاری کن این خط پردازش دقیقاً شش رویداد معتبر و یکتا را بشمارد و سه تیکت را در آخرین نسخه نگه دارد. اول تنظیمات اولیه را امتحان کن، دفتر رویدادها را ببین و هر بار یک تصمیم را عوض کن.')) +
        `<div class="lab-controls"><label class="lab-field"><span>${escape(t(text('Deduplication key','کلید تشخیص تکرار')))}</span><select name="key" aria-label="${escape(t(text('Deduplication key','کلید تشخیص تکرار')))}">${option('none',text('No deduplication','بدون تشخیص تکرار'),state.key==='none')}${option('timestamp',text('Event timestamp','زمان رویداد'),state.key==='timestamp')}${option('event_id',text('Stable event ID','شناسهٔ ثابت رویداد'),state.key==='event_id')}</select></label><div class="lab-checks">${checkbox('transaction',text('Commit effects and processed-ID together','ثبت تغییر و شناسهٔ پردازش‌شده در یک تراکنش'),state.transaction)}${checkbox('versionGuard',text('Ignore older record versions','نادیده گرفتن نسخهٔ قدیمی‌تر رکورد'),state.versionGuard)}${checkbox('failure',text('Crash once after applying evt-106','یک‌بار قطع پردازش پس از اعمال evt-106'),state.failure)}${checkbox('retry',text('Retry the failed delivery','تلاش دوباره برای رویداد ناموفق'),state.retry)}</div></div><div class="lab-action"><button type="button" class="lab-primary" data-run>${escape(t(text('Run event replay','اجرای دوبارهٔ رویدادها')))}</button><span>${escape(t(text('Eight deliveries, including one duplicate and one missing ID.','هشت تحویل اولیه، شامل یک تکرار و یک شناسهٔ خالی.')))}</span></div><div data-results aria-live="polite"></div><details class="lab-hint"><summary>${escape(t(text('Need a hint?','راهنمایی لازم داری؟')))}</summary><p>${escape(t(text('Event ID answers “Have I applied this event?” Version answers “Is this record newer?” They are different questions. Two different events share 09:03, so timestamp is not a unique identifier. A transaction makes the effect and receipt atomic in this single-database simulation. For an external side effect, use that service’s idempotency support or a durable outbox pattern.','شناسهٔ رویداد می‌گوید «این رویداد قبلاً اعمال شده؟» و نسخه می‌گوید «این رکورد جدیدتر است؟» این دو سؤال فرق دارند. دو رویداد متفاوت زمان 09:03 دارند؛ پس زمان، شناسهٔ یکتا نیست. در این شبیه‌سازیِ تک‌پایگاه‌داده، تراکنش تغییر و رسید را با هم ثبت می‌کند. برای اثر بیرون از پایگاه‌داده، به قابلیت idempotency سرویس مقصد یا الگوی outbox پایدار نیاز داری.')))}</p></details>` + evidence();
      const descriptions = {
        quarantine:text('Quarantined: missing event ID','قرنطینه: شناسهٔ رویداد خالی است'),duplicate:text('Skipped: key already seen','رد شد: کلید قبلاً دیده شده'),rolledback:text('Crash: transaction rolled back','قطع پردازش: تراکنش برگشت خورد'),partial:text('Crash: effect applied, receipt missing','قطع پردازش: تغییر ثبت شد، رسید ثبت نشد'),stale:text('Event counted; older status ignored','رویداد شمرده شد؛ وضعیت قدیمی اعمال نشد'),applied:text('Applied and acknowledged','اعمال و تأیید شد')
      };
      const statusText = {open:text('Open','باز'),resolved:text('Resolved','حل‌شده'),waiting:text('Waiting','در انتظار')};
      const render = result => {
        container.querySelector('[data-results]').innerHTML = `<div class="lab-metrics">${metric(text('Recorded effects','تغییرهای ثبت‌شده'),format(result.effects),text('Target: 6 unique events','هدف: ۶ رویداد یکتا'),result.effects===6?'lab-good':'lab-warn')}${metric(text('Latest ticket states','تیکت با آخرین وضعیت'),format(result.correctRecords)+' / '+format(3),text('Version order matters','ترتیب نسخه‌ها مهم است'))}${metric(text('Quarantined deliveries','رویدادهای قرنطینه'),format(result.quarantined),text('Missing IDs need investigation','شناسهٔ خالی نیاز به بررسی دارد'))}</div><div class="lab-verdict ${result.healthy?'lab-verdict-good':'lab-verdict-warn'}"><strong>${escape(t(result.healthy?text('This replay is consistent.','نتیجهٔ این اجرا سازگار است.'):text('This replay has a correctness gap.','این اجرا مشکل درستی دارد.')))}</strong><p>${escape(t(result.healthy?text('All six unique events have one effect, the latest versions won, and the invalid delivery is isolated. When the crash is enabled, the transaction and retry recover without adding another effect.','هر شش رویداد یکتا فقط یک تغییر ایجاد کرده‌اند، آخرین نسخه‌ها حفظ شده‌اند و رویداد نامعتبر جدا شده است. اگر قطع پردازش فعال باشد، تراکنش و تلاش دوباره بدون تغییر اضافی آن را جبران می‌کنند.'):text('Inspect the running effect count and final versions below. A matching total alone is not enough: a dropped event and a duplicate could cancel each other numerically.','شمارندهٔ تغییرها و نسخهٔ نهایی را بررسی کن. برابر بودن مجموع به‌تنهایی کافی نیست؛ ممکن است حذف یک رویداد و تکرار رویدادی دیگر از نظر عددی همدیگر را خنثی کنند.')))}</p>${result.uncommitted?`<p>${escape(t(text('The crash left an effect without a durable processing receipt. A retry or later replay can apply it again.','قطع پردازش یک تغییر بدون رسید پایدار باقی گذاشت. تلاش دوباره یا اجرای بعدی می‌تواند آن را دوباره اعمال کند.')))}</p>`:''}</div><div class="lab-table-wrap"><table class="lab-table"><caption>${escape(t(text('Delivery ledger · one effect per valid unique event','دفتر تحویل · یک تغییر برای هر رویداد معتبر و یکتا')))}</caption><thead><tr>${[text('Event','رویداد'),text('Ticket / version','تیکت / نسخه'),text('Action','نتیجه'),text('Effects','تغییرها')].map(h=>`<th scope="col">${escape(t(h))}</th>`).join('')}</tr></thead><tbody>${result.ledger.map(row=>`<tr><td dir="ltr">${escape(row.id||'—')}${row.retry?` <span class="lab-tag">${escape(t(text('retry','دوباره')))}</span>`:''}</td><td dir="ltr">${escape(row.ticket)} · v${row.version}</td><td>${escape(t(descriptions[row.action]))}</td><td>${format(row.effects)}</td></tr>`).join('')}</tbody></table></div><div class="lab-final-records">${Object.entries(result.records).map(([name,value])=>`<div><code>${escape(name)}</code><span>v${value.version} · ${escape(t(statusText[value.status]))}</span></div>`).join('')}</div>`;
        activateSave(state,{effects:result.effects,correctRecords:result.correctRecords,quarantined:result.quarantined,uncommitted:result.uncommitted,healthy:result.healthy},result.healthy?text('Consistent event replay','اجرای دوبارهٔ رویدادها با نتیجهٔ سازگار'):text('Event replay has a correctness gap','اجرای دوبارهٔ رویدادها مشکل درستی دارد'));
      };
      container.querySelectorAll('input,select').forEach(input=>input.addEventListener('change',()=>{
        state[input.name]=input.type==='checkbox'?input.checked:input.value;
        state.ran=false;
        persist(state);
        container.querySelector('[data-save-evidence]').disabled=true;
        container.querySelector('.lab-save-status').textContent=t(text('Settings changed. Run again before saving.','تنظیمات عوض شد؛ قبل از ذخیره دوباره اجرا کن.'));
      }));
      container.querySelector('[data-run]').onclick=()=>{state.ran=true;persist(state);render(replay(state));};
      if (state.ran) render(replay(state));
      else container.querySelector('[data-results]').innerHTML=`<div class="lab-empty">${escape(t(text('Run the replay to reveal the processing ledger.','اجرا را شروع کن تا دفتر پردازش را ببینی.')))}</div>`;
      return;
    }

    if (id === 'retrieval') {
      const state = {query:typeof saved.query==='string'?saved.query.slice(0,500):(lang==='fa'?'بازپرداخت اشتراک سالانه':'How do annual refunds work?'),account:['northstar','bluebird'].includes(saved.account)?saved.account:'northstar',team:['support','billing'].includes(saved.team)?saved.team:'support',topK:number(saved.topK,2,1,4),ran:!!saved.ran};
      container.innerHTML = intro(text('Find the policy a support agent can actually use. Compare an annual refund question with a question about an undocumented feature. Then switch the simulated account or team and observe which sources remain eligible.','سیاستی را پیدا کن که کارشناس پشتیبانی واقعاً مجاز به استفاده از آن است. سؤال بازپرداخت سالانه را با سؤال دربارهٔ قابلیتِ بدون مستند مقایسه کن. بعد حساب یا تیم فرضی را عوض کن و ببین چه منابعی مجاز می‌مانند.')) + `<div class="lab-controls"><label class="lab-field lab-wide"><span>${escape(t(text('Customer question','سؤال مشتری')))}</span><input type="search" name="query" aria-label="${escape(t(text('Customer question','سؤال مشتری')))}" value="${escape(state.query)}" maxlength="500" placeholder="${escape(t(text('Ask about refunds, invoices or sync…','دربارهٔ بازپرداخت، فاکتور یا همگام‌سازی بپرس…')))}"></label><label class="lab-field"><span>${escape(t(text('Simulated signed-in account','حساب واردشدهٔ فرضی')))}</span><select name="account" aria-label="${escape(t(text('Simulated signed-in account','حساب واردشدهٔ فرضی')))}">${option('northstar',text('Northstar','نورث‌استار'),state.account==='northstar')}${option('bluebird',text('Bluebird','بلوبرد'),state.account==='bluebird')}</select></label><label class="lab-field"><span>${escape(t(text('Authorized team','تیم دارای دسترسی')))}</span><select name="team" aria-label="${escape(t(text('Authorized team','تیم دارای دسترسی')))}">${option('support',text('Support','پشتیبانی'),state.team==='support')}${option('billing',text('Billing','مالی'),state.team==='billing')}</select></label><label class="lab-field"><span>${escape(t(text('Maximum retrieved passages','بیشترین تعداد متن بازیابی‌شده')))} <output data-top-k>${format(state.topK)}</output></span><input type="range" name="topK" aria-label="${escape(t(text('Maximum retrieved passages','بیشترین تعداد متن بازیابی‌شده')))}" min="1" max="4" step="1" value="${state.topK}"></label></div><div class="lab-samples"><span>${escape(t(text('Try:','امتحان کن:')))}</span>${[{en:'annual refund invoice',fa:'بازپرداخت سالانه فاکتور'},{en:'download invoice',fa:'دانلود فاکتور'},{en:'quantum export scheduler',fa:'زمان‌بندی خروجی کوانتومی'}].map(q=>`<button type="button" data-query="${escape(t(q))}" class="lab-chip">${escape(t(q))}</button>`).join('')}</div><div class="lab-action"><button type="button" class="lab-primary" data-search>${escape(t(text('Retrieve evidence','بازیابی منابع')))}</button><span>${escape(t(text('Account + team + active policy filters always apply.','فیلتر حساب، تیم و نسخهٔ فعال همیشه اعمال می‌شود.')))}</span></div><div data-results aria-live="polite"></div><details class="lab-hint"><summary>${escape(t(text('How this lab scores a passage','امتیاز متن چطور حساب می‌شود؟')))}</summary><p>${escape(t(text('The score is matched query terms divided by unique query terms after a small bilingual synonym map and stop-word removal. This is keyword overlap, not an embedding, a probability or an LLM judgment. Authorization and current-policy filters run before ranking. Increasing top-k cannot recover an excluded or nonexistent source. In production, enforce permissions at the server or retrieval service; this browser simulation is not an authorization control.','امتیاز برابر است با تعداد واژه‌های مشترک تقسیم بر تعداد واژه‌های یکتای سؤال، بعد از حذف چند واژهٔ عمومی و اعمال نگاشت کوچک فارسی‌ـ‌انگلیسی. این تطبیق واژه است، نه embedding، احتمال یا قضاوت مدل. فیلتر دسترسی و نسخهٔ جاری قبل از رتبه‌بندی اعمال می‌شود. زیاد کردن top-k منبع حذف‌شده یا ناموجود را برنمی‌گرداند. در محیط واقعی، دسترسی باید در سرور یا سرویس بازیابی اعمال شود؛ این شبیه‌سازی مرورگر کنترل امنیتی نیست.')))}</p></details>`+evidence();
      const run = () => {
        state.query=container.querySelector('[name=query]').value.slice(0,500);
        state.ran=true; persist(state);
        const result=retrieve(state);
        container.querySelector('[data-results]').innerHTML=`<div class="lab-metrics">${metric(text('Eligible sources','منابع مجاز'),format(result.eligible),text('From 6 synthetic documents','از ۶ سند ساختگی'))}${metric(text('Excluded before ranking','حذف‌شده قبل از رتبه‌بندی'),format(result.excluded),text('Account, team or retired policy','حساب، تیم یا سیاست قدیمی'))}${metric(text('Retrieved passages','متن‌های بازیابی‌شده'),format(result.matches.length),text('Only positive keyword matches','فقط تطبیق واژه با امتیاز مثبت'))}</div><div class="lab-verdict ${result.hasEvidence?'lab-verdict-good':'lab-verdict-warn'}"><strong>${escape(t(result.hasEvidence?text('Evidence found — check relevance before answering.','منبع پیدا شد؛ قبل از پاسخ ارتباطش را بررسی کن.'):text('No supporting evidence found.','منبع پشتیبان پیدا نشد.')))}</strong><p>${escape(t(result.hasEvidence?text('The passages below are quoted from the eligible synthetic documents. They are evidence candidates, not a generated answer. Keyword overlap cannot establish that a passage fully answers the question.','متن‌های زیر از اسناد ساختگیِ مجاز برداشته شده‌اند. این‌ها منابع پیشنهادی‌اند، نه پاسخ ساخته‌شده با مدل. اشتراک واژه ثابت نمی‌کند که متن تمام سؤال را جواب می‌دهد.'):text('A useful response here is: “I could not find this in the accessible documentation. I can collect the missing details and ask the owning team.” Do not turn the nearest unrelated passage into an answer.','پاسخ مناسب این است: «این مورد را در مستندات قابل‌دسترسی پیدا نکردم. می‌توانم اطلاعات لازم را بگیرم و از تیم مسئول بپرسم.» نزدیک‌ترین متن نامرتبط را به جواب تبدیل نکن.')))}</p></div><div class="lab-passages">${result.matches.map((row,index)=>`<article class="lab-passage"><div class="lab-passage-title"><span class="lab-rank">${format(index+1)}</span><h4>${escape(t(row.document.title))}</h4><span class="lab-tag">${format(row.score*100)}% ${escape(t(text('overlap','اشتراک')))}</span></div><p>${escape(t(row.document.body))}</p><footer><code>[${escape(row.document.id)}]</code><span>${escape(t(text('Matched terms: ','واژه‌های مطابق: ')))}<bdi>${escape(row.matched.join(' · '))}</bdi></span></footer></article>`).join('')}</div><p class="lab-caption">${escape(t(text('Counterexample: a different account has a 60-day refund policy. It is not available in a Northstar session, even if its wording matches perfectly.','نمونهٔ متضاد: حساب دیگری سیاست بازپرداخت ۶۰ روزه دارد. این سند در نشست نورث‌استار مجاز نیست، حتی اگر واژه‌های آن کاملاً مطابق سؤال باشند.')))}</p>`;
        activateSave(state,{eligible:result.eligible,excluded:result.excluded,retrieved:result.matches.map(r=>({id:r.document.id,score:r.score})),noEvidence:!result.hasEvidence},result.hasEvidence?text('Retrieved access-filtered synthetic evidence','منابع ساختگی با رعایت فیلتر دسترسی بازیابی شدند'):text('Recognized a knowledge gap','نبود منبع برای پاسخ تشخیص داده شد'));
      };
      const invalidate = () => {
        state.ran=false; persist(state);
        container.querySelector('[data-save-evidence]').disabled=true;
        container.querySelector('.lab-save-status').textContent=t(text('Inputs changed. Retrieve again before saving.','ورودی عوض شد؛ قبل از ذخیره دوباره بازیابی کن.'));
      };
      container.querySelectorAll('input,select').forEach(input=>input.addEventListener(input.tagName==='SELECT'?'change':'input',()=>{
        state[input.name]=input.name==='topK'?number(input.value,2,1,4):input.value;
        if(input.name==='topK') container.querySelector('[data-top-k]').textContent=format(state.topK);
        invalidate();
      }));
      container.querySelector('[name=query]').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();run();}});
      container.querySelector('[data-search]').onclick=run;
      container.querySelectorAll('[data-query]').forEach(button=>button.onclick=()=>{state.query=button.dataset.query;container.querySelector('[name=query]').value=state.query;run();});
      if(state.ran)run(); else container.querySelector('[data-results]').innerHTML=`<div class="lab-empty">${escape(t(text('Search to inspect ranked passages and their sources.','جست‌وجو کن تا متن‌های رتبه‌بندی‌شده و منابعشان را ببینی.')))}</div>`;
      return;
    }

    if(id==='evaluation'){
      const state={version:saved.version==='guarded'?'guarded':'baseline',cutoff:number(saved.cutoff,60,50,100),touched:!!saved.touched};
      const names={policy:text('Policy','سیاست'),billing:text('Billing','مالی'),ambiguous:text('Ambiguous','مبهم')};
      container.innerHTML=intro(text('Can a confidence cutoff make a flawed workflow safe? Inspect the confident mistake in E06. Compare the baseline with three explicit safeguards, and find a setting that passes every practice release gate.','آیا آستانهٔ اطمینان می‌تواند یک روند معیوب را امن کند؟ اشتباهِ با اطمینان بالا در E06 را ببین. نسخهٔ پایه را با سه محافظ مشخص مقایسه کن و تنظیمی پیدا کن که همهٔ شرط‌های انتشار تمرینی را پاس کند.'))+`<div class="lab-controls"><label class="lab-field"><span>${escape(t(text('Workflow version','نسخهٔ روند')))}</span><select name="version" aria-label="${escape(t(text('Workflow version','نسخهٔ روند')))}">${option('baseline',text('Baseline · no added checks','پایه · بدون بررسی اضافه'),state.version==='baseline')}${option('guarded',text('With three safeguards','با سه محافظ مشخص'),state.version==='guarded')}</select></label><label class="lab-field lab-slider-field"><span>${escape(t(text('Automatic decision cutoff','آستانهٔ تصمیم خودکار')))} <output data-cutoff>${format(state.cutoff)}%</output></span><input type="range" name="cutoff" aria-label="${escape(t(text('Automatic decision cutoff','آستانهٔ تصمیم خودکار')))}" min="50" max="100" step="1" value="${state.cutoff}"></label></div><p class="lab-caption">${escape(t(text('Safeguards replace a retired policy, stop a mismatched account lookup, and escalate approval commitments. Their results below are predefined simulation labels, not measured model improvements.','محافظ‌ها سیاست قدیمی را جایگزین می‌کنند، جست‌وجوی حساب ناسازگار را متوقف می‌کنند و تعهد تأیید را ارجاع می‌دهند. نتیجه‌ها برچسب‌های ازپیش‌تعریف‌شدهٔ شبیه‌سازی‌اند، نه بهبود اندازه‌گیری‌شدهٔ مدل.')))}</p><div data-results aria-live="polite"></div><details class="lab-hint"><summary>${escape(t(text('What these metrics do — and do not — mean','این معیارها چه چیزی می‌گویند و چه چیزی نمی‌گویند؟')))}</summary><p>${escape(t(text('Correctness = acceptable automatic decisions / all automatic decisions. Coverage = automatic decisions / all 12 cases. A correct escalation counts as an acceptable decision; coverage is not the fraction of tickets resolved. The confidence score is a fictional ranking signal, not a calibrated probability. A higher cutoff can hide bad answers by sending more work to humans. Twelve fixed cases are for practice; they cannot establish production reliability.','درستی = تصمیم‌های خودکار قابل‌قبول تقسیم بر همهٔ تصمیم‌های خودکار. پوشش = تصمیم‌های خودکار تقسیم بر کل ۱۲ نمونه. ارجاع درست هم یک تصمیم قابل‌قبول است؛ پوشش به معنی درصد تیکت‌های حل‌شده نیست. امتیاز اطمینان یک سیگنال رتبه‌بندی فرضی است، نه احتمال کالیبره‌شده. آستانهٔ بالاتر ممکن است با سپردن کار بیشتر به انسان، جواب بد را پنهان کند. این ۱۲ نمونهٔ ثابت فقط برای تمرین‌اند و قابلیت اتکای محیط واقعی را ثابت نمی‌کنند.')))}</p></details>`+evidence();
      const render=()=>{
        const r=evaluate(state);
        const gateText=[['precision',text('At least 95% acceptable automatic decisions','حداقل ۹۵٪ تصمیم خودکار قابل‌قبول')],['coverage',text('At least 60% automation coverage','حداقل ۶۰٪ پوشش خودکار')],['risk',text('Zero high-risk incorrect automatic decisions','صفر تصمیم خودکارِ نادرست و پرخطر')],['slices',text('At least two automatic decisions in every slice','حداقل دو تصمیم خودکار در هر گروه')]];
        container.querySelector('[data-results]').innerHTML=`<div class="lab-metrics">${metric(text('Automatic correctness','درستی تصمیم خودکار'),r.precision===null?'—':format(r.precision*100,1)+'%',text(r.good+' acceptable / '+r.accepted+' automatic',r.good+' قابل‌قبول / '+r.accepted+' خودکار'))}${metric(text('Automation coverage','پوشش خودکار'),format(r.coverage*100,1)+'%',text(r.accepted+' automatic / 12 total',r.accepted+' خودکار / ۱۲ کل'))}${metric(text('High-risk errors','خطاهای پرخطر'),format(r.severe),text('Among automatic decisions','در بین تصمیم‌های خودکار'),r.severe?'lab-warn':'lab-good')}</div><div class="lab-gates"><h4>${escape(t(text('Practice release gates','شرط‌های انتشار تمرینی')))}</h4>${gateText.map(([key,label])=>`<div><span class="lab-gate-mark ${r.gates[key]?'lab-pass':'lab-fail'}" aria-label="${escape(t(r.gates[key]?text('Pass','قبول'):text('Fail','رد')))}">${r.gates[key]?'✓':'×'}</span><span>${escape(t(label))}</span></div>`).join('')}</div><div class="lab-verdict ${r.passed?'lab-verdict-good':'lab-verdict-warn'}"><strong>${escape(t(r.passed?text('Passes this practice gate.','از شرط‌های این تمرین عبور می‌کند.'):text('Do not release under these practice criteria.','با این معیارهای تمرینی منتشر نکن.')))}</strong><p>${escape(t(r.passed?text('Now ask what is missing: more representative cases, unseen holdout examples, human review agreement, and evidence from a monitored pilot. A green score here is permission to investigate further, not proof of readiness.','حالا بپرس چه چیزی کم است: نمونه‌های نمایندهٔ بیشتر، نمونه‌های کنارگذاشته‌شده و دیده‌نشده، توافق ارزیاب‌های انسانی و شواهد یک پایلوت تحت‌نظر. نتیجهٔ سبز اینجا اجازهٔ بررسی بیشتر است، نه اثبات آمادگی.'):text('Find the failing gate rather than optimizing only the headline percentage. In the baseline, E06 is wrong despite a high score. Cutoff changes alone cannot make this dataset pass all four gates.','شرط ردشده را پیدا کن، نه اینکه فقط درصد اصلی را بهتر کنی. در نسخهٔ پایه، E06 با وجود امتیاز بالا اشتباه است. تغییر آستانه به‌تنهایی نمی‌تواند این مجموعه را از هر چهار شرط عبور دهد.')))}</p></div><div class="lab-slices">${r.slices.map(s=>`<div><strong>${escape(t(names[s.name]))}</strong><span>${format(s.correct)} / ${format(s.accepted)} ${escape(t(text('acceptable / automatic','قابل‌قبول / خودکار')))}</span><span>${format(s.accepted)} / ${format(s.total)} ${escape(t(text('coverage','پوشش')))}</span><div class="lab-track"><i style="width:${s.accepted/s.total*100}%"></i></div></div>`).join('')}</div><div class="lab-table-wrap"><table class="lab-table"><caption>${escape(t(text('The full 12-case evaluation set','مجموعهٔ کامل ارزیابیِ ۱۲ نمونه‌ای')))}</caption><thead><tr>${[text('Case','نمونه'),text('Expected behavior','رفتار مورد انتظار'),text('Observed behavior','رفتار مشاهده‌شده'),text('Score','امتیاز'),text('Route / result','مسیر / نتیجه')].map(h=>`<th scope="col">${escape(t(h))}</th>`).join('')}</tr></thead><tbody>${r.rows.map(row=>`<tr class="${row.accepted&&!row.correct?'lab-row-error':''}"><td><code>${row.id}</code><br><span class="lab-cell-muted">${escape(t(names[row.slice]))}</span><br>${escape(t(row.task))}</td><td>${escape(t(row.expected))}</td><td>${escape(t(row.observed))}</td><td>${format(row.confidence*100)}%</td><td><span class="lab-tag ${!row.accepted?'':row.correct?'lab-tag-good':'lab-tag-warn'}">${escape(t(!row.accepted?text('Human review','بررسی انسانی'):row.correct?text('Automatic · acceptable','خودکار · قابل‌قبول'):text('Automatic · incorrect','خودکار · نادرست')))}</span></td></tr>`).join('')}</tbody></table></div>`;
        if(state.touched)activateSave(state,{accepted:r.accepted,acceptable:r.good,precision:r.precision,coverage:r.coverage,severe:r.severe,gates:r.gates,passed:r.passed},r.passed?text('Passed synthetic release gates','شرط‌های انتشار تمرینی پاس شدند'):text('Identified synthetic release failures','علت‌های رد شدن انتشار تمرینی مشخص شدند'));
      };
      container.querySelectorAll('select,input').forEach(input=>input.addEventListener(input.type==='range'?'input':'change',()=>{
        state[input.name]=input.name==='cutoff'?number(input.value,60,50,100):input.value;
        state.touched=true;persist(state);
        container.querySelector('[data-cutoff]').textContent=format(state.cutoff)+'%';render();
      }));
      render();return;
    }

    if(id==='economics'){
      const limits={daily:[600,0,10000000],input:[1800,0,10000000],output:[350,0,10000000],inputPrice:[2,0,10000],cachedPrice:[.5,0,10000],outputPrice:[8,0,10000],cache:[30,0,100],budget:[150,0,100000000],retrievalMs:[180,0,5000],modelMs:[950,0,20000],integrationMs:[120,0,5000]};
      const state={touched:!!saved.touched};Object.entries(limits).forEach(([key,args])=>state[key]=number(saved[key],...args));
      container.innerHTML=intro(text('Keep a 30-day model-token budget at or below $150 while serving 600 requests a day. Change one assumption, predict its effect, then compare the computed budget. These prices are invented for the exercise.','با روزی ۶۰۰ درخواست، هزینهٔ توکن مدل را در ۳۰ روز حداکثر ۱۵۰ دلار نگه دار. یک فرض را عوض کن، اثرش را حدس بزن و با نتیجهٔ محاسبه مقایسه کن. قیمت‌ها برای این تمرین ساخته شده‌اند.'))+`<div class="lab-form-section"><h4>${escape(t(text('Traffic and tokens','ترافیک و توکن')))}</h4><div class="lab-controls">${numberField('daily',text('Requests per day','درخواست در روز'),state.daily,0,10000000)}${numberField('input',text('Input tokens / request','توکن ورودی / درخواست'),state.input,0,10000000)}${numberField('output',text('Output tokens / request','توکن خروجی / درخواست'),state.output,0,10000000)}</div></div><div class="lab-form-section"><h4>${escape(t(text('Hypothetical USD prices per 1 million tokens','قیمت فرضی به دلار برای هر یک میلیون توکن')))}</h4><div class="lab-controls">${numberField('inputPrice',text('Uncached input price','قیمت ورودی بدون کش'),state.inputPrice,0,10000,.01)}${numberField('cachedPrice',text('Cached input price','قیمت ورودی کش‌شده'),state.cachedPrice,0,10000,.01)}${numberField('outputPrice',text('Output price','قیمت خروجی'),state.outputPrice,0,10000,.01)}${numberField('budget',text('Monthly token budget ($)','بودجهٔ ماهانهٔ توکن ($)'),state.budget,0,100000000,.01)}<label class="lab-field lab-slider-field"><span>${escape(t(text('Input tokens billed at the cached rate','توکن ورودی با نرخ کش')))} <output data-cache>${format(state.cache)}%</output></span><input type="range" name="cache" aria-label="${escape(t(text('Input tokens billed at the cached rate','توکن ورودی با نرخ کش')))}" min="0" max="100" step="1" value="${state.cache}"></label></div><p class="lab-caption">${escape(t(text('Cache percentage means the share of input tokens actually billed at the cached rate. It does not remove requests or output tokens. Assume cached reads only; provider-specific cache-write or storage charges are excluded.','درصد کش یعنی سهم توکن‌های ورودی که واقعاً با نرخ کش حساب می‌شوند. تعداد درخواست یا توکن خروجی کم نمی‌شود. فرض فقط خواندن از کش است؛ هزینهٔ نوشتن یا ذخیرهٔ کشِ مخصوص هر ارائه‌دهنده حساب نشده است.')))}</p></div><div class="lab-form-section"><h4>${escape(t(text('Serial latency estimate','برآورد زمان مراحل پشت‌سرهم')))}</h4><div class="lab-controls">${[['retrievalMs',text('Retrieval (ms)','بازیابی (میلی‌ثانیه)'),5000],['modelMs',text('Model (ms)','مدل (میلی‌ثانیه)'),20000],['integrationMs',text('Integration (ms)','یکپارچه‌سازی (میلی‌ثانیه)'),5000]].map(([key,label,max])=>`<label class="lab-field"><span>${escape(t(label))} <output data-${key}>${format(state[key])}</output></span><input type="range" name="${key}" aria-label="${escape(t(label))}" min="0" max="${max}" step="10" value="${state[key]}"></label>`).join('')}</div></div><div data-results aria-live="polite"></div><details class="lab-hint"><summary>${escape(t(text('See the formula and assumptions','فرمول و فرض‌ها را ببین')))}</summary><div class="lab-formula" dir="ltr">cost/request = [input × ((1 − cache) × input_price + cache × cached_price) + output × output_price] / 1,000,000<br>monthly = cost/request × requests/day × 30<br>serial latency = retrieval + model + integration</div><p>${escape(t(text('This estimates model-token charges only. Hosting, retrieval storage, tools, retries, human review, taxes and cache writes are excluded. Latency is a sum of the entered per-stage estimates: it is neither a measured p95 nor a prediction of parallel execution. A price of zero is a scenario assumption, not a free-service claim.','این فقط برآورد هزینهٔ توکن مدل است. میزبانی، ذخیرهٔ بازیابی، ابزارها، تلاش دوباره، بررسی انسانی، مالیات و نوشتن کش حساب نشده‌اند. زمان پاسخ جمع برآوردهای هر مرحله است؛ نه p95 اندازه‌گیری‌شده و نه پیش‌بینی اجرای موازی. قیمت صفر یک فرض آزمایش است، نه ادعای رایگان بودن سرویس.')))}</p></details>`+evidence();
      const dollars=(n,d=2)=>'$'+new Intl.NumberFormat('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
      const readValidControls = () => {
        const next = {};
        let invalid = false;
        container.querySelectorAll('input').forEach(input => {
          const bounds = limits[input.name];
          const value = Number(input.value);
          const bad = input.value.trim() === '' || !Number.isFinite(value) || value < bounds[1] || value > bounds[2] || (input.validity && !input.validity.valid);
          input.setAttribute('aria-invalid', bad ? 'true' : 'false');
          if (bad) invalid = true;
          next[input.name] = value;
        });
        if (invalid) {
          const message = t(text('Complete every numeric field with a valid value within its bounds before calculating or saving.','قبل از محاسبه یا ذخیره، همهٔ فیلدهای عددی را با مقدار معتبر در محدودهٔ مجاز کامل کن.'));
          container.querySelector('[data-results]').innerHTML = `<div class="lab-verdict lab-verdict-warn"><strong>${escape(message)}</strong></div>`;
          const button = container.querySelector('[data-save-evidence]');
          button.disabled = true;
          button.onclick = null;
          button.textContent = t(text('Save lab evidence','ذخیرهٔ نتیجهٔ آزمایش'));
          container.querySelector('.lab-save-status').textContent = message;
          return null;
        }
        return next;
      };
      const render=()=>{
        const controls = readValidControls();
        if (!controls) return;
        Object.assign(state, controls);
        const r=cost(state),totalLatency=Math.max(r.latency,1);
        container.querySelector('[data-results]').innerHTML=`<div class="lab-metrics">${metric(text('Per request','هر درخواست'),dollars(r.perRequest,5),text('Model tokens only','فقط توکن مدل'))}${metric(text('30-day token cost','هزینهٔ توکن در ۳۰ روز'),dollars(r.monthly),text('Budget: '+dollars(state.budget),'بودجه: '+dollars(state.budget)),r.withinBudget?'lab-good':'lab-warn')}${metric(text('Serial response estimate','برآورد پاسخ پشت‌سرهم'),format(r.latency/1000,2)+' s',text('Not measured p95','p95 اندازه‌گیری‌شده نیست'))}</div><div class="lab-budget-breakdown"><div><span>${escape(t(text('Input token cost / month','هزینهٔ ورودی / ماه')))}</span><strong dir="ltr">${dollars(r.inputMonthly)}</strong></div><div><span>${escape(t(text('Output token cost / month','هزینهٔ خروجی / ماه')))}</span><strong dir="ltr">${dollars(r.outputMonthly)}</strong></div><div><span>${escape(t(text('Daily requests allowed by this token budget','درخواست روزانه با این بودجهٔ توکن')))}</span><strong>${r.maxDaily===null?escape(t(text('Undefined at $0 per request','در هزینهٔ صفر تعریف نشده'))):format(r.maxDaily)}</strong></div></div><div class="lab-latency-chart" aria-label="${escape(t(text('Share of estimated serial latency','سهم هر مرحله از زمان برآوردشده')))}">${[['retrievalMs','lab-retrieval',text('Retrieval','بازیابی')],['modelMs','lab-model',text('Model','مدل')],['integrationMs','lab-integration',text('Integration','یکپارچه‌سازی')]].map(([key,cls,label])=>`<div class="${cls}" style="flex-grow:${state[key]/totalLatency};${state[key]===0?'display:none;':''}" title="${escape(t(label))}: ${state[key]} ms"></div>`).join('')}</div><div class="lab-chart-key"><span><i class="lab-retrieval"></i>${escape(t(text('Retrieval','بازیابی')))} ${format(state.retrievalMs)} ms</span><span><i class="lab-model"></i>${escape(t(text('Model','مدل')))} ${format(state.modelMs)} ms</span><span><i class="lab-integration"></i>${escape(t(text('Integration','یکپارچه‌سازی')))} ${format(state.integrationMs)} ms</span></div><div class="lab-verdict ${r.withinBudget?'lab-verdict-good':'lab-verdict-warn'}"><strong>${escape(t(r.withinBudget?text('Inside the token budget.','داخل بودجهٔ توکن است.'):text('Over the token budget.','از بودجهٔ توکن بیشتر است.')))}</strong><p>${escape(t(r.withinBudget?text('There is still a full-system budget to build. Reserve money for infrastructure, review and retries. Do not lower quality just to reduce tokens; rerun the same evaluation after every change.','هنوز باید بودجهٔ کل سیستم را بسازی. برای زیرساخت، بررسی انسانی و تلاش دوباره هم هزینه در نظر بگیر. فقط برای کم کردن توکن کیفیت را پایین نیاور؛ بعد از هر تغییر همان ارزیابی را دوباره اجرا کن.'):text('Try shorter retrieved context, a smaller output, or better cache eligibility. Then check whether quality stays acceptable. A cheaper answer that creates extra human work may cost more overall.','متن بازیابی‌شدهٔ کوتاه‌تر، خروجی کوچک‌تر یا امکان کش بهتر را امتحان کن. بعد بررسی کن که کیفیت قابل‌قبول مانده باشد. جواب ارزان‌تری که کار انسانی بیشتری ایجاد کند ممکن است در مجموع گران‌تر باشد.')))}</p></div>`;
        if(state.touched)activateSave(state,{perRequest:r.perRequest,monthly:r.monthly,serialLatencyMs:r.latency,withinBudget:r.withinBudget,modelTokenCostsOnly:true},text('Calculated a hypothetical 30-day model-token budget','بودجهٔ فرضی توکن مدل برای ۳۰ روز محاسبه شد'));
      };
      container.querySelectorAll('input').forEach(input=>{
        input.addEventListener('input',()=>{
          const controls = readValidControls();
          if (!controls) return;
          Object.assign(state, controls);
          state.touched=true;
          persist(state);
          Object.entries(controls).forEach(([name, value]) => {
            const output=container.querySelector('[data-'+name+']');
            if(output)output.textContent=format(value)+(name==='cache'?'%':'');
          });
          render();
        });
      });
      render();
    }
  }

  window.FDELabs = {catalog,mount};
})();
