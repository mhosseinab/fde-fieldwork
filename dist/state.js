(function (root) {
  'use strict';
  const defaults = () => ({
    version: 1, lang: 'en', theme: 'light', track: 'experienced',
    completed: {}, answers: {}, practice: {}, checks: {}, bookmarks: [],
    labState: {}, labsDone: {}, notebook: {}, caseAsked: [], casePerson: 'maya',
    reviewed: {}, diagnostic: {}, lastLesson: null,
    interview: {case: 'support', notes: '', remaining: 2700, running: false, deadline: null, checks: []}
  });
  const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const requireValue = condition => { if (!condition) throw new Error('Invalid course backup'); };
  const text = v => typeof v === 'string' && v.length <= 150000;
  const integer = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
  const map = (raw, key) => {
    if (raw[key] === undefined) return {};
    requireValue(isMap(raw[key]));
    return raw[key];
  };
  const list = (raw, key) => {
    if (raw[key] === undefined) return [];
    requireValue(Array.isArray(raw[key]) && raw[key].length <= 1000);
    return raw[key];
  };
  function plainJSON(value, depth = 0) {
    requireValue(depth < 18);
    if (value === null || typeof value === 'boolean') return value;
    if (typeof value === 'number') { requireValue(Number.isFinite(value)); return value; }
    if (typeof value === 'string') { requireValue(text(value)); return value; }
    if (Array.isArray(value)) { requireValue(value.length <= 2000); return value.map(v => plainJSON(v, depth + 1)); }
    requireValue(isMap(value));
    const result = {};
    for (const [k,v] of Object.entries(value)) {
      requireValue(!['__proto__','constructor','prototype'].includes(k));
      result[k] = plainJSON(v, depth + 1);
    }
    return result;
  }
  function validate(raw, context) {
    requireValue(isMap(raw) && raw.version === 1);
    const s = defaults(), lessonMap = Object.fromEntries(context.lessons.map(l => [l.id,l]));
    const extras = context.extras, labIds = ['integration','retrieval','evaluation','economics','value','deployment','incident'];
    const stringMaps = ['practice'];
    for (const k of stringMaps) for (const [id,v] of Object.entries(map(raw,k))) {
      if (!lessonMap[id]) continue;
      requireValue(text(v)); s[k][id] = v;
    }
    for (const [id,v] of Object.entries(map(raw,'completed'))) {
      if (!lessonMap[id]) continue;
      requireValue(typeof v === 'boolean' || (typeof v === 'string' && v.length <= 64 && Number.isFinite(Date.parse(v))));
      if (v) s.completed[id] = v;
    }
    for (const key of ['answers','diagnostic']) for (const [id,v] of Object.entries(map(raw,key))) {
      const lesson=lessonMap[id]; if(!lesson)continue;
      requireValue(isMap(v) && integer(v.index,0,lesson.exercise.options.length-1) && typeof v.correct === 'boolean');
      const entry={index:v.index,correct:v.correct};
      if(key==='answers'){
        requireValue(v.attempts===undefined || integer(v.attempts,0,100000));
        requireValue(v.missed===undefined || typeof v.missed==='boolean');
        entry.attempts=v.attempts||0; entry.missed=!!v.missed;
      }
      s[key][id]=entry;
    }
    for(const [id,v] of Object.entries(map(raw,'checks'))){
      const lesson=lessonMap[id];if(!lesson)continue;
      requireValue(Array.isArray(v)&&v.every(i=>integer(i,0,lesson.practice.checklist.length-1)));
      s.checks[id]=[...new Set(v)];
    }
    for(const [id,v] of Object.entries(map(raw,'reviewed'))){
      if(!lessonMap[id])continue;
      requireValue(isMap(v)&&typeof v.known==='boolean'&&typeof v.at==='string'&&v.at.length<64);
      s.reviewed[id]={known:v.known,at:v.at};
    }
    const notebookKeys=new Set(extras.templates.flatMap(tp=>tp.fields.map(f=>tp.id+'__'+f.id)).concat(['capstone__links']));
    for(const [key,v] of Object.entries(map(raw,'notebook'))){
      if(key==='capstoneChecks'){
        requireValue(Array.isArray(v)&&v.every(i=>integer(i,0,extras.capstone.length-1)));
        s.notebook[key]=[...new Set(v)];
      }else if(notebookKeys.has(key)){requireValue(text(v));s.notebook[key]=v;}
    }
    for(const [id,v] of Object.entries(map(raw,'labsDone'))){
      if(!labIds.includes(id))continue;
      requireValue(typeof v==='boolean');s.labsDone[id]=v;
    }
    const enums={key:['none','event_id','timestamp'],account:['northstar','bluebird'],team:['support','billing'],version:['baseline','guarded']};
    const bools=['transaction','versionGuard','retry','failure','ran','touched'];
    const numbers=['topK','cutoff','daily','input','output','inputPrice','outputPrice','cachedPrice','cache','budget','retrievalMs','modelMs','integrationMs','volume','eligiblePct','adoptionPct','baselineMeanMinutes','assistedMeanMinutes','reworkPct','reworkMinutes','maintenanceHours','hourlyValue','weeklyCashCost','buildHours','setupCash','avoidableCashPerHour'];
    for(const [id,v] of Object.entries(map(raw,'labState'))){
      if(!labIds.includes(id))continue;requireValue(isMap(v));
      const copy=plainJSON(v);
      for(const [key,value] of Object.entries(copy)){
        if(enums[key])requireValue(enums[key].includes(value));
        if(bools.includes(key))requireValue(typeof value==='boolean');
        if(numbers.includes(key))requireValue(typeof value==='number'&&Number.isFinite(value)&&value>=0);
        if(['eligiblePct','adoptionPct','reworkPct'].includes(key))requireValue(value<=100);
        if(key==='query')requireValue(typeof value==='string'&&value.length<=500);
      }
      if(copy.evidence){
        const e=copy.evidence;
        requireValue(isMap(e)&&e.kind==='simulation'&&e.lab===id&&typeof e.recordedAt==='string'&&Number.isFinite(Date.parse(e.recordedAt))&&isMap(e.configuration)&&isMap(e.result));
        requireValue(typeof e.summary==='string'||(isMap(e.summary)&&typeof e.summary.en==='string'&&typeof e.summary.fa==='string'));
      }
      if(copy.review!==undefined){
        const r=copy.review;requireValue(isMap(r));
        for(const key of ['prediction','reasoning','transfer','reviewer'])if(r[key]!==undefined)requireValue(text(r[key])&&r[key].length<=(key==='reviewer'?200:10000));
        if(r.reviewMode!==undefined)requireValue(['self','peer'].includes(r.reviewMode));
        if(r.revealed!==undefined)requireValue(typeof r.revealed==='boolean');
        for(const key of ['reviewedAt','evidenceRecordedAt'])if(r[key]!==undefined&&r[key]!==null)requireValue(typeof r[key]==='string'&&r[key].length<64&&Number.isFinite(Date.parse(r[key])));
        if(r.ratings!==undefined){
          requireValue(isMap(r.ratings));
          for(const rating of Object.values(r.ratings))requireValue(isMap(rating)&&['','weak','adequate','strong'].includes(rating.level)&&text(rating.evidence)&&rating.evidence.length<=5000);
        }
        if(r.reviewedAt&&r.evidenceRecordedAt!==copy.evidence?.recordedAt)r.reviewedAt=null;
      }
      s.labState[id]=copy;
    }
    s.bookmarks=[...new Set(list(raw,'bookmarks').filter(id=>typeof id==='string'&&lessonMap[id]))];
    const questionIds=new Set(extras.people.flatMap(p=>p.questions.map(q=>q.id)));
    s.caseAsked=[...new Set(list(raw,'caseAsked').filter(id=>questionIds.has(id)))];
    if(extras.people.some(p=>p.id===raw.casePerson))s.casePerson=raw.casePerson;
    if(lessonMap[raw.lastLesson])s.lastLesson=raw.lastLesson;
    if(['en','fa'].includes(raw.lang))s.lang=raw.lang;
    if(['light','dark'].includes(raw.theme))s.theme=raw.theme;
    if(['experienced','full'].includes(raw.track))s.track=raw.track;
    if(raw.interview!==undefined){
      const v=raw.interview;requireValue(isMap(v));
      if(['support','studio','logistics'].includes(v.case))s.interview.case=v.case;
      if(v.notes!==undefined){requireValue(text(v.notes));s.interview.notes=v.notes;}
      if(v.remaining!==undefined){requireValue(typeof v.remaining==='number'&&Number.isFinite(v.remaining));s.interview.remaining=Math.round(Math.max(0,Math.min(2700,v.remaining)));}
      if(v.checks!==undefined){requireValue(Array.isArray(v.checks)&&v.checks.every(i=>integer(i,0,5)));s.interview.checks=[...new Set(v.checks)];}
      const validDeadline=typeof v.deadline==='number'&&Number.isFinite(v.deadline)&&v.deadline>0;
      if(v.running===true&&validDeadline){
        const remaining=Math.max(0,Math.min(2700,Math.ceil((v.deadline-Date.now())/1000)));
        s.interview.remaining=remaining;s.interview.running=remaining>0;
        s.interview.deadline=remaining>0?Date.now()+remaining*1000:null;
      }
    }
    return s;
  }
  const api={defaults,validate};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.FDEState=api;
})(typeof window==='undefined'?{}:window);
