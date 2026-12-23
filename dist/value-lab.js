(function (root) {
  'use strict';

  const defaults = Object.freeze({
    volume: 600, eligiblePct: 40, adoptionPct: 60,
    baselineMeanMinutes: 18, assistedMeanMinutes: 10,
    reworkPct: 10, reworkMinutes: 6, maintenanceHours: 2,
    hourlyValue: 35, weeklyCashCost: 70, buildHours: 80,
    setupCash: 500, avoidableCashPerHour: 0
  });
  const bounds = Object.freeze({
    volume: [0, 10000000], eligiblePct: [0, 100], adoptionPct: [0, 100],
    baselineMeanMinutes: [0, 10080], assistedMeanMinutes: [0, 10080],
    reworkPct: [0, 100], reworkMinutes: [0, 10080], maintenanceHours: [0, 100000],
    hourlyValue: [0, 100000], weeklyCashCost: [0, 100000000],
    buildHours: [0, 1000000], setupCash: [0, 100000000], avoidableCashPerHour: [0, 100000]
  });

  function calculate(config) {
    for (const [key, [min, max]] of Object.entries(bounds)) {
      const value = config && config[key];
      if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) {
        throw new Error('Invalid value assumption: ' + key);
      }
    }
    const eligible = config.volume * config.eligiblePct / 100;
    const assisted = eligible * config.adoptionPct / 100;
    const netMinutesPerAssisted = config.baselineMeanMinutes - config.assistedMeanMinutes - config.reworkPct / 100 * config.reworkMinutes;
    const grossHours = assisted * netMinutesPerAssisted / 60;
    const netHours = grossHours - config.maintenanceHours;
    const capacityValue = netHours * config.hourlyValue;
    const netCapacityValue = capacityValue - config.weeklyCashCost;
    const upfrontResource = config.buildHours * config.hourlyValue + config.setupCash;
    const capacityPayback = netCapacityValue > 0 ? upfrontResource / netCapacityValue : null;
    const cashAvoided = Math.max(0, netHours) * config.avoidableCashPerHour;
    const cashNet = cashAvoided - config.weeklyCashCost;
    const cashPayback = cashNet > 0 ? config.setupCash / cashNet : null;
    const fullUseValue = eligible * netMinutesPerAssisted / 60 * config.hourlyValue;
    const fixedWeeklyResourceCost = config.maintenanceHours * config.hourlyValue + config.weeklyCashCost;
    const weeklyBalanceFlatZero = fullUseValue === 0 && fixedWeeklyResourceCost === 0;
    const breakEvenAdoptionPct = fullUseValue > 0 ? 100 * fixedWeeklyResourceCost / fullUseValue : weeklyBalanceFlatZero ? 0 : null;
    return {eligible, assisted, netMinutesPerAssisted, grossHours, netHours, capacityValue,
      netCapacityValue, upfrontResource, capacityPayback, cashAvoided, cashNet, cashPayback, breakEvenAdoptionPct, weeklyBalanceFlatZero};
  }

  const api = {defaults, bounds, calculate};
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
    return;
  }
  root.FDEValue = api;
  if (!root.FDELabs) return;
  const originalMount = root.FDELabs.mount;
  root.FDELabs.catalog.push({
    id: 'value', minutes: 20,
    title: {en: 'Is this pilot worth expanding?', fa: 'گسترش این پایلوت می‌ارزد؟'},
    summary: {en: 'Test adoption, rework and cost assumptions. Separate freed capacity from cash savings.', fa: 'فرض‌های استفاده، دوباره‌کاری و هزینه را امتحان کن. زمان آزادشده را از صرفه‌جویی نقدی جدا کن.'}
  });
  root.FDELabs.mount = function (container, id, context) {
    if (id !== 'value') return originalMount(container, id, context);
    mountValue(container, context);
  };

  function mountValue(container, context) {
    const lang = context.lang === 'fa' ? 'fa' : 'en';
    const t = (en, fa) => lang === 'fa' ? fa : en;
    const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
    const fmt = (n, digits = 2) => new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-GB', {maximumFractionDigits: digits}).format(n);
    const money = n => new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-GB', {style: 'currency', currency: 'EUR', maximumFractionDigits: 2}).format(n);
    const saved = context.values || {};
    let values = {...defaults}, calculated = null, previousEvidence = saved.evidence || null;
    for (const key of Object.keys(defaults)) if (typeof saved[key] === 'number') values[key] = saved[key];
    try { calculate(values); } catch (_) { values = {...defaults}; }
    const fields = [
      ['volume', t('Tickets per week', 'تیکت در هفته')],
      ['eligiblePct', t('Eligible tickets (%)', 'تیکت‌های داخل محدوده (%)')],
      ['adoptionPct', t('Actually assisted / eligible (%)', 'استفاده واقعی در تیکت‌های واجد شرایط (%)')],
      ['baselineMeanMinutes', t('Manual mean handling (min)', 'میانگین زمان رسیدگی دستی (دقیقه)')],
      ['assistedMeanMinutes', t('Assisted mean, including review (min)', 'میانگین با ابزار، با احتساب بازبینی (دقیقه)')],
      ['reworkPct', t('Assisted cases needing extra rework (%)', 'تیکت‌های با ابزار که دوباره‌کاری می‌خواهند (%)')],
      ['reworkMinutes', t('Extra rework per affected case (min)', 'زمان اضافه برای هر مورد دوباره‌کاری (دقیقه)')],
      ['maintenanceHours', t('Internal maintenance (hours/week)', 'نگهداری توسط تیم داخلی (ساعت در هفته)')],
      ['hourlyValue', t('Capacity valuation (EUR/hour)', 'ارزش ظرفیت تیم (یورو در ساعت)')],
      ['weeklyCashCost', t('Incremental cash cost (EUR/week)', 'هزینه نقدی اضافه (یورو در هفته)')],
      ['buildHours', t('Internal build effort (hours)', 'زمان ساخت توسط تیم داخلی (ساعت)')],
      ['setupCash', t('One-off setup cash cost (EUR)', 'هزینه نقدی یک‌باره راه‌اندازی (یورو)')],
      ['avoidableCashPerHour', t('Proven avoidable cash (EUR/net hour)', 'خرج قابل حذفِ مستند (یورو به ازای ساعت خالص)')]
    ];
    const renderField = ([key, label]) => `<label class="lab-field"><span>${esc(label)}</span><input type="number" dir="ltr" inputmode="decimal" name="${key}" aria-label="${esc(label)}" value="${values[key]}" min="${bounds[key][0]}" max="${bounds[key][1]}" step="any" required></label>`;
    container.innerHTML = `<div class="fde-lab" dir="${lang === 'fa' ? 'rtl' : 'ltr'}">
      <div class="lab-brief"><span class="lab-eyebrow">${t('FIELD EXERCISE', 'تمرین عملی')}</span>
        <p>${t('Decide what you would need to measure before funding a wider rollout.', 'قبل از پرداخت هزینه برای گسترش، مشخص کن چه چیزهایی باید اندازه‌گیری شوند.')}</p>
        <small>${t('Every starting value is an invented scenario assumption, not a measured Northstar result or a current market price. The 18-minute mean here is a separate example: Northstar’s 18-hour response median is a different metric.', 'همه عددهای اولیه فرض‌های یک سناریوی ساختگی‌اند؛ نه نتیجه اندازه‌گیری‌شده نورث‌استار و نه قیمت روز بازار. میانگین ۱۸ دقیقه‌ای اینجا مربوط به یک مثال جداست؛ میانه ۱۸ ساعته پاسخ نورث‌استار معیار دیگری است.')}</small>
      </div>
      <div class="lab-samples"><span>${t('Try:', 'امتحان کن:')}</span>
        <button type="button" class="lab-chip" data-preset="starting">${t('Starting assumptions', 'فرض‌های اولیه')}</button>
        <button type="button" class="lab-chip" data-preset="lower">${t('Lower use + more rework', 'استفاده کمتر + دوباره‌کاری بیشتر')}</button>
      </div>
      <form class="value-form">
        <section class="lab-form-section"><h3>${t('1. Volume and actual use', '۱. حجم کار و استفاده واقعی')}</h3><div class="lab-controls">${fields.slice(0, 3).map(renderField).join('')}</div></section>
        <section class="lab-form-section"><h3>${t('2. Time for the whole task', '۲. زمان کل کار')}</h3><p class="lab-caption">${t('Use arithmetic means from comparable cases, including abandoned drafts. Routine review is already inside assisted time. Extra rework is additional; do not count it twice. This model assumes one assisted attempt per case.', 'از میانگین حسابی موارد قابل مقایسه استفاده کن؛ پیش‌نویس‌های کنارگذاشته‌شده هم حساب می‌شوند. بازبینی عادی داخل زمان کار با ابزار است. دوباره‌کاری هزینه زمانی جداست؛ آن را دو بار حساب نکن. مدل برای هر مورد، یک بار استفاده از ابزار فرض می‌کند.')}</p><div class="lab-controls">${fields.slice(3, 8).map(renderField).join('')}</div></section>
        <section class="lab-form-section"><h3>${t('3. Resource value and cash', '۳. ارزش منابع و پول نقد')}</h3><p class="lab-caption">${t('Internal build and maintenance time are valued as capacity. Put extra invoices, hosting, model usage and paid support in cash costs. If payroll or paid overtime will not actually fall, leave avoidable cash at zero. This last field needs evidence and a realistic weekly ceiling outside this simplified model.', 'زمان ساخت و نگهداری داخلی به‌عنوان ظرفیت تیم ارزش‌گذاری می‌شود. فاکتورهای اضافه، میزبانی، استفاده از مدل و پشتیبانی پولی را در هزینه نقدی وارد کن. اگر حقوق یا اضافه‌کاری پرداختی واقعاً کم نمی‌شود، خرج قابل حذف را صفر بگذار. این فیلد آخر به مدرک و سقف هفتگی واقع‌بینانه‌ای نیاز دارد که این مدل ساده اعمال نمی‌کند.')}</p><div class="lab-controls">${fields.slice(8).map(renderField).join('')}</div></section>
        <div class="lab-action"><button type="submit" class="lab-primary">${t('Calculate scenario', 'محاسبه سناریو')}</button><span data-validation role="status">${t('Change at least one assumption and compare the result.', 'حداقل یک فرض را عوض کن و نتیجه را مقایسه کن.')}</span></div>
      </form>
      <div data-value-results aria-live="polite"></div>
      <div class="lab-evidence"><button type="button" class="lab-primary" data-save-evidence disabled>${t('Save lab evidence', 'ذخیرهٔ نتیجهٔ آزمایش')}</button><span class="lab-save-status" role="status">${t('Calculate a scenario to save its assumptions and result.', 'سناریو را محاسبه کن تا فرض‌ها و نتیجه‌اش را ذخیره کنی.')}</span></div>
    </div>`;

    const form = container.querySelector('form');
    const saveButton = container.querySelector('[data-save-evidence]');
    const status = container.querySelector('.lab-save-status');
    const persist = () => {
      const next = {...values, ran: !!calculated};
      if (previousEvidence) next.evidence = previousEvidence;
      if (typeof context.save === 'function') context.save(next);
    };
    const readInputs = () => {
      const next = {};
      for (const [key] of fields) {
        const input = form.elements.namedItem(key);
        const invalid = input.value.trim() === '' || !input.validity.valid;
        input.setAttribute('aria-invalid', String(invalid));
        if (invalid) return null;
        next[key] = Number(input.value);
      }
      try { calculate(next); } catch (_) { return null; }
      return next;
    };
    const metric = (label, value, detail, warn = false) => `<div class="lab-metric${warn ? ' lab-warn' : ''}"><span>${esc(label)}</span><strong dir="auto">${esc(value)}</strong><small>${esc(detail)}</small></div>`;
    function renderResult(c, r) {
      const weeks = n => n === null ? t('No payback', 'بدون بازگشت هزینه') : fmt(n) + t(' weeks', ' هفته');
      const breakEven = r.weeklyBalanceFlatZero
        ? t('The weekly resource balance is exactly zero at every use rate. There is no positive weekly benefit to recover any setup cost.', 'تراز هفتگی منابع در هر نرخ استفاده دقیقاً صفر است. منفعت هفتگی مثبتی برای جبران هزینه راه‌اندازی وجود ندارد.')
        : r.breakEvenAdoptionPct === null || r.breakEvenAdoptionPct > 100
          ? t('There is no feasible minimum-use threshold that covers weekly resource cost. Increasing use alone cannot fix these assumptions.', 'حداقل نرخ استفاده عملی‌ای برای پوشش هزینه هفتگی منابع وجود ندارد. افزایش استفاده به‌تنهایی این فرض‌ها را جبران نمی‌کند.')
          : fmt(r.breakEvenAdoptionPct) + t('% of eligible tickets must use the tool to cover weekly resource cost.', '٪ تیکت‌های واجد شرایط باید از ابزار استفاده کنند تا هزینه هفتگی منابع پوشش داده شود.');
      container.querySelector('[data-value-results]').innerHTML = `
        <h3>${t('Your scenario result', 'نتیجه سناریوی تو')}</h3>
        <div class="lab-metrics">
          ${metric(t('Assisted cases / week', 'مورد با کمک ابزار در هفته'), fmt(r.assisted), fmt(r.eligible) + t(' eligible, not total traffic', ' واجد شرایط، نه همه ترافیک'))}
          ${metric(t('Net capacity / week', 'ظرفیت خالص در هفته'), fmt(r.netHours) + t(' h', ' ساعت'), t('After extra rework and internal maintenance', 'بعد از دوباره‌کاری اضافه و نگهداری داخلی'), r.netHours < 0)}
          ${metric(t('Net resource value / week', 'ارزش خالص منابع در هفته'), money(r.netCapacityValue), t('Capacity valuation minus incremental cash cost', 'ارزش ظرفیت منهای هزینه نقدی اضافه'), r.netCapacityValue <= 0)}
          ${metric(t('Capacity-based payback', 'بازگشت بر مبنای ارزش ظرفیت'), weeks(r.capacityPayback), t('Build time + setup cash; not a cash return', 'زمان ساخت + هزینه راه‌اندازی؛ نه بازگشت نقدی'))}
          ${metric(t('Net cash change / week', 'تغییر خالص نقدی در هفته'), money(r.cashNet), t('Only documented avoided spend minus new bills', 'فقط خرج واقعاً حذف‌شده منهای پرداخت‌های جدید'), r.cashNet <= 0)}
          ${metric(t('Cash payback', 'بازگشت هزینه نقدی'), weeks(r.cashPayback), t('Setup cash only; internal build effort is separate', 'فقط هزینه نقدی راه‌اندازی؛ زمان ساخت جداست'))}
        </div>
        <div class="lab-verdict"><strong>${t('Freed time is not automatically money saved.', 'زمان آزادشده خودبه‌خود صرفه‌جویی نقدی نیست.')}</strong><p>${t('If the same team stays on the same payroll, report capacity released and what work it will absorb. Do not promise this amount as a budget reduction. A positive estimate also says nothing about answer quality, user trust, or access safety.', 'اگر همان تیم با همان حقوق ادامه می‌دهد، ظرفیت آزادشده و کاری را که با آن انجام می‌شود گزارش کن. این مبلغ را به‌عنوان کاهش بودجه قول نده. برآورد مثبت هم چیزی درباره کیفیت پاسخ، اعتماد کاربر یا ایمنی دسترسی ثابت نمی‌کند.')}</p><p>${esc(breakEven)}</p></div>
        <details class="lab-hint"><summary>${t('Show the arithmetic and its limits', 'محاسبات و محدودیت‌ها را ببین')}</summary>
          <div class="lab-formula" dir="ltr">assisted = ${c.volume} × ${c.eligiblePct / 100} × ${c.adoptionPct / 100} = ${fmt(r.assisted)} cases/week<br>
          net minutes/case = ${c.baselineMeanMinutes} − ${c.assistedMeanMinutes} − (${c.reworkPct / 100} × ${c.reworkMinutes}) = ${fmt(r.netMinutesPerAssisted)}<br>
          net hours/week = (${fmt(r.assisted)} × ${fmt(r.netMinutesPerAssisted)} / 60) − ${c.maintenanceHours} = ${fmt(r.netHours)}<br>
          resource value/week = (${fmt(r.netHours)} × ${c.hourlyValue}) − ${c.weeklyCashCost} = ${money(r.netCapacityValue)}<br>
          upfront resource value = (${c.buildHours} × ${c.hourlyValue}) + ${c.setupCash} = ${money(r.upfrontResource)}<br>
          net cash/week = max(0, ${fmt(r.netHours)}) × ${c.avoidableCashPerHour} − ${c.weeklyCashCost} = ${money(r.cashNet)}</div>
          <p>${t('Simple payback assumes these weekly values persist immediately. It omits ramp-up, discounting, tax, changing ticket mix, correlated cases, and any unentered costs. Negative net hours mean extra work. Negative weekly benefit has no finite payback. Cash payback covers setup cash only; positive cash flow does not erase the team’s build effort.', 'بازگشت ساده فرض می‌کند این وضعیت هفتگی از همان ابتدا ادامه دارد. افزایش تدریجی استفاده، تنزیل، مالیات، تغییر ترکیب تیکت‌ها، وابستگی نمونه‌ها و هزینه‌های واردنشده حساب نشده‌اند. ساعت خالص منفی یعنی کار اضافه. منفعت هفتگی منفی بازگشت محدود ندارد. بازگشت نقدی فقط هزینه نقدی راه‌اندازی را پوشش می‌دهد؛ جریان نقدی مثبت زمان ساخت تیم را حذف نمی‌کند.')}</p>
        </details>
        <div class="lab-verdict lab-verdict-warn"><strong>${t('Your next decision', 'تصمیم بعدی تو')}</strong><p>${t('Try the lower-use preset, then explain which assumption changes the decision most. Before expansion, name an owner, an observation window, matched baseline cases, a quality guardrail and a stop condition. Save your rationale in the business-case notebook.', 'فرض استفاده کمتر را امتحان کن؛ بعد توضیح بده کدام فرض بیشترین اثر را بر تصمیم دارد. قبل از گسترش، مسئول، بازه مشاهده، موارد پایه قابل مقایسه، شرط کیفیت و شرط توقف را تعیین کن. استدلالت را در دفتر توجیه پروژه بنویس.')}</p><p><a href="#/notebook/value">${t('Open business-case notebook', 'باز کردن دفتر توجیه پروژه')}</a></p></div>`;
    }
    function run() {
      const next = readInputs();
      if (!next) {
        calculated = null;
        saveButton.disabled = true;
        container.querySelector('[data-validation]').textContent = t('Complete every field with a number inside its allowed range.', 'همه فیلدها را با عددی در محدوده مجاز پر کن.');
        return;
      }
      values = next;
      calculated = calculate(values);
      renderResult(values, calculated);
      saveButton.disabled = false;
      saveButton.textContent = t('Save lab evidence', 'ذخیرهٔ نتیجهٔ آزمایش');
      status.textContent = t('Ready to save these assumptions and this result as a simulation.', 'این فرض‌ها و نتیجه آماده ذخیره به‌عنوان شبیه‌سازی‌اند.');
      container.querySelector('[data-validation]').textContent = t('Calculated. Try a different adoption or rework rate next.', 'محاسبه شد. حالا نرخ استفاده یا دوباره‌کاری دیگری را امتحان کن.');
      persist();
    }
    form.addEventListener('submit', event => { event.preventDefault(); run(); });
    form.addEventListener('input', () => {
      calculated = null;
      saveButton.disabled = true;
      status.textContent = t('Inputs changed. Calculate again before saving.', 'ورودی‌ها عوض شدند. قبل از ذخیره دوباره محاسبه کن.');
      container.querySelector('[data-value-results]').innerHTML = `<p class="lab-empty">${t('Calculate again to see a result for the new inputs.', 'دوباره محاسبه کن تا نتیجه ورودی‌های جدید را ببینی.')}</p>`;
      const next = readInputs();
      if (next) { values = next; persist(); }
    });
    container.querySelectorAll('[data-preset]').forEach(button => button.addEventListener('click', () => {
      const preset = button.dataset.preset === 'lower' ? {...defaults, adoptionPct: 30, reworkPct: 20} : {...defaults};
      for (const [key, value] of Object.entries(preset)) form.elements.namedItem(key).value = value;
      run();
    }));
    saveButton.addEventListener('click', () => {
      if (!calculated) return;
      previousEvidence = {
        kind: 'simulation', lab: 'value', recordedAt: new Date().toISOString(),
        configuration: {...values}, result: {...calculated},
        summary: {
          en: 'Synthetic business case. Capacity valuation and cash impact are reported separately; these are estimates, not measured customer outcomes.',
          fa: 'توجیه پروژه ساختگی. ارزش ظرفیت و اثر نقدی جدا گزارش می‌شوند؛ این‌ها برآوردند، نه نتایج اندازه‌گیری‌شده مشتری.'
        }
      };
      persist();
      if (typeof context.complete === 'function') context.complete();
      status.textContent = t('Saved in your notebook as simulation evidence.', 'به‌عنوان نتیجه شبیه‌سازی در دفترت ذخیره شد.');
      saveButton.textContent = t('Evidence saved', 'نتیجه ذخیره شد');
    });
    if (saved.ran) run();
    else container.querySelector('[data-value-results]').innerHTML = `<p class="lab-empty">${t('Calculate the starting scenario, then challenge its assumptions.', 'اول سناریوی اولیه را حساب کن؛ بعد فرض‌هایش را زیر سؤال ببر.')}</p>`;
  }
})(typeof window === 'undefined' ? {} : window);
