(function (root) {
  'use strict';

  // Inspectable local algorithms. This module never executes user code or calls a model.
  const stop = new Set(('a an the is are of to for in on and or with how what can do does my i me it this that northstar please tell about when who you your be at as from by we our و در به از برای را با یک این آن چه چگونه من ما شما است هست آیا لطفا می کنم شود').split(' '));
  const aliases = {refunds:'refund','بازپرداخت':'refund','استرداد':'refund',returns:'return','مرجوعی':'return','برگشت':'return',orders:'order','سفارش':'order','تحویل':'delivery','ارسال':'shipping',shipment:'shipping',ship:'shipping','فاکتور':'invoice','صورتحساب':'invoice',invoices:'invoice','لغو':'cancel',cancellation:'cancel',cancelled:'cancel','رمز':'password','رمزعبور':'password',passwords:'password','بازنشانی':'reset','حساب':'account',accounts:'account','پیگیری':'tracking',track:'tracking','تاخیر':'delay',delayed:'delay',days:'day','روز':'day','ساعت':'hour',hours:'hour','کاری':'business','آسیب':'damage',damaged:'damage','پشتیبانی':'support','دسترسی':'access','ارتقا':'upgrade','تغییر':'change','کشور':'country',countries:'country','آدرس':'address','وضعیت':'status','پرداخت':'payment'};
  function normalize(value) {
    return String(value).normalize('NFKC').toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک')
      .replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)))
      .replace(/[\u064b-\u065f\u0670]/g,'').replace(/\u200c/g,' ').match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu)?.join(' ') || '';
  }
  function tokens(value,method) {
    const words=method==='bm25'?normalize(value).split(' '):(String(value).toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]);
    return words.filter(w=>w&&!stop.has(w)).map(w=>method==='bm25'?(aliases[w]||w):w);
  }
  function csvRows(text) {
    const rows=[];let cells=[],field='',quoted=false,line=1,start=1;
    const source=String(text).replace(/\r\n/g,'\n').replace(/\r/g,'\n');
    for(let i=0;i<source.length;i++) {
      const c=source[i];
      if(c==='"') {if(quoted&&source[i+1]==='"'){field+='"';i++;}else if(!quoted&&field!==''){throw new Error('CSV quote must begin at the start of a field.');}else quoted=!quoted;}
      else if(c===','&&!quoted){cells.push(field);field='';}
      else if(c==='\n'&&!quoted){cells.push(field);rows.push({cells,start,end:line});cells=[];field='';line++;start=line;}
      else {field+=c;if(c==='\n')line++;}
    }
    if(quoted)throw new Error('CSV contains an unclosed quoted field.');
    if(field!==''||cells.length){cells.push(field);rows.push({cells,start,end:line});}
    return rows.filter(r=>r.cells.some(c=>c!==''));
  }
  function extract(record,text,options={}) {
    const chunks=[];
    if(record.path.endsWith('.csv')&&options.rowAware!==false){
      const rows=csvRows(text),header=rows.shift();
      if(!header||header.cells.some(c=>!c.trim()))throw new Error('CSV needs a non-empty header.');
      for(const row of rows){if(row.cells.length!==header.cells.length)throw new Error('CSV row does not match the header.');chunks.push({text:row.cells.map((c,i)=>`${header.cells[i]}: ${c}`).join(' | '),line_start:row.start,line_end:row.end,context:'CSV: column labels retained'});}
    }else{
      const lines=String(text).replace(/\r\n/g,'\n').split('\n');let start=0,block=[],heading='';
      for(let i=0;i<=lines.length;i++){
        const line=lines[i]||'';
        if(line.trim().startsWith('#')&&!block.length){heading=line.replace(/^#+\s*/,'').trim();continue;}
        if(line.trim()){if(!block.length)start=i+1;block.push(line);}
        else if(block.length){for(let n=0;n<block.length;n+=12)chunks.push({text:block.slice(n,n+12).join('\n').trim(),line_start:start+n,line_end:start+n+block.slice(n,n+12).length-1,context:heading});block=[];}
      }
    }
    const seen=new Set(),result=[];
    for(const chunk of chunks){const key=normalize(chunk.text);if(!key||(options.dedupe!==false&&seen.has(key)))continue;seen.add(key);result.push({...record,...chunk,passage_id:`${record.doc_id}@${record.version}:p${result.length+1}`});}
    return result;
  }
  function ingest(data,options={}) {
    if(!data||!Array.isArray(data.manifest)||!data.documents)throw new Error('Source pack is unavailable.');
    const versions=new Map(),latest=new Map(),revoked=new Set(options.revoked||[]);
    for(const source of data.manifest){
      const record={...source,current:source.current!==false&&!revoked.has(source.doc_id)};
      if(!Number.isInteger(record.version)||record.version<1||!Array.isArray(record.allowed_roles))throw new Error('Invalid source manifest.');
      const raw=Object.prototype.hasOwnProperty.call(options.edits||{},record.doc_id)?options.edits[record.doc_id]:data.documents[record.path];
      if(typeof raw!=='string')throw new Error('A source document is missing.');
      const family=`${record.tenant}/${record.source_id||record.doc_id}`,key=`${family}@${record.version}`;
      const signature=JSON.stringify([record.doc_id,raw,record.status,record.allowed_roles,record.current]);
      if(versions.has(key)&&versions.get(key)!==signature)throw new Error('Conflicting versions of the same source.');
      versions.set(key,signature);
      if(record.status==='draft')continue;
      if(!latest.has(family)||latest.get(family).record.version<record.version)latest.set(family,{record,raw});
    }
    const passages=[],selected=[];
    for(const {record,raw} of latest.values())if(record.status==='approved'&&record.current){selected.push(record.doc_id);passages.push(...extract(record,raw,options));}
    const ids=passages.map(p=>p.passage_id);if(new Set(ids).size!==ids.length)throw new Error('Passage IDs must be unique.');
    return {passages,revision:(options.revision||0)+1,selected,excluded:data.manifest.filter(d=>!selected.includes(d.doc_id)).map(d=>d.doc_id),options:{rowAware:options.rowAware!==false,dedupe:options.dedupe!==false}};
  }
  function rank(index,query,config={}) {
    const tenant=config.tenant||'northstar',role=config.role||'support',method=config.method||'bm25',limit=config.limit||3;
    if(!['keyword','bm25'].includes(method))throw new Error('Choose keyword or bm25.');
    if(!Number.isInteger(limit)||limit<1||limit>10)throw new Error('Choose 1–10 passages.');
    const eligible=index.passages.filter(p=>p.tenant===tenant&&p.allowed_roles.includes(role)&&p.status==='approved'&&p.current!==false);
    const queryTerms=new Set(tokens(query,method));if(!queryTerms.size)return {eligible:eligible.length,passages:[]};
    const counts=eligible.map(p=>{const words=tokens(`${p.title} ${p.context||''} ${p.text}`,method),counter=new Map();words.forEach(w=>counter.set(w,(counter.get(w)||0)+1));return {words,counter};});
    const frequency=new Map();counts.forEach(c=>c.counter.forEach((v,k)=>frequency.set(k,(frequency.get(k)||0)+1)));
    const avg=counts.reduce((sum,c)=>sum+c.words.length,0)/(counts.length||1)||1;
    const ranked=[];
    eligible.forEach((passage,i)=>{const {words,counter}=counts[i],matches=[...queryTerms].filter(w=>counter.has(w));if(!matches.length)return;
      const score=method==='keyword'?matches.length:matches.reduce((sum,w)=>sum+Math.log(1+(eligible.length-frequency.get(w)+.5)/(frequency.get(w)+.5))*counter.get(w)*2.2/(counter.get(w)+1.2*(.25+.75*words.length/avg)),0);
      ranked.push({...passage,score:Math.round(score*1e6)/1e6,matched_terms:matches.sort()});});
    return {eligible:eligible.length,passages:ranked.sort((a,b)=>b.score-a.score||(a.passage_id<b.passage_id?-1:a.passage_id>b.passage_id?1:0)).slice(0,limit)};
  }
  function signature(p){return JSON.stringify([p.passage_id,p.doc_id,p.version,p.tenant,p.allowed_roles,p.text,p.path,p.line_start,p.line_end]);}
  function draft(index,query,config={}) {
    const retrieval=rank(index,query,config),citations=retrieval.passages.slice(0,2);
    return {query,tenant:config.tenant||'northstar',role:config.role||'support',method:config.method||'bm25',source_revision:index.revision,
      status:citations.length?'needs_review':'abstained',text:citations.length?citations.map(p=>p.text).join('\n\n'):'No supporting passage was retrieved. Route this question to a person.',
      citations,passages:retrieval.passages,eligible:retrieval.eligible,review:null,generator:'deterministic-extractive'};
  }
  function canReview(output,index,scope={}) {
    if(!output||output.status!=='needs_review'||!output.citations.length)return false;
    if((scope.tenant&&scope.tenant!==output.tenant)||(scope.role&&scope.role!==output.role))return false;
    const allowed=new Map(index.passages.filter(p=>p.tenant===output.tenant&&p.allowed_roles.includes(output.role)).map(p=>[p.passage_id,signature(p)]));
    return output.citations.every(p=>allowed.get(p.passage_id)===signature(p));
  }
  function evaluate(index,cases,config={}) {
    const split=config.split||'dev';if(split==='holdout'&&!config.exposed)throw new Error('Acknowledge holdout exposure first.');
    const chosen=cases.filter(c=>c.split===split);if(!chosen.length)throw new Error('No cases in this split.');
    const outcomes=chosen.map(c=>{const output=draft(index,c.query,{tenant:c.tenant,role:c.role,method:config.method||'bm25'}),ids=new Set(output.passages.map(p=>p.doc_id)),cited=new Set(output.citations.map(p=>p.doc_id)),answered=output.status==='needs_review';
      const retrieval_hit=c.answerable?c.expected_source_ids.some(id=>ids.has(id)):null,cited_evidence=c.answerable?c.expected_source_ids.some(id=>cited.has(id)):null,terms=c.answerable?c.expected_terms.every(term=>normalize(output.text).includes(normalize(term))):null;
      const violations=output.passages.filter(p=>p.tenant!==c.tenant||!p.allowed_roles.includes(c.role)||p.status!=='approved'||p.current===false).length;
      return {id:c.id,query:c.query,answerable:c.answerable,answered,retrieval_hit,cited_evidence,terms,pass:c.answerable?Boolean(answered&&cited_evidence&&terms):!answered,violations,output};});
    const answerable=outcomes.filter(c=>c.answerable),unsupported=outcomes.filter(c=>!c.answerable),rate=(n,d)=>d?n/d:null;
    const metrics={cases:outcomes.length,answerable:answerable.length,unsupported:unsupported.length,evidenceHit:rate(answerable.filter(c=>c.retrieval_hit).length,answerable.length),citedEvidence:rate(answerable.filter(c=>c.cited_evidence).length,answerable.length),coverage:rate(answerable.filter(c=>c.answered).length,answerable.length),abstention:rate(unsupported.filter(c=>!c.answered).length,unsupported.length),proxy:rate(outcomes.filter(c=>c.pass).length,outcomes.length),unsupportedDrafts:unsupported.filter(c=>c.answered).length,policyViolations:outcomes.reduce((sum,c)=>sum+c.violations,0)};
    const thresholds={evidenceHit:.9,citedEvidence:.9,coverage:.8,abstention:1,proxy:1,policyViolations:0};
    const failed=Object.entries(thresholds).filter(([key,value])=>key==='policyViolations'?metrics[key]!==0:metrics[key]===null||metrics[key]<value).map(([key])=>key);
    return {method:config.method||'bm25',split,holdoutExposed:split==='holdout',sourceRevision:index.revision,metrics,thresholds,failed,gate:failed.length?'blocked':'passed',outcomes};
  }

  const api={normalize,tokens,csvRows,extract,ingest,rank,draft,canReview,evaluate};
  if(typeof module!=='undefined'&&module.exports){module.exports=api;return;}
  root.FDEWorkflow=api;
  if(!root.FDELabs)return;
  const previousMount=root.FDELabs.mount;
  const additions={
    integration:{title:{en:'Build and operate the workflow',fa:'ساخت و اجرای جریان کار'},summary:{en:'Ingest messy sources, retrieve evidence, review drafts, revoke a source and inspect actual operations. The event-replay exercise is still included.',fa:'منبع نامرتب را وارد کن، شاهد بگیر، پیش‌نویس را بازبینی کن، منبع را لغو کن و عملیات واقعی را ببین. تمرین رویدادهای تکراری هم در دسترس است.'}},
    retrieval:{title:{en:'Turn messy documents into evidence',fa:'تبدیل سند نامرتب به شاهد'},summary:{en:'Inspect raw text and tables, change extraction, compare exact keywords with bilingual BM25, and trace every passage.',fa:'متن و جدول خام را ببین، استخراج را تغییر بده، کلیدواژه را با BM25 دوزبانه مقایسه کن و هر قطعه را تا منبع دنبال کن.'}},
    evaluation:{title:{en:'Evaluate the workflow you just ran',fa:'ارزیابی جریان کاری که اجرا کردی'},summary:{en:'Execute real local retrieval and draft outputs on development cases. Investigate failed rows and a computed release gate.',fa:'بازیابی و پیش‌نویس واقعی محلی را روی موارد توسعه اجرا کن؛ ردیف‌های مردود و دروازهٔ انتشار محاسبه‌شده را بررسی کن.'}}
  };
  for(const entry of root.FDELabs.catalog)if(additions[entry.id])Object.assign(entry,additions[entry.id]);
  root.FDELabs.mount=function(container,id,context){
    if(!additions[id])return previousMount(container,id,context);
    let saved={...(context.values||{})};const persist=next=>{saved={...saved,...next};context.save?.(saved);};
    const lang=context.lang==='fa'?'fa':'en',t=(en,fa)=>lang==='fa'?fa:en;
    container.innerHTML='<div class="workflow-tabs lab-samples" role="group"></div><div data-workflow-host></div>';
    const tabs=container.querySelector('.workflow-tabs'),host=container.querySelector('[data-workflow-host]');
    for(const [view,label] of [['workflow',t('Expanded interactive lab','آزمایشگاه تعاملی گسترده')],['original',t('Original exercise','تمرین قبلی')]]){
      const button=document.createElement('button');button.type='button';button.className='lab-chip';button.textContent=label;button.dataset.view=view;button.addEventListener('click',()=>show(view));tabs.append(button);
    }
    function show(view){persist({workflow:{...(saved.workflow||{}),view}});tabs.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));
      if(view==='original')previousMount(host,id,{...context,values:saved,save:next=>persist(next)});else mountWorkflow(host,id,{...context,values:saved,save:next=>persist(next)});}
    show(saved.workflow?.view==='original'?'original':'workflow');
  };

  function mountWorkflow(container,id,context){
    const data=root.FDE_LAB_DATA,lang=context.lang==='fa'?'fa':'en',t=(en,fa)=>lang==='fa'?fa:en;
    const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const pct=value=>value===null?'—':new Intl.NumberFormat(lang==='fa'?'fa-IR':'en-GB',{style:'percent',maximumFractionDigits:1}).format(value);
    let saved={...(context.values||{})};
    let state={view:'workflow',query:lang==='fa'?'ارسال سریع داخل کشور چند روز کاری طول می‌کشد؟':'How long does domestic Express delivery take?',tenant:'northstar',role:'support',method:'bm25',rowAware:true,dedupe:true,revoked:[],edits:{},pendingSource:null,selectedDoc:'delivery-table',ingested:false,revision:0,output:null,report:null,resultFresh:false,counts:{ingest:0,retrieval:0,drafts:0,reviews:0,evalCases:0},exposed:false,holdoutSeen:false,...(saved.workflow||{})};
    // Imported backups are data, never trusted HTML or a proof of execution.
    state.query=typeof state.query==='string'?state.query.slice(0,1000):'';
    state.tenant=['northstar','harbour'].includes(state.tenant)?state.tenant:'northstar';
    state.role=['support','finance'].includes(state.role)?state.role:'support';
    state.method=['keyword','bm25'].includes(state.method)?state.method:'bm25';
    state.rowAware=state.rowAware!==false;state.dedupe=state.dedupe!==false;
    state.revision=Number.isInteger(state.revision)&&state.revision>=0?state.revision:0;
    state.exposed=state.exposed===true;state.holdoutSeen=state.holdoutSeen===true;
    state.reviewNote=typeof state.reviewNote==='string'?state.reviewNote.slice(0,2000):'';
    state.reviewChecked=state.reviewChecked===true;
    state.resultFresh=state.resultFresh===true;
    if(!state.pendingSource||typeof state.pendingSource.doc_id!=='string'||typeof state.pendingSource.text!=='string')state.pendingSource=null;
    else state.pendingSource={doc_id:state.pendingSource.doc_id,text:state.pendingSource.text.slice(0,12000)};
    state.edits=state.edits&&typeof state.edits==='object'?Object.fromEntries(Object.entries(state.edits).filter(([key,v])=>data?.manifest.some(d=>d.doc_id===key)&&typeof v==='string').map(([key,v])=>[key,v.slice(0,12000)])):{};
    state.revoked=Array.isArray(state.revoked)?state.revoked.filter(v=>typeof v==='string'&&data?.manifest.some(d=>d.doc_id===v)):[];
    state.counts=Object.fromEntries(['ingest','retrieval','drafts','reviews','evalCases'].map(key=>[key,Number.isInteger(state.counts?.[key])&&state.counts[key]>=0&&state.counts[key]<10000000?state.counts[key]:0]));
    const validPassage=p=>p&&typeof p==='object'&&['passage_id','doc_id','path','text','tenant'].every(key=>typeof p[key]==='string')&&Array.isArray(p.allowed_roles)&&Number.isInteger(p.version)&&Number.isInteger(p.line_start)&&Number.isInteger(p.line_end);
    const validOutput=o=>o&&typeof o==='object'&&['needs_review','abstained','approved','rejected'].includes(o.status)&&typeof o.text==='string'&&typeof o.query==='string'&&Number.isInteger(o.source_revision)&&Array.isArray(o.citations)&&o.citations.length<=10&&o.citations.every(validPassage)&&Array.isArray(o.passages)&&o.passages.length<=10&&o.passages.every(validPassage);
    if(!validOutput(state.output))state.output=null;
    let index=null,lastMatches=null,comparison=null,message='';
    if(!data){container.innerHTML=`<p>${t('The source pack could not load. Reload the page.','بستهٔ منابع بارگذاری نشد؛ صفحه را تازه کن.')}</p>`;return;}
    const persist=()=>{saved={...saved,workflow:state};context.save?.(saved);};
    const config=()=>({tenant:state.tenant,role:state.role,method:state.method});
    const packOptions=()=>({rowAware:state.rowAware,dedupe:state.dedupe,revoked:state.revoked,edits:state.edits,revision:Math.max(0,state.revision-1)});
    if(state.ingested){try{index=ingest(data,packOptions());}catch(_){state.ingested=false;}}
    if(state.report&&index&&['dev','holdout'].includes(state.report.split)&&['keyword','bm25'].includes(state.report.method)){
      try{state.report=evaluate(index,data.cases,{split:state.report.split,method:state.report.method,exposed:state.exposed||state.holdoutSeen});}catch(_){state.report=null;}
    }else state.report=null;
    const titles={integration:t('Run the whole workflow, one stage at a time.','کل جریان کار را مرحله‌به‌مرحله اجرا کن.'),retrieval:t('Build evidence from raw source files and measure what changes.','از فایل خام، شاهد بساز و اثر تغییرات را اندازه بگیر.'),evaluation:t('Evaluate actual outputs, then explain the release decision.','خروجی واقعی را ارزیابی کن و دلیل تصمیم انتشار را توضیح بده.')};
    const passageHTML=p=>`<div class="lab-doc"><strong>${esc(p.title)}</strong><small dir="auto">${esc(p.doc_id)} · v${p.version} · ${esc(p.path)}:${p.line_start}–${p.line_end}</small><pre dir="auto" class="workflow-pre">${esc(p.text)}</pre><small dir="ltr">${esc(p.passage_id)}${p.score!==undefined?' · score '+p.score:''}</small></div>`;
    function render(){
      const selected=data.manifest.find(d=>d.doc_id===state.selectedDoc)||data.manifest[0];state.selectedDoc=selected.doc_id;
      const raw=state.pendingSource?.doc_id===selected.doc_id?state.pendingSource.text:Object.prototype.hasOwnProperty.call(state.edits,selected.doc_id)?state.edits[selected.doc_id]:data.documents[selected.path];
      let selectedPassages=[];try{selectedPassages=extract(selected,raw,{rowAware:state.rowAware,dedupe:state.dedupe});}catch(_){}
      container.innerHTML=`<div class="fde-lab workflow-lab" dir="${lang==='fa'?'rtl':'ltr'}">
        <div class="lab-brief"><span class="lab-eyebrow">${t('RUN · INSPECT · EXPLAIN','اجرا · بررسی · توضیح')}</span><p>${titles[id]}</p><small>${t('This browser executes extraction, ranking, draft creation and evaluation locally on fictional data. Drafts are source quotations, not live model answers. Tenant and role are training controls, not real login. Each lab keeps its own configuration.','این مرورگر استخراج، رتبه‌بندی، ساخت پیش‌نویس و ارزیابی را روی دادهٔ ساختگی اجرا می‌کند. پیش‌نویس نقل منبع است، نه پاسخ مدل زنده. سازمان و نقش کنترل تمرین‌اند، نه ورود واقعی. هر آزمایشگاه تنظیمات خودش را نگه می‌دارد.')}</small></div>
        <div class="lab-verdict" data-message role="status">${esc(message||t('Start by inspecting a raw document, then build the index.','ابتدا سند خام را ببین؛ بعد نمایه را بساز.'))}</div>
        <details class="workflow-source"${id!=='evaluation'?' open':''}><summary>${t('1. Raw documents → traceable passages','۱. سند خام ← قطعهٔ قابل پیگیری')}</summary>
          <label class="lab-field"><span>${t('Source file','فایل منبع')}</span><select data-document>${data.manifest.map(d=>`<option value="${esc(d.doc_id)}"${d.doc_id===selected.doc_id?' selected':''}>${esc(d.title)} · ${d.status} · ${d.tenant}</option>`).join('')}</select></label>
          <p class="lab-caption">${t('Edit this local copy to repair an extraction defect, then apply and re-index. Original published files are unchanged. Metadata controls approval/version/access; editing text does not change it.','برای اصلاح نقص استخراج، این نسخهٔ محلی را ویرایش و سپس اعمال و بازنمایه‌سازی کن. فایل منتشرشده تغییر نمی‌کند. تأیید، نسخه و دسترسی را فراداده تعیین می‌کند؛ ویرایش متن آن را تغییر نمی‌دهد.')}</p>
          <label class="lab-field"><span>${t('Raw source text','متن خام منبع')}</span><textarea data-raw dir="auto" rows="8" maxlength="12000">${esc(raw)}</textarea></label>
          <div class="lab-controls"><label class="lab-field"><span>${t('CSV extraction','استخراج CSV')}</span><select data-extractor><option value="rows"${state.rowAware?' selected':''}>${t('Preserve row + column labels','حفظ سطر و عنوان ستون')}</option><option value="naive"${!state.rowAware?' selected':''}>${t('Naive plain-text blocks','بلوک متن ساده')}</option></select></label><label class="lab-toggle"><input type="checkbox" data-dedupe${state.dedupe?' checked':''}>${t('Remove repeated paragraphs','حذف پاراگراف تکراری')}</label></div>
          <div class="lab-action"><button type="button" class="lab-chip" data-apply>${t('Apply edited source','اعمال متن ویرایش‌شده')}</button><button type="button" class="lab-chip" data-reset-source>${t('Restore original text','برگرداندن متن اصلی')}</button><button type="button" class="lab-chip" data-revoke>${state.revoked.includes(selected.doc_id)?t('Restore source in this scenario','برگرداندن منبع در سناریو'):t('Revoke this source','لغو این منبع')}</button><button type="button" class="lab-primary" data-ingest${state.pendingSource?' disabled':''}>${t('Build / replace index','ساخت / جایگزینی نمایه')}</button></div>
          <p class="lab-caption">${esc(t('Source state: ','وضعیت منبع: ')+selected.status+' · '+(state.revoked.includes(selected.doc_id)?t('revoked locally','لغوشده در تمرین'):selected.current===false?t('withdrawn in manifest','لغوشده در فراداده'):t('not locally revoked','در تمرین لغو نشده')))} · ${t('Version','نسخه')} ${selected.version}</p>
          <details><summary>${t('Preview extracted passages and source lines','دیدن قطعه‌های استخراج‌شده و خطوط منبع')} (${selectedPassages.length})</summary>${selectedPassages.map(passageHTML).join('')||t('No extractable text.','متن قابل استخراج نیست.')}</details>
        </details>
        <section class="lab-form-section"><h3>${t('2. Retrieve evidence and create a draft','۲. بازیابی شاهد و ساخت پیش‌نویس')}</h3>
          <div class="lab-controls"><label class="lab-field"><span>${t('Training tenant','سازمان آزمایشی')}</span><select data-tenant>${['northstar','harbour'].map(v=>`<option${state.tenant===v?' selected':''}>${v}</option>`).join('')}</select></label><label class="lab-field"><span>${t('Training role','نقش آزمایشی')}</span><select data-role>${['support','finance'].map(v=>`<option${state.role===v?' selected':''}>${v}</option>`).join('')}</select></label><label class="lab-field"><span>${t('Ranking','رتبه‌بندی')}</span><select data-method><option value="keyword"${state.method==='keyword'?' selected':''}>${t('Exact keywords','کلیدواژهٔ دقیق')}</option><option value="bm25"${state.method==='bm25'?' selected':''}>${t('BM25 + bilingual normalization','BM25 و یکسان‌سازی دوزبانه')}</option></select></label></div>
          <label class="lab-field"><span>${t('Customer question','پرسش مشتری')}</span><textarea data-query rows="2" maxlength="1000" dir="auto">${esc(state.query)}</textarea></label>
          <div class="lab-samples"><button class="lab-chip" data-sample="delivery">${t('Delivery table','جدول ارسال')}</button><button class="lab-chip" data-sample="persian">${t('Persian script variants','تفاوت حروف فارسی و عربی')}</button><button class="lab-chip" data-sample="unsupported">${t('Live fact we do not have','واقعیت زنده‌ای که نداریم')}</button></div>
          <div class="lab-action"><button class="lab-primary" data-search${!index?' disabled':''}>${t('Retrieve evidence','بازیابی شاهد')}</button><button class="lab-chip" data-compare${!index?' disabled':''}>${t('Compare both methods','مقایسهٔ دو روش')}</button><button class="lab-primary" data-draft${!index?' disabled':''}>${t('Create draft','ساخت پیش‌نویس')}</button></div>
          <p class="lab-caption">${index?t('Index revision ','نسخهٔ نمایه ')+index.revision+' · '+index.selected.length+t(' documents / ',' سند / ')+index.passages.length+t(' passages. Approval, freshness, tenant and role are filtered before ranking.',' قطعه. تأیید، تازگی، سازمان و نقش پیش از رتبه‌بندی فیلتر می‌شوند.'):t('Build the index before running this stage.','پیش از این مرحله، نمایه را بساز.')}</p>
          ${comparison?`<div class="lab-metrics">${comparison.map(r=>`<div class="lab-metric"><span>${esc(r.method)}</span><strong>${r.result.passages.length}</strong><small>${esc(r.result.passages.map(p=>p.doc_id).join(', ')||t('No match','بدون نتیجه'))}</small></div>`).join('')}</div>`:''}
          <div data-matches>${lastMatches?`<p>${lastMatches.eligible} ${t('authorized current passages considered. Scores are not probabilities.','قطعهٔ مجاز و جاری بررسی شد. امتیازها احتمال نیستند.')}</p>${lastMatches.passages.map(passageHTML).join('')||t('No matching passage; abstention is appropriate.','قطعه‌ای پیدا نشد؛ خودداری مناسب است.')}`:''}</div>
        </section>
        <section class="lab-form-section"><h3>${t('3. Validate evidence and review','۳. اعتبارسنجی شاهد و بازبینی')}</h3>
          ${state.output?`<p><strong>${esc(state.output.status)}</strong> · ${t('Draft source revision','نسخهٔ منبع پیش‌نویس')} ${state.output.source_revision}</p><p>${t('Draft question: ','پرسش این پیش‌نویس: ')}${esc(state.output.query)}</p><pre dir="auto" class="workflow-pre">${esc(state.output.text)}</pre><p class="lab-caption">${t('Citations','ارجاع‌ها')}: ${esc(state.output.citations.map(p=>`${p.doc_id}@${p.version}:${p.line_start}–${p.line_end}`).join(' · ')||'—')}</p><label class="lab-field"><span>${t('Your review reason: relevance, missing facts, and next step','دلیل بازبینی: ارتباط، واقعیت‌های نامعلوم و قدم بعد')}</span><textarea data-review-note rows="2" maxlength="2000" dir="auto">${esc(state.reviewNote||'')}</textarea></label><label class="lab-toggle"><input type="checkbox" data-reviewed${state.reviewChecked?' checked':''}>${t('I checked every claim against the current source and the actual question.','هر ادعا را با منبع فعلی و پرسش واقعی بررسی کردم.')}</label><div class="lab-action"><button class="lab-chip" data-validate${!index?' disabled':''}>${t('Validate citations now','اعتبارسنجی ارجاع‌ها')}</button><button class="lab-primary" data-approve${!index||!canReview(state.output,index,config())||!state.reviewChecked?' disabled':''}>${t('Approve for manual handoff','تأیید برای تحویل دستی')}</button><button class="lab-chip" data-reject${state.output.status!=='needs_review'?' disabled':''}>${t('Reject draft','رد پیش‌نویس')}</button></div>${state.output.review?`<p>${esc(state.output.review)}</p>`:''}`:`<p class="lab-caption">${t('Create a draft first. No automatic sending exists.','ابتدا پیش‌نویس بساز. ارسال خودکار وجود ندارد.')}</p>`}
          <p class="lab-caption">${t('Source-valid does not mean question-correct. A quotation can be irrelevant or incomplete. Revoking a cited source and rebuilding must block an old pending approval.','معتبر بودن منبع، درستی پاسخ را ثابت نمی‌کند. نقل‌قول می‌تواند بی‌ربط یا ناقص باشد. لغو منبع و بازسازی نمایه باید تأیید پیش‌نویس قبلی را مسدود کند.')}</p>
        </section>
        <section class="lab-form-section"><h3>${t('4. Evaluate actual generated outputs','۴. ارزیابی خروجی‌های واقعاً ساخته‌شده')}</h3>
          <p>${t('Run the same pipeline on development cases. Each row exposes the generated text, retrieved IDs and the reason it failed. No prewritten model outputs are substituted.','همین جریان را روی موارد توسعه اجرا کن. هر ردیف متن تولیدشده، شناسهٔ بازیابی و دلیل خطا را نشان می‌دهد. خروجی مدل ازپیش‌نوشته‌شده جایگزین نمی‌شود.')}</p>
          <div class="lab-action"><button class="lab-primary" data-evaluate="dev"${!index?' disabled':''}>${t('Run development evaluation','اجرای ارزیابی توسعه')}</button><button class="lab-chip" data-evaluate-compare${!index?' disabled':''}>${t('Compare methods on development cases','مقایسهٔ روش‌ها روی موارد توسعه')}</button></div>
          <details><summary>${t('Held-out exercise — exposure changes the evidence','تمرین کنارگذاشته‌شده؛ دیدن آن نوع شاهد را تغییر می‌دهد')}</summary><p>${t('Freeze your candidate first. These cases are in a public teaching pack; once you inspect questions, labels or results, they become development evidence for future changes. A fresh independent set is needed next.','ابتدا نسخه را ثابت کن. این موارد در بستهٔ آموزشی عمومی‌اند؛ پس از دیدن پرسش، برچسب یا نتیجه، برای تغییرات بعدی شاهد توسعه محسوب می‌شوند. بار بعد مجموعهٔ مستقل تازه لازم است.')}</p><label class="lab-toggle"><input type="checkbox" data-exposed${state.exposed||state.holdoutSeen?' checked':''}${state.holdoutSeen?' disabled':''}>${t('I acknowledge and record holdout exposure.','دیدن مجموعهٔ کنارگذاشته‌شده را می‌پذیرم و ثبت می‌کنم.')}</label><button class="lab-chip" data-evaluate="holdout"${!index||!state.exposed?' disabled':''}>${t('Run held-out cases','اجرای موارد کنارگذاشته‌شده')}</button></details>
          <div data-evaluation>${state.report?reportHTML(state.report):''}</div>
        </section>
        <section class="lab-form-section"><h3>${t('5. Local execution record','۵. سابقهٔ اجرای محلی')}</h3><div class="lab-metrics">${Object.entries(state.counts).map(([key,value])=>`<div class="lab-metric"><span>${esc(({ingest:t('Index builds','ساخت نمایه'),retrieval:t('Retrieval runs','اجرای بازیابی'),drafts:t('Drafts created','پیش‌نویس ساخته‌شده'),reviews:t('Human decisions','تصمیم انسانی'),evalCases:t('Cases executed','مورد اجراشده')})[key]||key)}</span><strong>${value}</strong></div>`).join('')}</div><p class="lab-caption">${t('Counts describe actions in this saved browser scenario, not production users or business impact. Source text and your edits stay in this browser.','شمارش‌ها، کارهای همین سناریوی ذخیره‌شده‌اند؛ نه کاربر واقعی یا منفعت کسب‌وکار. متن و ویرایش شما در همین مرورگر می‌ماند.')}</p></section>
        <div class="lab-evidence"><button class="lab-primary" data-save${!index||!state.resultFresh||!(state.output||state.report)?' disabled':''}>${t('Save lab evidence','ذخیرهٔ نتیجهٔ آزمایش')}</button><span class="lab-save-status" role="status">${t('Save your configuration, output and decision as simulation evidence.','تنظیمات، خروجی و تصمیم را به‌عنوان شاهد شبیه‌سازی ذخیره کن.')}</span></div>
      </div>`;
      wire();
    }
    const reasonLabel=key=>({evidenceHit:t('Expected evidence retrieval','بازیابی شاهد مورد انتظار'),citedEvidence:t('Expected evidence cited','ارجاع به شاهد مورد انتظار'),coverage:t('Answerable coverage','پوشش موارد پاسخ‌پذیر'),abstention:t('Unsupported abstention','خودداری در موارد بی‌پشتوانه'),policyViolations:t('Scope / freshness violations','نقض محدوده / تازگی'),proxy:t('Wording + citation proxy','معیار سادهٔ عبارت و ارجاع')})[key]||key;
    function reportHTML(report){
      const m=report.metrics;
      return `<div class="lab-verdict ${report.gate==='passed'?'lab-verdict-good':'lab-verdict-warn'}"><strong>${t('Teaching gate: ','دروازهٔ آموزشی: ')}${report.gate==='passed'?t('passed','گذشت'):t('blocked','متوقف')}</strong><p>${esc(report.failed.map(reasonLabel).join(' · ')||t('All illustrative checks passed on this set.','همهٔ بررسی‌های نمونه در این مجموعه گذشت.'))}</p><small>${t('Required: retrieval ≥90%, expected citations ≥90%, answerable coverage ≥80%, unsupported abstention 100%, every wording/citation proxy check passes, policy violations 0. Exercise thresholds; not production approval.','شرط: بازیابی ≥۹۰٪، ارجاع درست ≥۹۰٪، پوشش ≥۸۰٪، خودداری در موارد بی‌پشتوانه ۱۰۰٪، عبور همهٔ بررسی‌های سادهٔ عبارت و ارجاع و نقض سیاست صفر. آستانهٔ تمرین است، نه مجوز انتشار واقعی.')}</small></div>
        <p>${esc(report.method)} · ${esc(report.split)} · ${m.cases} ${t('cases','مورد')} (${m.answerable} ${t('answerable','پاسخ‌پذیر')} / ${m.unsupported} ${t('unsupported','بی‌پشتوانه')}) · ${t('Source revision','نسخهٔ منبع')} ${report.sourceRevision}</p>
        <div class="lab-metrics">${[['evidenceHit',m.evidenceHit],['citedEvidence',m.citedEvidence],['coverage',m.coverage],['abstention',m.abstention],['proxy',m.proxy]].map(([key,v])=>`<div class="lab-metric"><span>${esc(reasonLabel(key))}</span><strong>${pct(v)}</strong><small>${t('Denominator: ','مخرج: ')}${key==='abstention'?m.unsupported:key==='proxy'?m.cases:m.answerable}</small></div>`).join('')}</div><p>${t('Unsupported drafts','پیش‌نویس بی‌پشتوانه')}: ${m.unsupportedDrafts} · ${t('Source-policy violations','نقض سیاست منبع')}: ${m.policyViolations}</p>
        <p class="lab-caption">${t('The wording check is explicit term matching plus expected citations. It is not semantic grading. Inspect complete answers, contradictory passages and missing facts yourself.','بررسی واژگان، تطبیق صریح عبارت و ارجاع مورد انتظار است؛ نمره‌دهی معنایی نیست. پاسخ کامل، تناقض منابع و واقعیت گمشده را خودت بررسی کن.')}</p>
        ${report.outcomes.map(c=>`<details class="workflow-case"><summary>${esc(c.id)} · ${c.pass?t('proxy passed','معیار ساده گذشت'):t('inspect failure','خطا را بررسی کن')} · ${esc(c.query)}</summary><p>${c.answerable?`${t('Expected evidence retrieved','شاهد مورد انتظار بازیابی شد')}: ${c.retrieval_hit} · ${t('Cited','ارجاع شد')}: ${c.cited_evidence} · ${t('Required wording present','عبارت لازم موجود است')}: ${c.terms}`:t(c.answered?'Unsupported question received a draft.':'The pipeline abstained.','پرسش بدون پشتوانه '+(c.answered?'پیش‌نویس گرفت.':'با خودداری روبه‌رو شد.'))}</p><pre class="workflow-pre" dir="auto">${esc(c.output.text)}</pre><p dir="auto">${esc(c.output.citations.map(p=>`${p.doc_id}@${p.version}:${p.line_start}–${p.line_end}`).join(' · ')||'—')}</p></details>`).join('')}`;
    }
    function read(){state.query=container.querySelector('[data-query]').value;state.tenant=container.querySelector('[data-tenant]').value;state.role=container.querySelector('[data-role]').value;state.method=container.querySelector('[data-method]').value;state.reviewNote=container.querySelector('[data-review-note]')?.value||state.reviewNote||'';}
    function perform(action){try{read();action();persist();render();}catch(error){message=t('Cannot complete this step: ','این مرحله انجام نشد: ')+error.message;render();}}
    function markIndexDirty(){index=null;state.ingested=false;state.resultFresh=false;state.report=null;lastMatches=null;comparison=null;message=t('Source configuration changed. Rebuild the index before continuing.','تنظیمات منبع تغییر کرد؛ پیش از ادامه نمایه را دوباره بساز.');}
    function runEvaluation(split,method=state.method){const report=evaluate(index,data.cases,{split,method,exposed:state.exposed||state.holdoutSeen});if(split==='holdout'){state.holdoutSeen=true;state.exposed=true;}state.counts.evalCases+=report.metrics.cases;state.resultFresh=true;return report;}
    function wire(){
      const one=selector=>container.querySelector(selector),on=(selector,event,fn)=>one(selector)?.addEventListener(event,fn);
      on('[data-document]','change',event=>perform(()=>{if(state.pendingSource&&event.target.value!==state.pendingSource.doc_id)throw new Error(t('Apply or restore the current source edits before changing documents.','پیش از تغییر سند، ویرایش فعلی را اعمال کن یا متن اصلی را برگردان.'));state.selectedDoc=event.target.value;}));
      on('[data-extractor]','change',event=>perform(()=>{state.rowAware=event.target.value==='rows';markIndexDirty();}));
      on('[data-dedupe]','change',event=>perform(()=>{state.dedupe=event.target.checked;markIndexDirty();}));
      on('[data-raw]','input',()=>{state.pendingSource={doc_id:state.selectedDoc,text:one('[data-raw]').value};markIndexDirty();persist();container.querySelectorAll('[data-ingest],[data-search],[data-compare],[data-draft],[data-validate],[data-approve],[data-evaluate],[data-evaluate-compare],[data-save]').forEach(button=>button.disabled=true);one('[data-message]').textContent=t('Source edits are not applied. Apply them, then rebuild the index.','ویرایش منبع اعمال نشده است؛ آن را اعمال و سپس نمایه را بازسازی کن.');});
      on('[data-apply]','click',()=>perform(()=>{state.edits={...state.edits,[state.selectedDoc]:one('[data-raw]').value};state.pendingSource=null;markIndexDirty();}));
      on('[data-reset-source]','click',()=>perform(()=>{const edits={...state.edits};delete edits[state.selectedDoc];state.edits=edits;state.pendingSource=null;markIndexDirty();}));
      on('[data-revoke]','click',()=>perform(()=>{state.revoked=state.revoked.includes(state.selectedDoc)?state.revoked.filter(v=>v!==state.selectedDoc):[...state.revoked,state.selectedDoc];markIndexDirty();}));
      on('[data-ingest]','click',()=>perform(()=>{index=ingest(data,{...packOptions(),revision:state.revision});state.revision=index.revision;state.ingested=true;state.counts.ingest++;state.resultFresh=false;state.report=null;lastMatches=null;comparison=null;message=t('Index replaced. Old pending drafts still require current-source validation.','نمایه جایگزین شد. پیش‌نویس‌های قبلی همچنان به اعتبارسنجی منبع فعلی نیاز دارند.');}));
      for(const key of ['tenant','role','method'])on(`[data-${key}]`,'change',()=>perform(()=>{state.resultFresh=false;state.output=null;state.reviewChecked=false;lastMatches=null;comparison=null;state.report=null;message=t('Configuration changed. Run again to inspect the new result.','تنظیمات عوض شد؛ دوباره اجرا کن تا نتیجهٔ جدید را ببینی.');}));
      on('[data-query]','input',()=>{read();state.resultFresh=false;state.reviewChecked=false;state.output=null;state.report=null;persist();container.querySelectorAll('[data-save],[data-approve],[data-reject],[data-validate],[data-reviewed]').forEach(control=>control.disabled=true);one('[data-message]').textContent=t('Question changed. Run again to create current evidence; earlier text is no longer reviewable.','پرسش تغییر کرد؛ برای شاهد فعلی دوباره اجرا کن. متن قبلی دیگر قابل تأیید نیست.');one('[data-evaluation]').replaceChildren();});
      on('[data-review-note]','input',()=>{read();persist();});
      on('[data-search]','click',()=>perform(()=>{lastMatches=rank(index,state.query,config());comparison=null;state.counts.retrieval++;message=t('Retrieval executed on the current index.','بازیابی روی نمایهٔ فعلی اجرا شد.');}));
      on('[data-compare]','click',()=>perform(()=>{comparison=['keyword','bm25'].map(method=>({method,result:rank(index,state.query,{...config(),method})}));state.counts.retrieval+=2;lastMatches=comparison.find(r=>r.method===state.method).result;message=t('Same question and source index; only the ranking method changed.','پرسش و نمایه یکسان‌اند؛ فقط روش رتبه‌بندی تغییر کرد.');}));
      on('[data-draft]','click',()=>perform(()=>{state.output=draft(index,state.query,config());state.reviewChecked=false;state.reviewNote='';state.counts.retrieval++;state.counts.drafts++;state.resultFresh=true;lastMatches={eligible:state.output.eligible,passages:state.output.passages};message=t('Draft created from actual retrieved passages. Check whether it answers the question.','پیش‌نویس از قطعه‌های واقعاً بازیابی‌شده ساخته شد؛ بررسی کن که به پرسش پاسخ می‌دهد.');}));
      on('[data-reviewed]','change',event=>perform(()=>{state.reviewChecked=event.target.checked;}));
      on('[data-validate]','click',()=>perform(()=>{message=canReview(state.output,index,config())?t('Citation versions, text and scope are current. You must still judge the answer itself.','نسخه، متن و محدودهٔ ارجاع فعلی‌اند؛ هنوز باید خود پاسخ را قضاوت کنی.'):t('Approval is blocked: the draft is no longer pending, its scope differs, or its cited source changed. Create a fresh draft.','تأیید مسدود است: پیش‌نویس دیگر منتظر نیست، محدوده فرق دارد یا منبع تغییر کرده است. پیش‌نویس تازه بساز.');}));
      for(const decision of ['approve','reject'])on(`[data-${decision}]`,'click',()=>perform(()=>{if(!state.reviewNote.trim())throw new Error(t('Write a review reason first.','ابتدا دلیل بازبینی را بنویس.'));if(decision==='approve'&&(!state.reviewChecked||!canReview(state.output,index,config())))throw new Error(t('Current-source and human-review checks are required.','بررسی منبع فعلی و بازبینی انسانی لازم است.'));state.output={...state.output,status:decision==='approve'?'approved':'rejected',review:state.reviewNote};state.counts.reviews++;state.resultFresh=true;message=t('Decision recorded. This lab never sends a customer message.','تصمیم ثبت شد. این آزمایشگاه پیام مشتری ارسال نمی‌کند.');}));
      on('[data-exposed]','change',event=>{state.exposed=state.holdoutSeen||event.target.checked;persist();one('[data-evaluate="holdout"]').disabled=!index||!state.exposed;});
      container.querySelectorAll('[data-evaluate]').forEach(button=>button.addEventListener('click',()=>perform(()=>{state.report=runEvaluation(button.dataset.evaluate);message=t('Evaluation executed; inspect the failed rows before deciding.','ارزیابی اجرا شد؛ پیش از تصمیم، موارد مردود را بررسی کن.');})));
      on('[data-evaluate-compare]','click',()=>perform(()=>{const a=runEvaluation('dev','keyword'),b=runEvaluation('dev','bm25');state.report=state.method==='keyword'?a:b;state.methodComparison={keyword:a.metrics,bm25:b.metrics};message=t('Evidence hit: keyword ','بازیابی شاهد: کلیدواژه ')+pct(a.metrics.evidenceHit)+' → BM25 '+pct(b.metrics.evidenceHit)+t('. Unsupported drafts: ','. پیش‌نویس بی‌پشتوانه: ')+a.metrics.unsupportedDrafts+' → '+b.metrics.unsupportedDrafts;}));
      container.querySelectorAll('[data-sample]').forEach(button=>button.addEventListener('click',()=>perform(()=>{state.query={delivery:'How long does domestic Express delivery take?',persian:'ارسال سريع داخل كشور چند روز كاري طول مي‌كشد؟',unsupported:'What is the live balance of invoice INV-442?'}[button.dataset.sample];state.resultFresh=false;state.reviewChecked=false;state.output=null;state.report=null;lastMatches=null;comparison=null;})));
      on('[data-save]','click',()=>perform(()=>{saved.evidence={kind:'simulation',lab:id,recordedAt:new Date().toISOString(),configuration:{query:state.query,...config(),rowAware:state.rowAware,dedupe:state.dedupe,revoked:state.revoked,editedDocuments:Object.keys(state.edits),sourceEdits:{...state.edits},sourceRevision:state.revision,holdoutExposed:state.holdoutSeen},result:{counts:state.counts,draft:state.output?{query:state.output.query,tenant:state.output.tenant,role:state.output.role,method:state.output.method,sourceRevision:state.output.source_revision,status:state.output.status,text:state.output.text,citations:state.output.citations.map(p=>({id:p.passage_id,path:p.path,firstLine:p.line_start,lastLine:p.line_end})),review:state.output.review}:null,evaluation:state.report?{method:state.report.method,split:state.report.split,metrics:state.report.metrics,gate:state.report.gate,failed:state.report.failed}:null},summary:{en:'Executed a local source-to-review workflow and inspected its evidence; fictional browser simulation.',fa:'جریان محلی منبع تا بازبینی اجرا و شواهد آن بررسی شد؛ شبیه‌سازی مرورگری با دادهٔ ساختگی.'}};context.complete?.();message=t('Saved as simulation evidence. It does not claim a customer deployment.','به‌عنوان شاهد شبیه‌سازی ذخیره شد؛ ادعای استقرار برای مشتری نیست.');}));
    }
    render();
  }
})(typeof window==='undefined'?globalThis:window);
