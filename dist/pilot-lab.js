(function (root) {
  'use strict';
  const strataKeys = ['category', 'channel', 'shift', 'staffing_cohort'];
  const components = ['manual_minutes', 'draft_minutes', 'review_minutes', 'rework_minutes'];
  const defaults = Object.freeze({comparison: 'headline', category: 'all', includeReview: true, includeRework: true, clock: 'business'});
  const mean = values => values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
  const median = values => {if (!values.length) return null;const v = [...values].sort((a,b) => a-b), n = Math.floor(v.length/2);return v.length%2 ? v[n] : (v[n-1]+v[n])/2;};

  function businessHours(start, end) {
    const first = new Date(start), last = new Date(end);
    if (!Number.isFinite(+first) || !Number.isFinite(+last) || last < first || last - first > 366*86400000) throw new Error('Invalid timestamps');
    let hours = 0;
    for (let day = Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), first.getUTCDate()); day <= +last; day += 86400000) {
      const weekday = new Date(day).getUTCDay();
      if (weekday !== 0 && weekday !== 6) hours += Math.max(0, Math.min(+last, day+17*3600000)-Math.max(+first, day+9*3600000))/3600000;
    }
    return hours;
  }

  function clean(rows) {
    const valid = [], excluded = [], seen = new Set();
    rows.forEach((row, i) => {
      let reason = null;
      const id = String(row.ticket_id || '').trim();
      if (!id) reason = 'missing_ticket_id';
      else if (seen.has(id)) reason = 'duplicate_ticket_id';
      else {
        seen.add(id);
        if (!['before','after'].includes(row.period)) reason = 'invalid_period';
        else if (row.eligible === '0') reason = 'outside_eligible_faq_pilot';
        else if (row.eligible !== '1') reason = 'unknown_eligibility';
        else if (strataKeys.some(k => !String(row[k] || '').trim())) reason = 'missing_stratum';
        else if (components.some(k => String(row[k] ?? '').trim() === '')) reason = 'missing_effort_component';
        else {
          const numeric = {};
          for (const key of [...components,'active_minutes','response_business_hours','response_wall_hours']) {
            if (String(row[key] ?? '').trim() === '') { reason = 'invalid_numeric_or_timestamp';break; }
            numeric[key] = Number(row[key]);
            if (!Number.isFinite(numeric[key]) || numeric[key] < 0) {reason = 'invalid_numeric_or_timestamp';break;}
          }
          if (!reason && Math.abs(components.reduce((sum,k) => sum+numeric[k],0)-numeric.active_minutes) > 1e-6) reason = 'effort_components_do_not_sum';
          if (!reason && !['0','1'].includes(row.correct)) reason = 'missing_or_invalid_outcome';
          if (!reason) {
            try {
              if (!/(Z|[+-]\d\d:\d\d)$/.test(row.created_at || '') || !/(Z|[+-]\d\d:\d\d)$/.test(row.first_useful_response_at || '')) throw new Error('Timezone required');
              const wall = (new Date(row.first_useful_response_at)-new Date(row.created_at))/3600000;
              const business = businessHours(row.created_at,row.first_useful_response_at);
              if (Math.abs(wall-numeric.response_wall_hours)>1e-6 || Math.abs(business-numeric.response_business_hours)>1e-6) reason='response_clock_mismatch';
              else valid.push({...row,...numeric,correct:Number(row.correct),csv_row:i+2});
            } catch (_) {reason='invalid_numeric_or_timestamp';}
          }
        }
      }
      if (reason) excluded.push({ticket_id:id,csv_row:i+2,reason});
    });
    return {valid,excluded};
  }

  function summary(rows, config) {
    const effort = row => row.manual_minutes+row.draft_minutes+(config.includeReview?row.review_minutes:0)+(config.includeRework?row.rework_minutes:0);
    return {n:rows.length,mean:mean(rows.map(effort)),median:median(rows.map(effort)),response:mean(rows.map(r => r[config.clock==='business'?'response_business_hours':'response_wall_hours'])),accuracy:mean(rows.map(r=>r.correct)),components:Object.fromEntries(components.map(k=>[k,mean(rows.map(r=>r[k]))]))};
  }

  function analyze(rows, input = defaults) {
    const config = {...defaults,...input};
    if (!['headline','matched','standardized'].includes(config.comparison) || !['all','simple_faq','complex_faq'].includes(config.category) || !['business','wall'].includes(config.clock) || typeof config.includeReview !== 'boolean' || typeof config.includeRework !== 'boolean') throw new Error('Invalid comparison');
    const {valid,excluded} = clean(rows);
    const eligible = valid.filter(r=>config.category==='all'||r.category===config.category);
    const keyOf = row => strataKeys.map(k=>row[k]).join('|');
    const groups = {before:new Map(),after:new Map()};
    for (const row of eligible) {const g=groups[row.period],key=keyOf(row);g.set(key,[...(g.get(key)||[]),row]);}
    const common = [...groups.before.keys()].filter(k=>groups.after.has(k)).sort();
    const matched = Object.fromEntries(['before','after'].map(p=>[p,common.flatMap(k=>groups[p].get(k))]));
    const unmatched = eligible.filter(r=>!common.includes(keyOf(r)));
    const raw = Object.fromEntries(['before','after'].map(p=>[p,summary(eligible.filter(r=>r.period===p),config)]));
    const commonObserved = {before:summary(matched.before,config),after:summary(matched.after,config)};
    const strata = common.map(key=>({key,fields:Object.fromEntries(strataKeys.map(k=>[k,groups.before.get(key)[0][k]])),before:summary(groups.before.get(key),config),after:summary(groups.after.get(key),config),weight:groups.before.get(key).length/matched.before.length}));
    const standardized = {};
    for (const period of ['before','after']) {
      const weighted = field => strata.length ? strata.reduce((sum,s)=>sum+s.weight*s[period][field],0) : null;
      standardized[period] = {n:matched[period].length,mean:weighted('mean'),median:null,response:weighted('response'),accuracy:weighted('accuracy'),components:Object.fromEntries(components.map(k=>[k,strata.length?strata.reduce((sum,s)=>sum+s.weight*s[period].components[k],0):null]))};
    }
    const selected = config.comparison==='headline'?raw:config.comparison==='matched'?commonObserved:standardized;
    const before=selected.before,after=selected.after;
    const change = before.mean===null||after.mean===null?null:after.mean-before.mean;
    const reductionPct = before.mean===null||before.mean===0||after.mean===null?null:(before.mean-after.mean)/before.mean*100;
    return {config,raw,commonObserved,standardized,before,after,change,reductionPct,strata,unmatched,excluded,counts:{raw:rows.length,valid:valid.length,selectedEligible:eligible.length,excluded:excluded.length,unmatched:unmatched.length,common:matched.before.length+matched.after.length},canClaimFullEffort:config.includeReview&&config.includeRework,claimsCausal:false};
  }

  const api = {defaults,businessHours,clean,analyze};
  if (typeof module !== 'undefined' && module.exports) {module.exports=api;return;}
  root.FDEPilot=api;
  if (!root.FDELabs) return;
  const original=root.FDELabs.mount;
  const entry=root.FDELabs.catalog.find(l=>l.id==='value');
  if(entry){entry.minutes=30;entry.summary={en:'Test a value estimate, then investigate pilot data whose headline improvement disappears after matching the work.',fa:'اول توجیه اقتصادی رو امتحان کن، بعد داده پایلوتی رو بررسی کن که بهبود ظاهریش با همسان‌کردن کار از بین می‌ره.'};}
  root.FDELabs.mount=function(container,id,context){
    if(id!=='value')return original(container,id,context);
    let saved={...(context.values||{})},view=saved.valueView==='assumptions'?'assumptions':'observed';
    const t=(en,fa)=>context.lang==='fa'?fa:en;
    container.innerHTML='<div class="tab-row" role="group" aria-label="'+t('Value lab views','بخش‌های آزمایش ارزش')+'"><button type="button" data-value-view="observed">'+t('Investigate pilot results','بررسی نتایج پایلوت')+'</button><button type="button" data-value-view="assumptions">'+t('Model assumptions','مدل‌سازی فرض‌ها')+'</button></div><div data-value-stage></div>';
    const stage=container.querySelector('[data-value-stage]');
    function show(){
      container.querySelectorAll('[data-value-view]').forEach(b=>{b.classList.toggle('active',b.dataset.valueView===view);b.setAttribute('aria-pressed',String(b.dataset.valueView===view));});
      const ctx={...context,values:saved,save:next=>{saved={...saved,...next,valueView:view};context.save(saved);}};
      if(view==='assumptions') original(stage,id,ctx); else mountObserved(stage,ctx);
    }
    container.addEventListener('click',e=>{const b=e.target.closest('[data-value-view]');if(!b)return;view=b.dataset.valueView;saved.valueView=view;context.save(saved);show();});
    show();
  };

  function mountObserved(container,context){
    const t=(en,fa)=>context.lang==='fa'?fa:en,esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const fmt=(n,d=2)=>n===null?t('Not defined','تعریف نشده'):new Intl.NumberFormat(context.lang==='fa'?'fa-IR':'en-US',{maximumFractionDigits:d}).format(n);
    const data=root.FDE_LAB_DATA.pilot;
    let values={...(context.values||{})},config={...defaults,...values.pilot},result;
    try {result=analyze(data.rows,config);}catch(_){config={...defaults};result=analyze(data.rows,config);}
    const reasonLabels={missing_ticket_id:t('Missing ID','شناسه ناموجود'),duplicate_ticket_id:t('Duplicate ID','شناسه تکراری'),outside_eligible_faq_pilot:t('Outside FAQ scope','بیرون محدوده FAQ'),unknown_eligibility:t('Unknown eligibility','وضعیت نامشخص'),missing_effort_component:t('Missing effort component','بخشی از زمان کار ناموجود'),missing_stratum:t('Missing matching group','گروه تطبیق ناموجود'),invalid_numeric_or_timestamp:t('Invalid duration or time','مدت یا زمان نامعتبر'),effort_components_do_not_sum:t('Effort totals disagree','جمع زمان‌ها ناسازگار'),missing_or_invalid_outcome:t('Missing outcome','نتیجه ناموجود'),response_clock_mismatch:t('Response clock disagrees','ساعت پاسخ ناسازگار')};
    const category=x=>x==='simple_faq'?t('Simple FAQ','پرسش ساده'):t('Complex FAQ','پرسش پیچیده');
    const options=(selected,entries)=>entries.map(([value,label])=>'<option value="'+value+'" '+(value===selected?'selected':'')+'>'+label+'</option>').join('');
    container.innerHTML='<div class="fde-lab"><div class="lab-brief"><span class="lab-eyebrow">'+t('OBSERVED PILOT · SYNTHETIC RECORDS','پایلوت مشاهده‌شده · داده ساختگی')+'</span><h2>'+t('Did the workflow actually save work?','آیا روند جدید واقعاً کار رو کم کرد؟')+'</h2><p>'+t('The headline looks promising. Change the comparison, inspect exclusions, and decide what the data supports. All calculations run on 219 supplied ticket records; these are a separate teaching sample, not Northstar’s real results or its 600-ticket weekly queue.','عدد کلی امیدوارکننده است. روش مقایسه رو عوض کن، موارد حذف‌شده رو ببین و تصمیم بگیر داده چه ادعایی رو پشتیبانی می‌کنه. محاسبات روی ۲۱۹ رکورد ساختگی انجام می‌شه؛ این نمونه آموزشی جداست، نه نتیجه واقعی نورث‌استار یا صف هفتگی ۶۰۰ تیکتی آن.')+'</p><small>'+t('Before: 2–6 November 2026. After: 16–20 November 2026. Business clock: Monday–Friday, 09:00–17:00 UTC, no holidays in this sample.','قبل: ۲ تا ۶ نوامبر ۲۰۲۶. بعد: ۱۶ تا ۲۰ نوامبر ۲۰۲۶. ساعت کاری این نمونه: دوشنبه تا جمعه، ۹ تا ۱۷ UTC، بدون تعطیلی.')+'</small></div><div class="lab-controls"><label class="lab-field"><span>'+t('Comparison','روش مقایسه')+'</span><select data-pilot-control="comparison">'+options(config.comparison,[['headline',t('All eligible tickets — changing mix','همه تیکت‌های واجد شرایط — ترکیب متغیر')],['matched',t('Only groups present before and after','فقط گروه‌های موجود در هر دو دوره')],['standardized',t('Same groups + fixed before-period mix','گروه‌های مشترک + وزن ثابت دوره قبل')]])+'</select></label><label class="lab-field"><span>'+t('Ticket category','نوع تیکت')+'</span><select data-pilot-control="category">'+options(config.category,[['all',t('All FAQ categories','همه انواع FAQ')],['simple_faq',category('simple_faq')],['complex_faq',category('complex_faq')]])+'</select></label><label class="lab-field"><span>'+t('Response clock','ساعت اندازه‌گیری پاسخ')+'</span><select data-pilot-control="clock">'+options(config.clock,[['business',t('Business hours','ساعت کاری')],['wall',t('Elapsed wall-clock hours','ساعت سپری‌شده تقویمی')]])+'</select></label></div><div class="lab-checks"><label><input type="checkbox" data-pilot-control="includeReview" '+(config.includeReview?'checked':'')+'> '+t('Count human review time','احتساب زمان بازبینی انسانی')+'</label><label><input type="checkbox" data-pilot-control="includeRework" '+(config.includeRework?'checked':'')+'> '+t('Count additional rework','احتساب دوباره‌کاری اضافه')+'</label></div><p class="lab-caption">'+t('Uncheck a cost to see how an incomplete measurement changes the story. Excluded effort is not a valid whole-task savings claim.','یک هزینه زمانی رو حذف کن تا ببینی اندازه‌گیری ناقص چطور برداشت رو عوض می‌کنه. حذف زمان کار، ادعای صرفه‌جویی کل کار رو معتبر نمی‌کنه.')+'</p><div data-pilot-results aria-live="polite"></div><div class="lab-evidence"><button type="button" class="lab-primary" data-save-pilot>'+t('Save this comparison','ذخیره این مقایسه')+'</button><span data-pilot-status role="status">'+t('Save the configuration and computed results as simulation evidence.','تنظیمات و نتایج محاسبه‌شده رو به‌عنوان شواهد شبیه‌سازی ذخیره کن.')+'</span></div></div>';

    function show(){
      result=analyze(data.rows,config);
      const r=result,b=r.before,a=r.after,max=Math.max(b.mean||0,a.mean||0,1);
      const metric=(label,value,detail)=>'<div class="lab-metric"><span>'+label+'</span><strong>'+value+'</strong><small>'+detail+'</small></div>';
      const extra=(p)=>p.components.review_minutes===null||p.components.rework_minutes===null?null:p.components.review_minutes+p.components.rework_minutes;
      const differentMix=r.strata.some(s=>Math.abs(s.weight-s.after.n/(r.commonObserved.after.n||1))>1e-8);
      let verdict=config.comparison==='headline'&&r.unmatched.length?t('This headline includes staffing or shift groups without a before/after counterpart. Match those groups before interpreting the change.','این عدد کلی شامل گروه کارکنان یا شیفت بدون همتا در دوره قبل و بعد است. قبل از تفسیر تغییر، گروه‌ها رو تطبیق بده.'):config.comparison!=='standardized'&&differentMix?t('The common groups still have different workload proportions. Freeze the before-period mix next.','نسبت کار در گروه‌های مشترک هنوز فرق داره. حالا وزن دوره قبل رو ثابت نگه دار.'):config.comparison==='standardized'?t('The same workload weights make the comparison clearer. A descriptive difference still does not establish cause or cash savings.','وزن یکسان کار، مقایسه رو روشن‌تر می‌کنه. تفاوت توصیفی هنوز علت یا صرفه‌جویی نقدی رو ثابت نمی‌کنه.'):t('The selected common groups already have the same proportions. This descriptive comparison still cannot establish cause or a cash saving.','نسبت گروه‌های مشترک انتخاب‌شده از قبل یکسان است. این مقایسه توصیفی هنوز علت یا صرفه‌جویی نقدی رو ثابت نمی‌کنه.');
      if(!r.canClaimFullEffort)verdict=t('Your chart omits review or rework. Restore both before claiming whole-task time savings.','نمودار تو بازبینی یا دوباره‌کاری رو حذف کرده. قبل از ادعای کاهش زمان کل کار، هر دو رو برگردان.');
      const exclusionCounts={};r.excluded.forEach(e=>exclusionCounts[e.reason]=(exclusionCounts[e.reason]||0)+1);
      const tableRows=r.strata.map(s=>'<tr><td>'+category(s.fields.category)+'<small class="lab-caption">'+esc([s.fields.channel,s.fields.shift,s.fields.staffing_cohort].join(' · '))+'</small></td><td>'+fmt(s.before.n,0)+' / '+fmt(s.after.n,0)+'</td><td>'+fmt(s.weight*100)+'%</td><td>'+fmt(s.before.mean)+' → '+fmt(s.after.mean)+'</td><td>'+fmt(s.before.components.review_minutes+s.before.components.rework_minutes)+' → '+fmt(s.after.components.review_minutes+s.after.components.rework_minutes)+'</td></tr>').join('');
      container.querySelector('[data-pilot-results]').innerHTML='<div class="lab-metrics">'+metric(t('Mean active work, before → after','میانگین زمان کار، قبل ← بعد'),fmt(b.mean)+' → '+fmt(a.mean),t('minutes per ticket, selected comparison','دقیقه در هر تیکت، مقایسه انتخاب‌شده'))+metric(t('Apparent reduction','کاهش ظاهری'),fmt(r.reductionPct)+'%',r.change===null?'':r.change>0?t('Negative reduction means more work','کاهش منفی یعنی کار بیشتر'):t('Positive does not establish causation','عدد مثبت، علت رو ثابت نمی‌کنه'))+metric(t('Compared observations','مشاهدات مقایسه‌شده'),fmt(b.n,0)+' / '+fmt(a.n,0),t('before / after; weights may differ from counts','قبل / بعد؛ وزن‌ها ممکنه با شمارش فرق داشته باشند'))+metric(t('Mean first useful response','میانگین اولین پاسخ مفید'),fmt(b.response)+' → '+fmt(a.response),config.clock==='business'?t('business hours; not the canonical median','ساعت کاری؛ با میانه اصلی دوره فرق داره'):t('elapsed hours; not interchangeable with business hours','ساعت تقویمی؛ قابل جایگزینی با ساعت کاری نیست'))+'</div><div class="pilot-bars" role="img" aria-label="'+esc(t('Mean active minutes before '+fmt(b.mean)+' and after '+fmt(a.mean),'میانگین دقیقه کار قبل '+fmt(b.mean)+' و بعد '+fmt(a.mean)))+'"><div><span>'+t('Before','قبل')+'</span><i style="width:'+((b.mean||0)/max*100)+'%"></i><b>'+fmt(b.mean)+'</b></div><div><span>'+t('After','بعد')+'</span><i style="width:'+((a.mean||0)/max*100)+'%"></i><b>'+fmt(a.mean)+'</b></div></div><div class="lab-verdict"><strong>'+verdict+'</strong><p>'+t('Capacity released, a cash saving, and a causal effect are different claims. This observational sample proves none of the last two. No confidence interval or weekly projection is invented.','آزاد شدن ظرفیت، صرفه‌جویی نقدی و اثر علّی سه ادعای متفاوت‌اند. این نمونه مشاهده‌ای دو مورد آخر رو اثبات نمی‌کنه. فاصله اطمینان یا برآورد هفتگی ساختگی ارائه نشده.')+'</p></div><h3>'+t('Inspect the matching groups','بررسی گروه‌های تطبیق')+'</h3><div class="lab-table-wrap"><table class="lab-table"><thead><tr><th>'+t('Category / channel / shift / staffing','نوع / کانال / شیفت / کارکنان')+'</th><th>'+t('Count before / after','تعداد قبل / بعد')+'</th><th>'+t('Before weight','وزن دوره قبل')+'</th><th>'+t('Mean work (min)','میانگین کار (دقیقه)')+'</th><th>'+t('Review + rework (min)','بازبینی + دوباره‌کاری (دقیقه)')+'</th></tr></thead><tbody>'+tableRows+'</tbody></table></div><p class="lab-caption">'+t('Match on all four fields. Fixed weights use the before-period distribution of common groups. Weighted means are shown; a weighted average of group medians is not a population median.','تطبیق بر اساس هر چهار ستون است. وزن ثابت از توزیع گروه‌های مشترک در دوره قبل می‌آید. میانگین وزنی نمایش داده می‌شه؛ میانگین وزنی میانه گروه‌ها، میانه کل جمعیت نیست.')+'</p><details class="lab-hint"><summary>'+t('Audit exclusions and raw rows','بررسی حذف‌ها و رکوردهای خام')+'</summary><p>'+fmt(r.counts.raw,0)+t(' raw records; ',' رکورد خام؛ ')+fmt(r.counts.valid,0)+t(' valid eligible; ',' واجد شرایط معتبر؛ ')+fmt(r.counts.excluded,0)+t(' excluded; ',' حذف‌شده؛ ')+fmt(r.counts.unmatched,0)+t(' selected records lack a matching stratum.',' رکورد انتخاب‌شده بدون گروه همتا.')+'</p><ul>'+Object.entries(exclusionCounts).map(([reason,n])=>'<li>'+esc(reasonLabels[reason]||reason)+': '+fmt(n,0)+'</li>').join('')+'</ul><div class="lab-table-wrap"><table class="lab-table"><thead><tr><th>'+t('CSV row','ردیف CSV')+'</th><th>'+t('Ticket','تیکت')+'</th><th>'+t('Exclusion reason','علت حذف')+'</th></tr></thead><tbody>'+r.excluded.map(e=>'<tr><td>'+e.csv_row+'</td><td>'+esc(e.ticket_id)+'</td><td>'+esc(reasonLabels[e.reason]||e.reason)+'</td></tr>').join('')+'</tbody></table></div><p>'+t('A duplicate is counted once. Missing time components are excluded and disclosed; they are not treated as zero.','رکورد تکراری یک بار حساب می‌شه. مؤلفه زمانی ناموجود حذف و گزارش می‌شه؛ صفر فرض نمی‌شه.')+'</p><label class="lab-field"><span>'+t('Inspect a raw ticket','دیدن یک تیکت خام')+'</span><select data-pilot-row>'+data.rows.map((row,i)=>'<option value="'+i+'">'+(i+2)+' · '+esc(row.ticket_id)+'</option>').join('')+'</select></label><pre data-pilot-raw class="pilot-raw" dir="ltr">'+esc(JSON.stringify(data.rows[0],null,2))+'</pre></details><div class="lab-metrics">'+metric(t('Quality before → after','کیفیت قبل ← بعد'),fmt(b.accuracy===null?null:b.accuracy*100)+'% → '+fmt(a.accuracy===null?null:a.accuracy*100)+'%',t('Same selected groups and weights; small observational sample','همان گروه‌ها و وزن‌ها؛ نمونه مشاهده‌ای کوچک'))+metric(t('Recorded review + rework','بازبینی + دوباره‌کاری ثبت‌شده'),fmt(extra(b))+' → '+fmt(extra(a)),t('minutes per ticket; shown even when you exclude them above','دقیقه در تیکت؛ حتی هنگام حذف از نمودار، نمایش داده می‌شه'))+'</div>';
    }
    container.addEventListener('change',e=>{
      const el=e.target;
      if(el.matches('[data-pilot-row]')){container.querySelector('[data-pilot-raw]').textContent=JSON.stringify(data.rows[Number(el.value)],null,2);return;}
      const key=el.dataset.pilotControl;if(!key)return;
      config[key]=el.type==='checkbox'?el.checked:el.value;
      values={...values,pilot:{...config}};context.save(values);show();
    });
    container.querySelector('[data-save-pilot]').addEventListener('click',()=>{
      values={...values,pilot:{...config},evidence:{kind:'simulation',lab:'value',recordedAt:new Date().toISOString(),configuration:{mode:'observed-pilot',...config},result:{counts:result.counts,before:result.before,after:result.after,change:result.change,reductionPct:result.reductionPct,canClaimFullEffort:result.canClaimFullEffort,causalClaim:false},summary:{en:'Computed a descriptive comparison of synthetic pilot records. Review configuration and comparability before making any claim.',fa:'مقایسه توصیفی رکوردهای ساختگی پایلوت محاسبه شد. قبل از هر ادعا، تنظیمات و قابلیت مقایسه رو بررسی کن.'}}};
      context.save(values);context.complete();container.querySelector('[data-pilot-status]').textContent=t('Comparison saved with its assumptions and limitations.','مقایسه با فرض‌ها و محدودیت‌ها ذخیره شد.');
    });
    show();
  }
})(typeof window==='undefined'?{}:window);
