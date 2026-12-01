/* Module 1: Spot the Opportunity · front-end prototype
   One page, a 1600x900 stage scaled to fit. Media lives in ./media. */
(() => {
'use strict';

/* ------------------------------------------------------------------ data */
const PEOPLE = {
  maya:{name:'Maya', av:'media/img/av_maya.jpg'}, alex:{name:'Alex', av:'media/img/av_alex.jpg'},
  dana:{name:'Dana', av:'media/img/av_dana.jpg'}, sam:{name:'Sam', av:'media/img/av_sam.jpg'},
  nina:{name:'Nina', av:'media/img/av_nina.jpg'}, ravi:{name:'Ravi', av:'media/img/av_ravi.jpg'},
  grace:{name:'Grace', av:'media/img/av_grace.jpg'}, nar:{name:'Narrator'}
};
const CALLS = [
  {k:'dana', time:'9:30', invite:'The same questions every day'},
  {k:'sam', time:'11:00', invite:'Help with the tracker'},
  {k:'nina', time:'12:30', invite:'Too many call notes to write'},
  {k:'ravi', time:'2:00', invite:'Too many messages in our inbox'},
  {k:'grace', time:'3:30', invite:'Too many receipts to process'}
];
const OPTIONS = [
  ['AI automation','AI does the whole task on its own. Unusual cases go to a person.','<path d="M13 3L4 14h7l-1 7 9-11h-7z"/>'],
  ['AI augmentation','AI helps people do the task. A person checks the result or makes the decision.','<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M18 3.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>'],
  ['Not a candidate','Not a fit for AI right now. Either the work isn\'t worth fixing, or standard automation can do it without AI.','<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>']
];
const OPT_NOTE = 'The decision chart leads to one of these three answers.';
const CHECK_ROWS = [
  ['1','Is it worth fixing?',['It happens at least monthly','Multiple people do it or wait on it'],'Yes: go to question 2.<br>No: <b>Not a candidate.</b> It isn\'t worth the effort now.'],
  ['2','Can standard automation do it?',['The input comes in the same format each time','Fixed rules give the same output every time'],'Yes: <b>Not a candidate.</b> Standard automation can do it without AI.<br>No: go to question 3.'],
  ['3','Does any part need someone to understand the context and make a decision?',['The content varies (free text, emails, or photos)','Someone has to read it to decide, answer, sort, or write'],'Yes: go to question 4.<br>No: <b>Not a candidate.</b> Standard automation can do it without AI.'],
  ['4','Can AI finish the task on its own?',['The result can be used without a person checking each one','Unusual cases can go to a person'],'Yes: <b>AI automation.</b><br>No: <b>AI augmentation.</b>']
];
const CHECK_FOOT = 'Tip: if some steps follow fixed rules, use non-AI solutions for those steps and AI for the rest.';
const KEY = {dana:'AI augmentation', sam:'Not a candidate', nina:'AI augmentation', ravi:'AI automation', grace:'AI automation'};
const SAMPLE = {sam:'Not a candidate', nina:'AI augmentation', ravi:'AI augmentation', grace:'AI automation'};
// the extra line Maya adds for the most likely wrong choice
const EXTRA = {dana:[['AI automation'],'M1_12_MAYA_DANA_AUTO'], sam:[['AI automation','AI augmentation'],'M1_12_MAYA_SAM_AI'], nina:[['AI automation'],'M1_12_MAYA_NINA_AUTO'], ravi:[['AI augmentation'],'M1_12_MAYA_RAVI_AUG'], grace:[['AI augmentation'],'M1_12_MAYA_GRACE_AUG']};
const LINES = {
  M1_03_NAR_01:['nar',"Meet Alex. Alex has recently joined the company's Shared AI Service team, the team that leads AI initiatives across the company."],
  M1_03_NAR_02:['nar',"So when colleagues think AI could help, they reach out to Alex's team."],
  M1_03_NAR_03:['nar',"Alex has a meeting with Maya, the team's manager, this morning."],
  M1_04_MAYA_01:['maya',"Thanks for joining, Alex. Some good news first: we have budget for two AI pilots this quarter."],
  M1_04_MAYA_02:['maya',"Five colleagues sent us ideas for that budget, so I've booked a call with each of them for you today."],
  M1_04_MAYA_03:['maya',"Hear them out. By the end of the day, tell me which ideas could really use AI, and how."],
  M1_04_MAYA_04:['maya',"Here's the checklist our team uses."],
  M1_04_MAYA_05:['maya',"First: is it worth fixing? Does it happen at least monthly, with multiple people doing it or waiting on it? For example, a report one person updates once a year isn't worth the effort. That's not a candidate."],
  M1_04_MAYA_06:['maya',"Second: can standard automation do it? If the input always comes in the same format, and fixed rules give the same output every time, a formula or workflow tool can do the job. For example, copying details from a standard web form into a spreadsheet. That's not a candidate for AI either."],
  M1_04_MAYA_07:['maya',"Third: does any part need someone to understand the context and make a decision? For example, reading survey comments people write in their own words and picking out the main themes. That's where AI fits. And if some steps follow fixed rules, use standard automation for those steps."],
  M1_04_MAYA_08:['maya',"Fourth: can AI finish the task on its own? For example, AI sorts incoming photos by what they show and sends the unclear ones to a person. Nobody checks every photo. That's AI automation."],
  M1_04_MAYA_09:['maya',"But if a person needs to check every result, like reading an AI-drafted reply to a complaint before it goes out, that's AI augmentation."],
  M1_04_ALEX_01:['alex',"Got it. Three possible answers."],
  M1_04_MAYA_10:['maya',"So there are three possible answers: AI automation, AI augmentation, or not a candidate. I'll send you the checklist in our chat."],
  M1_04_MAYA_12:['maya',"That's it. Your first call's at nine-thirty. Good luck!"],
  M1_04_ALEX_03:['alex',"Thanks, Maya. Talk later."],
  M1_05_NAR_01:['nar',"Five calls. Two pilots. Let's help Alex decide."],
  M1_06_DANA_01:['dana',"Morning, Alex! How are you?"],
  M1_06_ALEX_01:['alex',"Good, thanks. You?"],
  M1_06_DANA_02:['dana',"Not bad at all. So, here's my problem. My senior keeps getting pulled away to answer the same questions, even though the answers are already in our team guides. Could AI help people find answers in the guides themselves, so my senior only gets the tricky ones?"],
  M1_06_ALEX_02:['alex',"How much of their time does this take?"],
  M1_06_DANA_03:['dana',"Every day. About thirty newer colleagues ask questions, and my senior colleague loses about an hour and a half a day."],
  M1_06_ALEX_03:['alex',"What kind of questions come in?"],
  M1_06_DANA_04:['dana',"All sorts, by chat, email or at their desk. “Where's the latest template?” “Which form do I use?” Someone has to work out what they mean, then find the right page."],
  M1_06_ALEX_04:['alex',"Thanks, Dana. I'll get back to you by end of day."],
  M1_06_DANA_05:['dana',"Brilliant, thanks, Alex!"],
  M1_11_NAR_01:['nar',"Five calls done. Time to send Maya the answers."],
  M1_12_MAYA_01:['maya',"Thanks, Alex. I've been through your answers."],
  M1_12_MAYA_DANA:['maya',"Dana's colleagues still do the work. AI helps them find answers in the guides themselves, and her senior colleague keeps the difficult questions. That's AI augmentation."],
  M1_12_MAYA_SAM:['maya',"Sam's job follows fixed rules: same template, same sums. A formula gets it right every time. The AI didn't, so the team had to check the totals with a calculator. That's not a candidate for AI."],
  M1_12_MAYA_NINA:['maya',"Every call is different, so no fixed rule can write the notes. AI drafts them from the conversation, and the person who ran the call checks them. That's AI augmentation."],
  M1_12_MAYA_RAVI:['maya',"Ravi's real problem is getting messages to the right person. AI can read each email and send it to the right person, and anything unclear still goes to someone on the team. A standard tool can handle the forms. That's AI automation."],
  M1_12_MAYA_GRACE:['maya',"Grace's team doesn't need to check every receipt. AI can read each one and submit the expense, a standard tool checks the policy limits, and the unusual ones go to a person. That's AI automation."],
  M1_12_MAYA_DANA_AUTO:['maya',"People still use the answers and decide, so a person stays in charge."],
  M1_12_MAYA_SAM_AI:['maya',"AI is for work that needs understanding. Here, fixed rules handle it perfectly."],
  M1_12_MAYA_NINA_AUTO:['maya',"The notes need a person to check them, so AI can't finish on its own."],
  M1_12_MAYA_RAVI_AUG:['maya',"A person only needs to see the unclear messages, not every one."],
  M1_12_MAYA_GRACE_AUG:['maya',"A person only needs to see the unusual receipts, not every one."],
  M1_12_MAYA_ALL:['maya',"Five for five. That's exactly how I'd have called it."],
  M1_12_MAYA_CONF_2:['maya',"You got more right than you thought. Trust the checklist."],
  M1_13_MAYA_01:['maya',"So: two ideas for AI augmentation, two for AI automation, and one that isn't a candidate."],
  M1_13_MAYA_02:['maya',"But we've only got budget for two pilots. So we need to be sure each idea solves a real problem."],
  M1_13_ALEX_01:['alex',"Where do we start?"],
  M1_13_MAYA_03:['maya',"Tomorrow, pick one and turn it into a clear problem: who it affects, and how we'd know it's fixed."],
  M1_13_MAYA_04:['maya',"Good work today, Alex."],
  M1_13_NAR_01:['nar',"Alex has spotted the opportunities. Next, framing the problem."],
  M1_14_NAR_01:['nar',"Check first, use AI only where it fits, and decide who stays in charge."]
};
['dana','sam','nina','ravi','grace'].forEach(k=>{
  const N = PEOPLE[k].name;
  LINES['M1_12_MAYA_CONF_1_'+k.toUpperCase()] = ['maya',`You were certain about ${N}'s idea. Worth one more look at the checklist.`];
});

/* --------------------------------------------------------------- helpers */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const ICON = {
  check:'<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>',
  cross:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="M9 6l9 6-9 6z" fill="currentColor"/></svg>',
  lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  list:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M8.5 11.5l1.5 1.5 3-3M8.5 16.5l1.5 1.5 3-3M15 12h1.5M15 17h1.5"/></svg>',
  clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  info:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  bulb:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  cam:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="12" height="10" rx="2"/><path d="M15 11l6-3v8l-6-3z"/></svg>',
  hang:'<svg viewBox="0 0 24 24"><path d="M3 14.5c5-4 13-4 18 0l-1.8 2.8-3.7-1v-2.6c-2.3-.7-4.7-.7-7 0v2.6l-3.7 1z" fill="currentColor" stroke="none"/></svg>',
  phone:'<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" fill="currentColor" stroke="none"/></svg>',
  shield:'<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  target:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
  search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  stop:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/></svg>'
};
const av = k => `<div class="av" style="background-image:url(${PEOPLE[k].av})"></div>`;
const words = t => t.split(/\s+/).length;
const FAST = /[?&]fast/.test(location.search) ? 4 : 1; // test mode: plays audio and waits 4x faster
const estimate = t => Math.max(1800, words(t) / 2.7 * 1000 + 400) / FAST;

/* -------------------------------------------------------------- stage fit */
const stage = $('#stage');
let SCALE = 1;
function fit(){ SCALE = Math.min(innerWidth / 1600, innerHeight / 900); stage.style.transform = `scale(${SCALE})`; placeCaptions(); }
addEventListener('resize', fit);

/* ------------------------------------------------------------------ audio */
const SFX = {};
['ZOOM','CLICK','AMBIENCE','RING','JOIN','LEAVE','MSG','GLOW','NOTIFY','SUBMIT','SEND','TICK'].forEach(n => {
  const a = new Audio(`media/sfx/SFX_${n}.mp3`); a.preload = 'auto'; SFX[n] = a;
});
function sfx(n, {loop=false, vol=1} = {}){
  const base = SFX[n]; if (!base) return null;
  const a = loop ? base : base.cloneNode();
  a.loop = loop; a.volume = vol; a.currentTime = 0;
  a.play().catch(()=>{}); if (loop) loops.add(a);
  return a;
}
const loops = new Set();
function stopLoops(){ loops.forEach(a => fadeOut(a, 300)); loops.clear(); }
function fadeOut(a, ms=600){ if (!a) return; const v0 = a.volume, t0 = performance.now();
  const step = t => { const k = Math.min(1, Math.max(0, t - t0) / ms); a.volume = v0 * (1 - k); if (k < 1) requestAnimationFrame(step); else { a.pause(); a.volume = v0; } };
  requestAnimationFrame(step); }
function fadeIn(a, to=1, ms=800){ a.volume = 0; a.play().catch(()=>{}); const t0 = performance.now();
  const step = t => { const k = Math.min(1, Math.max(0, t - t0) / ms); a.volume = to * k; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); }
const music = new Audio('media/music/MUSIC_bed.mp3'); music.loop = true;

/* --------------------------------------------------------------- captions */
const cap = $('#captions'); let capOn = true, capAnchor = null;
function placeCaptions(){
  if (!capAnchor || !capAnchor.isConnected){ cap.style.left = '50%'; cap.style.bottom = '88px'; cap.style.maxWidth = '1040px'; return; }
  const s = stage.getBoundingClientRect(), r = capAnchor.getBoundingClientRect();
  const left = (r.left - s.left + r.width / 2) / SCALE, bottom = (s.bottom - r.bottom) / SCALE + 18;
  cap.style.left = left + 'px'; cap.style.bottom = bottom + 'px'; cap.style.maxWidth = Math.min(980, r.width / SCALE - 80) + 'px';
}
function showCap(who, text){ placeCaptions(); $('.who', cap).textContent = who === 'nar' ? '' : PEOPLE[who].name + ':'; $('.txt', cap).textContent = text; cap.classList.remove('empty'); }
function hideCap(){ cap.classList.add('empty'); }
$('#ccBtn').onclick = () => { capOn = !capOn; $('#ccBtn').classList.toggle('on', capOn); $('#ccBtn').setAttribute('aria-pressed', capOn); cap.classList.toggle('off', !capOn); };

/* ------------------------------------------------------------ call tiles */
const CLIPS = {
  maya:{speak:['vid_maya_speak_a','vid_maya_speak_b'], listen:null},
  dana:{speak:['vid_dana_speak_a'], listen:'vid_dana_listen'},
  alex:{speak:['vid_alex_speak'], listen:'vid_alex_listen'}
};
let tiles = [];
function tile(k, {label=true} = {}){
  const c = CLIPS[k];
  const el = h(`<div class="tile ${c.listen ? '' : 'breath'}"><img src="media/img/${k}_webcam.jpg" alt=""></div>`);
  if (c.listen) el.appendChild(h(`<video class="l" src="media/video/${c.listen}.mp4" muted loop playsinline autoplay></video>`));
  const sp = c.speak.map(n => { const v = h(`<video class="s" src="media/video/${n}.mp4" muted loop playsinline autoplay></video>`); el.appendChild(v); return v; });
  if (label) el.appendChild(h(`<div class="name"><span class="bars"><i></i><i></i><i></i></span>${PEOPLE[k].name}</div>`));
  let turn = 0;
  const api = {k, el, set(on, id){
    if (on && !el.classList.contains('speaking')){
      const v = sp[(id && /0[6-7]|11|DANA|RAVI|02$/.test(id) && sp[1]) ? 1 : (turn++ % sp.length)] || sp[0];
      sp.forEach(x => x.classList.toggle('cur', x === v)); v.currentTime = 0; v.play().catch(()=>{});
    }
    el.classList.toggle('speaking', on);
  }};
  tiles.push(api); return api;
}
function setSpeaker(who, id){ tiles.forEach(t => t.set(t.k === who, id)); }

/* --------------------------------------------------------------- engine */
/* ---------------------------------------------------------------- pause */
let PAUSED = false, pausedAt = 0, pausedTotal = 0, pausedMedia = [];
const clock = () => performance.now() - pausedTotal - (PAUSED ? performance.now() - pausedAt : 0);
function sleep(ms){ return new Promise(res => { const end = clock() + ms; const iv = setInterval(() => { if (clock() >= end){ clearInterval(iv); res(); } }, 40); }); }
function setPaused(p){
  if (p === PAUSED) return;
  PAUSED = p; stage.classList.toggle('paused', p);
  const btn = $('#pauseBtn'); btn.classList.toggle('on', p); btn.setAttribute('aria-label', p ? 'Play' : 'Pause'); btn.title = p ? 'Play (Space)' : 'Pause (Space)';
  if (p){
    pausedAt = performance.now();
    pausedMedia = [...$$('video', stage), curVoice, music, ...loops].filter(m => m && !m.paused);
    pausedMedia.forEach(m => m.pause());
    stage.appendChild(h('<button id="pausedOverlay" aria-label="Resume"><span>' + ICON.play + '</span><b>Paused</b></button>'));
    $('#pausedOverlay').onclick = () => setPaused(false);
  } else {
    pausedTotal += performance.now() - pausedAt;
    pausedMedia.forEach(m => m.play().catch(()=>{})); pausedMedia = [];
    const o = $('#pausedOverlay'); if (o) o.remove();
  }
}
$('#pauseBtn').onclick = () => setPaused(!PAUSED);
document.addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('select,input,textarea') && !$('#coursebar').classList.contains('hidden')){ e.preventDefault(); setPaused(!PAUSED); } });

/* where a phrase falls in a line, as a fraction of its length (TTS pace is close to even) */
function cueAt(text, phrase){
  if (typeof phrase === 'number') return phrase;
  const i = text.indexOf(phrase); if (i < 0) return 0;
  const before = text.slice(0, i).trim().split(/\s+/).filter(Boolean).length, total = text.split(/\s+/).length;
  return Math.max(0, before / total - 0.02);
}
const reveal = el => { if (el){ el.classList.add('shown'); } };

const CANCEL = Symbol('cancel');
let SID = 0, curVoice = null, curResolve = null;
const state = { i:-1, visited:new Set(), recall:null, ans:{dana:null, ...SAMPLE}, conf:{}, iconOn:false };

function makeCtx(screen, revisit){
  const tok = ++SID;
  const ctx = {
    revisit,
    alive: () => tok === SID,
    check(){ if (tok !== SID) throw CANCEL; },
    async wait(ms){ await sleep(ms / FAST); ctx.check(); },
    async say(id, cues=[]){
      ctx.check();
      const [who, text] = LINES[id];
      setSpeaker(who, id); showCap(who, text);
      const list = cues.map(([p, fn]) => ({f: cueAt(text, p), fn, done:false})).sort((a, b) => a.f - b.f);
      const fire = k => list.forEach(c => { if (!c.done && k >= c.f){ c.done = true; try { c.fn(); } catch(e){ console.error(e); } } });
      fire(0);
      await new Promise(res => {
        let done = false, fbStart = null, fbLen = 0;
        const fin = () => { if (done) return; done = true; fire(1); res(); };
        const a = new Audio(`media/voice/${id}.mp3`); a.playbackRate = FAST; curVoice = a; curResolve = fin;
        a.onended = fin;
        const fallback = () => { if (fbStart === null && !done){ fbStart = clock(); fbLen = estimate(text); } };
        a.onerror = fallback;
        a.play().catch(fallback);
        const poll = () => {
          if (done || !ctx.alive()) return;
          let k = 0;
          if (fbStart !== null){ k = (clock() - fbStart) / fbLen; if (k >= 1) return fin(); }
          else if (a.duration) k = a.currentTime / a.duration;
          fire(k); requestAnimationFrame(poll);
        };
        requestAnimationFrame(poll);
      });
      ctx.check(); setSpeaker(null); hideCap();
    },
    async lines(ids, gap=350){ for (const id of ids){ await ctx.say(id); await ctx.wait(gap); } },
    unlock(nudge=true){ if (!ctx.alive()) return; const n = $('#nextBtn'); n.disabled = false; n.classList.toggle('nudge', nudge); },
    async auto(){ ctx.check(); if (revisit) ctx.unlock(); else go(state.i + 1); }
  };
  return ctx;
}

function setShell({app=false, course=true, rail=null, stageStep=0, back=true, next='locked'}){
  $('#topbar').classList.toggle('hidden', !app);
  $('#rail').classList.toggle('hidden', !app);
  $('#coursebar').classList.toggle('hidden', !course);
  const sc = $('#screen'); sc.className = app ? 'in-app' : (course ? 'in-course' : '');
  $$('.rail-item').forEach(r => r.classList.toggle('active', r.dataset.r === rail));
  $$('.rail-steps li').forEach(li => { const s = +li.dataset.s; li.classList.toggle('on', s === stageStep); li.classList.toggle('done', s < stageStep); });
  $('#checklistBtn').classList.toggle('hidden', !state.iconOn);
  const b = $('#backBtn'), n = $('#nextBtn');
  b.classList.toggle('invisible', !back);
  n.classList.toggle('invisible', next === 'hidden');
  n.disabled = next !== 'open'; n.classList.remove('nudge');
}

function go(i){
  if (i < 0 || i >= SCREENS.length) return;
  // stop everything from the previous screen
  setPaused(false);
  SID++; if (curVoice){ curVoice.pause(); curVoice = null; } if (curResolve){ const r = curResolve; curResolve = null; r(); }
  stopLoops(); tiles = []; capAnchor = null; hideCap(); closeModal(); $('#menu').classList.add('hidden');
  const scr = SCREENS[i], revisit = state.visited.has(scr.id);
  state.i = i; state.visited.add(scr.id);
  setShell(scr.shell);
  const root = $('#screen'); root.innerHTML = '';
  const ctx = makeCtx(scr, revisit);
  if (revisit && scr.shell.next === 'locked' && scr.revisitOpen !== false) ctx.unlock(false);
  Promise.resolve().then(() => scr.run(root, ctx)).catch(e => { if (e !== CANCEL) console.error(e); });
}
$('#backBtn').onclick = () => { sfx('CLICK', {vol:.6}); const s = SCREENS[state.i]; go(s.backTo ? idx(s.backTo) : state.i - 1); };
$('#nextBtn').onclick = () => { sfx('CLICK', {vol:.6}); const s = SCREENS[state.i]; go(s.nextTo ? idx(s.nextTo) : state.i + 1); };
const idx = id => SCREENS.findIndex(s => s.id === id);
// Maya's feedback screen (M1.12) is parked for now: Send on M1.11 goes straight to the close. Set to false to bring it back.
const SKIP_FEEDBACK = true;

/* ------------------------------------------------------------- checklist */
// Decision chart (SVG). share=true: groups start hidden and reveal step by step (.s1 to .s5)
function decisionChart(share=false){
  const R = share ? ' rv' : '';
  const Q = [['1. Is it worth fixing?','Monthly or more, multiple people'],['2. Can standard automation do it?','Same input, fixed rules, same output'],['3. Does any part need understanding?','Context varies, decisions needed'],['4. Can AI finish the task on its own?','Unusual cases go to a person']];
  const O = [['Not a candidate','Not worth the effort now','nc'],['Not a candidate','Standard automation, no AI','nc'],['AI automation','Unusual cases go to a person','ai'],['AI augmentation','A person checks or decides','ai']];
  // full layout for the pop-up; compact layout for Maya's shared screen (leaves room for captions)
  const G = share ? 82 : 110, top = share ? 16 : 30;
  const qy = [0,1,2,3].map(k => top + k * G);
  const oy = share ? [qy[0], qy[1] + 2, qy[3] - 18, qy[3] + 64] : [30,143,342,440];
  const tipY = share ? qy[3] + 74 : 476, H = share ? oy[3] + 70 : 520;
  const qb = (k) => `<g class="fc-q"><rect x="40" y="${qy[k]}" width="320" height="56" rx="10"/><text x="200" y="${qy[k]+24}" class="t">${Q[k][0]}</text><text x="200" y="${qy[k]+43}" class="s">${Q[k][1]}</text></g>`;
  const ob = (k) => `<g class="fc-o ${O[k][2]}"><rect x="420" y="${oy[k]}" width="220" height="56" rx="10"/><text x="530" y="${oy[k]+24}" class="t">${O[k][0]}</text><text x="530" y="${oy[k]+43}" class="s">${O[k][1]}</text></g>`;
  const A = 'class="fc-a" marker-end="url(#fcarr)"', lb = (x, y, t, a='start') => `<text x="${x}" y="${y}" class="fc-l" text-anchor="${a}">${t}</text>`;
  const down = k => `<line x1="200" y1="${qy[k]+56}" x2="200" y2="${qy[k+1]-2}" ${A}/>${lb(212, (qy[k]+56+qy[k+1])/2 + 4, k === 1 ? 'No' : 'Yes')}`;
  const right = (k, o, t) => `<line x1="360" y1="${oy[o]+28}" x2="418" y2="${oy[o]+28}" ${A}/>${lb(389, oy[o]+20, t, 'middle')}`;
  return `<svg class="dchart" viewBox="0 0 680 ${H}" role="img" aria-label="Decision chart: four questions, each exit leads to one of three answers">
  <defs><marker id="fcarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M2 1L8 5L2 9" fill="none" stroke="#5A6488" stroke-width="1.6" stroke-linecap="round"/></marker></defs>
  <g class="s1${R}">${qb(0)}<g class="br${R}">${right(0, 0, 'No')}${ob(0)}</g></g>
  <g class="s2${R}">${down(0)}${qb(1)}<g class="br${R}">${right(1, 1, 'Yes')}${ob(1)}</g></g>
  <g class="s3${R}">${down(1)}${qb(2)}<g class="br${R}"><path d="M360 ${qy[2]+28} L392 ${qy[2]+28} L392 ${oy[1]+42} L418 ${oy[1]+42}" fill="none" ${A}/>${lb(374, qy[2]+20, 'No', 'middle')}</g>
    <g class="fc-tip${R}"><rect x="40" y="${tipY}" width="320" height="30" rx="8"/><text x="200" y="${tipY+19}">Tip: fixed-rule steps can use non-AI solutions</text></g></g>
  <g class="s4${R}">${down(2)}${qb(3)}<g class="br${R}"><line x1="360" y1="${oy[2]+28}" x2="418" y2="${oy[2]+28}" ${A}/>${lb(389, oy[2]+20, 'Yes', 'middle')}${ob(2)}</g></g>
  <g class="s5${R}"><path d="M360 ${qy[3]+46} L392 ${qy[3]+46} L392 ${oy[3]+28} L418 ${oy[3]+28}" fill="none" ${A}/>${lb(374, qy[3]+64, 'No', 'middle')}${ob(3)}</g>
</svg>`;
}
function answerCards(cls='', reveal=false, pick=false){
  return `<div class="opts6 ${cls}">${OPTIONS.map(o => `<div class="o6 ${reveal ? 'rv' : ''} ${pick ? 'pick' : ''}" data-o="${o[0]}" ${pick ? 'role="radio" tabindex="0"' : ''}>${pick ? '<span class="radio"></span>' : ''}<div class="t"><span class="ic"><svg viewBox="0 0 24 24">${o[2]}</svg></span>${o[0]}</div><div class="d">${o[1]}</div></div>`).join('')}</div>`;
}
function checklistTable(){
  return `<table class="ck"><thead><tr><th></th><th>Question</th><th>Yes if both apply</th><th>Result</th></tr></thead><tbody>${
    CHECK_ROWS.map((r, i) => `<tr data-r="${i}"><td>${r[0]}</td><td class="q">${r[1]}</td><td><ul>${r[2].map(x => `<li>${x}</li>`).join('')}</ul></td><td>${r[3]}</td></tr>`).join('')
  }</tbody></table><div class="ck-foot">${CHECK_FOOT}</div>`;
}
const optionCards = (pick=false) => answerCards('', false, pick);
let modalClose = null;
function openChecklist(onClose){
  sfx('CLICK', {vol:.6});
  const m = h(`<div class="modal-bg"><div class="modal" role="dialog" aria-label="Spot the Opportunity checklist">
    <div class="modal-head"><span class="ic">${ICON.list}</span><h3>Spot the Opportunity checklist</h3><button class="ghost x" aria-label="Close">${ICON.x}</button></div>
    <div class="modal-body"><p class="intro">Follow the decision chart. Ask the four questions in order. Every path ends in one of three answers.</p>
      <div class="chart-wrap">${decisionChart()}</div>
      <h4>The questions in detail</h4>${checklistTable()}
      <h4>The three possible answers</h4>${optionCards()}<div class="note">${OPT_NOTE}</div>
      <div class="gloss"><div><b>Fixed rule:</b> gives the same result every time. For example: “If the invoice numbers match, mark it paid.”</div><div><b>Standard automation:</b> software that follows fixed rules, without AI.</div></div>
    </div><div class="modal-foot"><button class="btn-primary">Close</button></div></div></div>`);
  $('#modalRoot').appendChild(m);
  modalClose = () => { m.remove(); modalClose = null; onClose && onClose(); };
  $('.x', m).onclick = $('.modal-foot button', m).onclick = () => { sfx('CLICK', {vol:.6}); modalClose(); };
  m.addEventListener('click', e => { if (e.target === m) modalClose(); });
}
function closeModal(){ $('#modalRoot').innerHTML = ''; modalClose = null; }
$('#checklistBtn').onclick = () => {
  const b = $('#checklistBtn');
  if (!modalClose) openChecklist();
  if (b.classList.contains('glowing') && SCREENS[state.i].id !== 'm104d') b.classList.remove('glowing');
};

/* ---------------------------------------------------------- call layout */
function callView(root, {main, pill, self=true, panel=false}){
  const v = h(`<div class="call"><div class="col"><div class="main"><div class="pill"><span class="dot"></span>${pill}<span class="timer">00:00</span></div></div>
    <div class="controls"><span class="c">${ICON.mic}</span><span class="c">${ICON.cam}</span><span class="c hangup">${ICON.hang}</span></div></div></div>`);
  root.appendChild(v);
  const m = $('.main', v); const t = tile(main); m.prepend(t.el);
  if (self){ const sv = h('<div class="selfview"></div>'); sv.appendChild(tile('alex').el); m.appendChild(sv); }
  const t0 = Date.now(), timer = $('.timer', v);
  const iv = setInterval(() => { if (!v.isConnected) return clearInterval(iv); const s = Math.floor((Date.now() - t0) / 1000) + (pill.includes('Maya') ? 0 : 0); timer.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 500);
  capAnchor = m;
  return {v, m};
}
function endCall(m){
  sfx('LEAVE', {vol:.8});
  m.appendChild(h('<div class="fade-in" style="position:absolute;inset:0;z-index:20;background:rgba(5,10,38,.72);display:grid;place-items:center;color:#fff;font-size:22px;font-weight:700">Call ended</div>'));
}

/* ================================================================ SCREENS */
const SCREENS = [

/* ---------------- M1.01 Title ---------------- */
{ id:'m101', label:'Title screen', shell:{course:false}, async run(root, ctx){
  const chips = [['Answer repeat questions',40,64,'#00A3E0'],['Update the tracker',438,58,'#7B61FF'],['Summarize a meeting',26,190,'#16A06A'],['Draft a reply',470,196,'#F2A93B'],['Write call notes',58,318,'#E5487A'],['Route the inbox',428,322,'#0000C9']];
  const content = `<div class="mbar"><i></i><i></i><i></i></div>${chips.map(c => `<div class="chip" style="left:${c[1]}px;top:${c[2]}px"><b style="background:${c[3]}"></b>${c[0]}</div>`).join('')}<div class="ai-core">AI</div>`;
  const el = h(`<div class="title-scr"><div class="grid"></div>
    <div class="orb" style="width:420px;height:420px;left:980px;top:-120px;background:#3B4BFF"></div>
    <div class="orb" style="width:360px;height:360px;left:-80px;top:560px;background:#00A3E0;animation-delay:-5s"></div>
    <div class="logo-slot"><img alt="Pfizer" src="media/img/logo_pfizer.png" onerror="this.remove()"><span>Pfizer AI Academy</span></div>
    <div class="title-copy">
      <div class="kick reveal">Pfizer AI Academy · Module 1</div>
      <h1 class="reveal"><span>Spot the</span><br><span>Opportunity</span></h1>
      <div class="meta reveal">${ICON.clock}<span>About 11 minutes</span></div>
      <button class="btn-primary big reveal" id="startBtn" disabled>Start ${ICON.play.replace('<svg','<svg style="fill:currentColor;stroke:none"')}</button>
    </div>
    <div class="monitor"><div class="mscreen">${content}</div><div class="base"></div></div>
    <div class="handle"></div><div class="lens"><div class="lens-inner">${content}</div></div>
  </div>`);
  root.appendChild(el);
  if (music.paused) fadeIn(music, .55, 1500);
  const lens = $('.lens', el), inner = $('.lens-inner', el), handle = $('.handle', el);
  const OX = 770, OY = 160; // screen origin on the stage
  let R = 100, S = 1.7;
  const place = (cx, cy) => {
    lens.style.width = lens.style.height = 2 * R + 'px';
    lens.style.left = OX + cx - R + 'px'; lens.style.top = OY + cy - R + 'px';
    inner.style.transform = `translate(${R - cx * S}px,${R - cy * S}px) scale(${S})`;
    handle.style.left = OX + cx + R * .7071 - 15 + 'px'; handle.style.top = OY + cy + R * .7071 - 4 + 'px'; handle.style.transform = 'rotate(-45deg)';
  };
  const path = [[-260,560],[120,96],[560,92],[150,340],[560,350],[350,222]];
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const seg = 620;
  await new Promise(res => {
    const t0 = performance.now();
    const step = t => {
      if (!ctx.alive()) return res();
      const e = Math.max(0, t - t0) / seg, k = Math.min(path.length - 2, Math.floor(e)), f = ease(Math.min(1, e - k));
      const [x0, y0] = path[k], [x1, y1] = path[k + 1];
      place(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f);
      if (e < path.length - 1) requestAnimationFrame(step); else res();
    };
    requestAnimationFrame(step);
  });
  ctx.check();
  sfx('ZOOM', {vol:.9});
  await new Promise(res => { const t0 = performance.now(); const step = t => { if (!ctx.alive()) return res(); const k = ease(Math.min(1, Math.max(0, t - t0) / 700)); R = 100 + 40 * k; S = 1.7 + .5 * k; place(350, 222); if (k < 1) requestAnimationFrame(step); else res(); }; requestAnimationFrame(step); });
  ctx.check();
  $$('.ai-core', el).forEach(a => a.classList.add('lit'));
  for (const r of $$('.reveal', el)){ r.classList.add('in'); await ctx.wait(180); }
  const sb = $('#startBtn'); sb.disabled = false; sb.classList.add('pulse');
  sb.onclick = () => { sfx('CLICK'); fadeOut(music, 900); go(1); };
}},

/* ---------------- M1.03 Introduction ---------------- */
{ id:'m103', label:'Introduction: meet Alex', shell:{course:true, stageStep:1, back:true, next:'locked'}, revisitOpen:false, async run(root, ctx){
  const el = h(`<div class="scene letterbox"><video class="kb" src="media/video/vid_M1_03_intro.mp4" muted playsinline autoplay></video><div class="vignette"></div><div class="cap-zone"></div>
    <div class="scene-title reveal"><div class="k">Monday · 9:05</div><div class="t">Meet Alex</div></div>
    <div class="meet-toast"><div class="av" style="background-image:url(${PEOPLE.maya.av})"></div><div class="txt"><div class="who">Maya</div><div class="what">Weekly check-in · Now</div></div>
      <button class="join" disabled>Join</button></div></div>`);
  root.appendChild(el);
  capAnchor = $('.cap-zone', el);
  const amb = sfx('AMBIENCE', {loop:true, vol:.5});
  await ctx.wait(600);
  $('.scene-title', el).classList.add('in');
  await ctx.say('M1_03_NAR_01'); await ctx.wait(300);
  $('.scene-title', el).classList.remove('in');
  await ctx.say('M1_03_NAR_02'); await ctx.wait(500);
  // Maya has scheduled the meeting: a notification slides in at the bottom right; Join pulses once the line ends
  await ctx.say('M1_03_NAR_03', [[0.15, () => { $('.meet-toast', el).classList.add('in'); sfx('NOTIFY', {vol:.7}); }]]);
  const acc = $('.meet-toast .join', el); acc.disabled = false; acc.classList.add('pulse');
  acc.onclick = () => { stopLoops(); sfx('JOIN'); go(idx('m104a')); };
}},

/* ---------------- M1.04a Briefing call ---------------- */
{ id:'m104a', label:'Briefing call with Maya', shell:{app:true, rail:'call', stageStep:1}, async run(root, ctx){
  callView(root, {main:'maya', pill:'Maya · Weekly check-in'});
  await ctx.wait(700);
  await ctx.lines(['M1_04_MAYA_01','M1_04_MAYA_02','M1_04_MAYA_03','M1_04_MAYA_04']);
  await ctx.auto();
}},

/* ---------------- M1.04b Decision chart walkthrough ---------------- */
{ id:'m104b', label:'Decision chart walkthrough', shell:{app:true, rail:'call', stageStep:1}, async run(root, ctx){
  const {m} = callView(root, {main:'maya', pill:'Maya is sharing', self:false});
  const share = h(`<div class="share fade-in" style="padding-right:300px"><div class="share-head"><span class="live">LIVE</span>Maya's screen</div><h2>Spot the Opportunity decision chart</h2><div class="chart-wrap share-chart">${decisionChart(true)}</div></div>`);
  m.appendChild(share);
  const mt = h('<div class="minitile"></div>'); mt.appendChild($('.tile', m)); m.appendChild(mt);
  const at = h('<div class="minitile" style="top:169px"></div>'); at.appendChild(tile('alex').el); m.appendChild(at);
  $('.pill', m).style.display = 'none';
  const step = n => () => { $$('.dchart > g', share).forEach(g => g.classList.remove('hl')); const g = $('.dchart .s' + n, share); reveal(g); g.classList.add('hl'); };
  if (ctx.revisit) $$('.rv', share).forEach(reveal);
  await ctx.wait(500);
  // each question appears as Maya asks it; its exit arrow and answer box fade in when she names the answer
  const br = n => () => reveal($('.dchart .s' + n + ' > .br', share));
  const tip = () => reveal($('.dchart .fc-tip', share));
  const s5 = () => { reveal($('.dchart .s5', share)); };
  await ctx.say('M1_04_MAYA_05', [[0, step(1)], ["That's not a candidate", br(1)]]); await ctx.wait(300);
  await ctx.say('M1_04_MAYA_06', [[0, step(2)], ["That's not a candidate", br(2)]]); await ctx.wait(300);
  await ctx.say('M1_04_MAYA_07', [[0, step(3)], [0.95, br(3)], ['And if some steps', tip]]); await ctx.wait(300);
  await ctx.say('M1_04_MAYA_08', [[0, step(4)], ["That's AI automation", br(4)]]); await ctx.wait(300);
  await ctx.say('M1_04_MAYA_09', [["that's AI augmentation", s5]]); await ctx.wait(300);
  $$('.dchart > g', share).forEach(g => g.classList.remove('hl'));
  await ctx.wait(400);
  await ctx.auto();
}},

{ id:'m104c', label:'Three answers and wrap-up', shell:{app:true, rail:'call', stageStep:1}, async run(root, ctx){
  const {m} = callView(root, {main:'maya', pill:'Maya is sharing', self:false});
  const share = h(`<div class="share" style="padding-right:300px"><div class="share-head"><span class="live">LIVE</span>Maya's screen</div><h2 class="rv">The three possible answers</h2>${answerCards('share-opts', true)}<div class="note rv">${OPT_NOTE}</div></div>`);
  m.appendChild(share);
  const mt = h('<div class="minitile"></div>'); mt.appendChild($('.tile', m)); m.appendChild(mt);
  const at = h('<div class="minitile" style="top:169px"></div>'); at.appendChild(tile('alex').el); m.appendChild(at);
  $('.pill', m).style.display = 'none';
  const cards = $$('.o6', share);
  if (ctx.revisit) $$('.rv', share).forEach(reveal);
  await ctx.wait(400);
  await ctx.say('M1_04_MAYA_10', [[0, () => reveal($('h2', share))], ['AI automation', () => reveal(cards[0])], ['AI augmentation', () => reveal(cards[1])], ['or not a candidate', () => reveal(cards[2])], ["I'll send", () => reveal($('.note', share))]]);
  await ctx.wait(300);
  await ctx.lines(['M1_04_ALEX_01','M1_04_MAYA_12','M1_04_ALEX_03'], 300);
  endCall(m); await ctx.wait(1300);
  await ctx.auto();
}},

{ id:'m104d', label:'Checklist reference', shell:{app:true, rail:'chat', stageStep:1, next:'locked'}, revisitOpen:false, async run(root, ctx){
  const el = h(`<div class="chat"><div class="chat-list"><h4>Chat</h4>
      <div class="cl-item on">${av('maya')}<div><div class="n">Maya</div><div class="p">The checklist, as promised</div></div></div>
      ${CALLS.map(c => `<div class="cl-item">${av(c.k)}<div><div class="n">${PEOPLE[c.k].name}</div><div class="p">Meeting: ${c.invite}</div></div></div>`).join('')}
    </div><div class="chat-main"><div class="chat-head">${av('maya')}Maya</div><div class="chat-body"></div></div></div>`);
  root.appendChild(el);
  await ctx.wait(700);
  sfx('MSG');
  const msg = h(`<div class="msg pop-in">${av('maya')}<div class="bubble"><div class="meta">Maya · 9:12</div><div class="t">The checklist, as promised</div>
    <button class="card-att pulse"><span class="ic">${ICON.list}</span><span>Spot the Opportunity checklist<small>Decision chart, three answers and glossary</small></span></button></div></div>`);
  $('.chat-body', el).appendChild(msg);
  const card = $('.card-att', msg);
  card.onclick = () => { card.classList.remove('pulse'); openChecklist(async () => {
    if (!ctx.alive() || $('.callout', el)) return;
    state.iconOn = true;
    const b = $('#checklistBtn'); b.classList.remove('hidden'); b.classList.add('pop', 'glowing');
    sfx('GLOW');
    const co = h(`<div class="callout pop-in"><p>This checklist stays here for the whole course. Open it any time you need it.</p><button class="btn-primary">Got it</button></div>`);
    el.appendChild(co);
    $('button', co).onclick = () => { sfx('CLICK'); b.classList.remove('glowing', 'pop'); go(idx('m105')); };
  }); };
}},

/* ---------------- M1.05 Calendar hub ---------------- */
{ id:'m105', label:'Calendar hub', shell:{app:true, rail:'calendar', stageStep:2, back:false, next:'hidden'}, async run(root, ctx){
  const el = h(`<div class="cal fade-in"><div class="cal-head"><h2>Monday</h2><div class="sub">Five calls today</div><div class="date">${ICON.clock}9:28</div></div><div class="slots">${
    CALLS.map(c => `<div class="slot"><div class="tm">${c.time}</div><div class="ev locked" data-k="${c.k}">${av(c.k)}<div><div class="n">${PEOPLE[c.k].name}</div><div class="s">${c.invite}</div></div><div class="right"><span class="lk">${ICON.lock}</span></div></div></div>`).join('')
  }</div></div>`);
  root.appendChild(el);
  const evs = $$('.slot', el);
  if (ctx.revisit) evs.forEach(reveal); else evs.forEach(s => s.classList.add('rv'));
  const T5 = LINES.M1_05_NAR_01[1], g = cueAt(T5, 'Two pilots');
  const p = ctx.revisit ? null : ctx.say('M1_05_NAR_01', evs.map((s, i) => [g * i / 5, () => reveal(s)]));
  await ctx.wait(ctx.revisit ? 300 : 1300);
  const d = $('.ev[data-k=dana]', el); d.classList.remove('locked'); d.classList.add('active');
  $('.right', d).innerHTML = '<button class="join">Join</button>'; sfx('NOTIFY');
  const j = $('.join', d);
  j.onclick = () => { sfx('JOIN'); go(idx('m106a')); };
  if (p) await p;
  j.classList.add('pulse');
}},

/* ---------------- M1.06a Dana greeting and pitch ---------------- */
{ id:'m106a', label:'Call 1 (Dana): greeting and pitch', shell:{app:true, rail:'call', stageStep:2}, backTo:'m105', async run(root, ctx){
  callView(root, {main:'dana', pill:'9:30 · ' + CALLS[0].invite});
  await ctx.wait(800);
  await ctx.lines(['M1_06_DANA_01','M1_06_ALEX_01','M1_06_DANA_02']);
  await ctx.auto();
}},

/* ---------------- M1.06b Follow-up questions ---------------- */
{ id:'m106b', label:'Call 1 (Dana): follow-up questions', shell:{app:true, rail:'call', stageStep:2}, async run(root, ctx){
  const {v, m} = callView(root, {main:'dana', pill:'9:30 · ' + CALLS[0].invite});
  const Q = [['How much of their time does this take?','M1_06_ALEX_02','M1_06_DANA_03'],['What kind of questions come in?','M1_06_ALEX_03','M1_06_DANA_04']];
  const panel = h(`<div class="qpanel"><h3>What should Alex ask?</h3><p>Pick a question. You'll hear both.</p>${Q.map((q, i) => `<button class="qbtn" data-i="${i}">${q[0]}<span class="st"><span class="pl">${ICON.play}</span><span class="ck2">${ICON.check}</span></span></button>`).join('')}</div>`);
  v.appendChild(panel); requestAnimationFrame(() => panel.classList.add('in'));
  placeCaptions();
  const heard = new Set(); let busy = false;
  const btns = $$('.qbtn', panel);
  btns.forEach(b => b.onclick = async () => {
    if (busy || heard.has(b.dataset.i) && heard.size < 2) { if (busy) return; }
    if (busy) return; busy = true; sfx('CLICK', {vol:.6});
    btns.forEach(x => x.disabled = true); b.classList.add('playing');
    const q = Q[+b.dataset.i];
    try { await ctx.say(q[1]); await ctx.wait(250); await ctx.say(q[2]); } catch (e) { return; }
    b.classList.remove('playing'); b.classList.add('heard'); heard.add(b.dataset.i); busy = false;
    if (heard.size === 2){
      btns.forEach(x => x.disabled = true);
      await ctx.wait(400); await ctx.lines(['M1_06_ALEX_04','M1_06_DANA_05'], 300);
      endCall(m); ctx.unlock();
    } else btns.forEach(x => x.disabled = false);
  });
  if (ctx.revisit) ctx.unlock(false);
}},

/* ---------------- M1.06c Solution choice ---------------- */
{ id:'m106c', label:'Call 1 (Dana): decision', shell:{app:true, rail:'call', stageStep:2}, revisitOpen:false, async run(root, ctx){
  const el = h(`<div class="content fade-in" style="padding:44px 70px">
    <div class="kicker">Call 1 · Dana</div><div class="h1">What's your answer for Dana's idea?</div>
    <div class="sub">Select the checklist icon if you need the decision chart.</div>
    <div style="margin-top:26px" class="stagger-wrap">${optionCards(true)}</div>
    <div style="display:flex;align-items:center;justify-content:flex-end;gap:18px;margin-top:22px"><span class="saved sub" style="display:none">${ICON.check.replace('<svg','<svg style="width:18px;height:18px;vertical-align:-3px;color:#16A06A;stroke-width:3"')} Answer saved. Maya will review it at the end of the day.</span><button class="btn-primary" id="sub" disabled>Submit</button></div></div>`);
  root.appendChild(el);
  let sel = state.ans.dana, locked = false;
  const cards = $$('.o6', el);
  const paint = () => cards.forEach(c => c.classList.toggle('sel', c.dataset.o === sel));
  cards.forEach(c => c.onclick = () => { if (locked) return; sfx('CLICK', {vol:.6}); sel = c.dataset.o; paint(); $('#sub', el).disabled = false; });
  const lock = () => { locked = true; cards.forEach(c => c.classList.remove('pick')); $('#sub', el).style.display = 'none'; $('.saved', el).style.display = 'inline'; ctx.unlock(); };
  $('#sub', el).onclick = () => { sfx('SUBMIT'); state.ans.dana = sel; lock(); };
  if (state.ans.dana && ctx.revisit){ paint(); lock(); }
}},

/* ---------------- Time-lapse ---------------- */
{ id:'tl', label:'The rest of the day (time-lapse)', shell:{course:true, stageStep:2, back:false}, async run(root, ctx){
  const el = h(`<div class="scene letterbox"><video src="media/video/vid_timelapse.mp4" muted playsinline autoplay></video><div class="vignette"></div>
    <div class="scene-title reveal"><div class="k">Meanwhile</div><div class="t">The rest of Alex's day</div></div>
    <div class="clock"><small>Monday</small><span>9:45 AM</span></div>
    <div class="tl-card pop-in"><h4>Today's calls</h4>${CALLS.map((c, i) => `<div class="ev ${i ? 'locked' : 'done'}" data-k="${c.k}">${av(c.k)}<div><div class="n">${c.time} · ${PEOPLE[c.k].name}</div><div class="s">${c.invite}</div></div><div class="right">${i ? `<span class="lk">${ICON.lock}</span>` : `<span class="tick">${ICON.check}</span>`}</div></div>`).join('')}</div></div>`);
  root.appendChild(el);
  music.currentTime = 0; fadeIn(music, .5, 900); loops.add(music);
  await ctx.wait(300); $('.scene-title', el).classList.add('in');
  const clk = $('.clock span', el), t0 = clock(), dur = 7600;
  const fmt = mins => { let hh = Math.floor(mins / 60), mm = Math.floor(mins % 60); const ap = hh >= 12 ? 'PM' : 'AM'; hh = hh > 12 ? hh - 12 : hh; return `${hh}:${String(mm).padStart(2, '0')} ${ap}`; };
  const tick = () => { if (!ctx.alive()) return; const k = Math.min(1, Math.max(0, clock() - t0) / dur); clk.textContent = fmt(585 + (1000 - 585) * k - ((585 + (1000 - 585) * k) % 5)); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  for (const k of ['sam','nina','ravi','grace']){
    await ctx.wait(1600);
    const e = $(`.ev[data-k=${k}]`, el); e.classList.remove('locked'); e.classList.add('done'); $('.right', e).innerHTML = `<span class="tick pop-in">${ICON.check}</span>`; sfx('TICK');
  }
  await ctx.wait(1400);
  await ctx.auto();
}},

/* ---------------- M1.11 End-of-day review ---------------- */
{ id:'m111', label:'End-of-day review', shell:{app:true, rail:'chat', stageStep:3, back:false, next:'hidden'}, async run(root, ctx){
  if (!state.ans.dana) state.ans.dana = 'AI augmentation';
  const scale = ['Not sure','Fairly sure','Certain'];
  const el = h(`<div class="review fade-in"><div class="kicker">End of day</div><div class="h1" style="margin-bottom:6px">Send your answers to Maya</div>
    <div class="sub">Check your answers before sending. You can change any answer from its dropdown. Then set how confident you are in each one.</div>
    <div class="rv-table stagger"><div class="rv-row head"><div>Call</div><div>Your answer</div><div>Confidence</div></div>${
      CALLS.map(c => `<div class="rv-row" data-k="${c.k}"><div class="rv-who">${av(c.k)}<div><div class="n">${PEOPLE[c.k].name}</div><div class="s">${c.invite}</div></div></div>
        <select aria-label="${PEOPLE[c.k].name}'s answer">${OPTIONS.map(o => `<option ${state.ans[c.k] === o[0] ? 'selected' : ''}>${o[0]}</option>`).join('')}</select>
        <div class="slider" role="radiogroup" aria-label="Confidence"><div class="track"></div><div class="fill"></div><div class="stops">${scale.map((s, i) => `<div class="stop" data-v="${i + 1}">${s}</div>`).join('')}</div></div></div>`).join('')
    }</div>
    <div class="rv-foot"><span class="tag">${ICON.info.replace('<svg','<svg style="width:16px;height:16px"')}Prototype: calls 2–5 show sample answers</span><button class="btn-primary" id="send" disabled>Send to Maya</button></div></div>`);
  root.appendChild(el);
  const send = $('#send', el);
  const ready = () => { send.disabled = CALLS.some(c => !state.conf[c.k]); send.classList.toggle('pulse', !send.disabled); };
  $$('.rv-row[data-k]', el).forEach(r => {
    const k = r.dataset.k, sl = $('.slider', r), fill = $('.fill', r);
    const paint = () => { const v = state.conf[k]; $$('.stop', sl).forEach(s => s.classList.toggle('on', +s.dataset.v === v)); sl.classList.toggle('set', !!v); fill.style.width = v ? `calc((100% - 120px) * ${(v - 1) / 2})` : 0; };
    $$('.stop', sl).forEach(s => s.onclick = () => { sfx('CLICK', {vol:.5}); state.conf[k] = +s.dataset.v; paint(); ready(); });
    $('select', r).onchange = e => { sfx('CLICK', {vol:.5}); state.ans[k] = e.target.value; };
    paint();
  });
  ready();
  send.onclick = () => { sfx('SEND'); go(idx(SKIP_FEEDBACK ? 'm113' : 'm112')); };
  if (!ctx.revisit) await ctx.say('M1_11_NAR_01');
}},

/* ---------------- M1.12 Feedback ---------------- */
{ id:'m112', label:'Feedback from Maya', shell:{app:true, rail:'call', stageStep:4, back:false}, async run(root, ctx){
  CALLS.forEach(c => { if (!state.conf[c.k]) state.conf[c.k] = 2; });
  if (!state.ans.dana) state.ans.dana = 'AI augmentation';
  const res = CALLS.map(c => { const a = state.ans[c.k]; return {k:c.k, a, ok: a === KEY[c.k]}; });
  const el = h(`<div class="fb"><div class="fb-left"><div class="fb-video"></div><div class="fb-list"><h3>Your answers</h3>${
    res.map(r => `<div class="fb-row" data-k="${r.k}">${av(r.k)}<div class="n">${PEOPLE[r.k].name}</div><div class="a">${r.a}</div><span class="mark ${r.ok ? 'ok' : 'no'}">${r.ok ? ICON.check : ICON.cross}</span></div>`).join('')
  }</div></div><div class="fb-right"><div class="fb-empty"><div>${ICON.search.replace('<svg','<svg style="width:46px;height:46px;margin-bottom:10px"')}<br>Maya is going through your answers…</div></div></div></div>`);
  root.appendChild(el);
  const t = tile('maya'); $('.fb-video', el).appendChild(t.el);
  const right = $('.fb-right', el); capAnchor = right;
  sfx('NOTIFY', {vol:.7}); await ctx.wait(1300); sfx('JOIN'); await ctx.wait(600);
  const p = ctx.say('M1_12_MAYA_01');
  for (const r of $$('.fb-row', el)){ await ctx.wait(450); r.classList.add('in'); sfx('TICK', {vol:.7}); }
  await p; await ctx.wait(400);
  const cards = [];
  res.forEach(r => {
    if (!r.ok) { const ids = ['M1_12_MAYA_' + r.k.toUpperCase()]; const e = EXTRA[r.k]; if (e && e[0].includes(r.a)) ids.push(e[1]); cards.push({r, ids, title:PEOPLE[r.k].name}); }
  });
  const allRight = res.every(r => r.ok);
  if (allRight) cards.push({all:true, ids:['M1_12_MAYA_ALL']});
  // confidence line: first rule that applies
  const wrongCertain = res.find(r => !r.ok && state.conf[r.k] === 3);
  const rightGuess = res.filter(r => r.ok && state.conf[r.k] === 1).length >= 2; // "Not sure"
  const confId = wrongCertain ? 'M1_12_MAYA_CONF_1_' + wrongCertain.k.toUpperCase() : (rightGuess ? 'M1_12_MAYA_CONF_2' : null);
  for (let i = 0; i < cards.length; i++){
    const c = cards[i]; right.innerHTML = '';
    const card = c.all
      ? h(`<div class="fb-card pop-in"><div class="top"><div class="av" style="background-image:url(${PEOPLE.maya.av})"></div><div><div class="n">All five right</div><div class="s">Maya's view</div></div></div><div class="quote">${sentences(c.ids)}</div><div class="acts"></div></div>`)
      : h(`<div class="fb-card pop-in"><div class="top">${av(c.r.k)}<div><div class="n">${c.title}</div><div class="s">${c.close ? PEOPLE.nina.name + ' · ' : ''}${CALLS.find(x => x.k === c.r.k).invite}</div></div></div>
        <div class="cmp ${c.close ? 'close' : ''}"><div class="yours"><label>Your answer:</label><b>${c.r.a}</b></div><div class="mayas"><label>Maya's view:</label><b>${KEY[c.r.k]}</b></div></div>
        <div class="quote">${sentences(c.ids)}</div><div class="acts"></div></div>`);
    right.appendChild(card); capAnchor = right;
    for (const id of c.ids){
      const spans = $$(`.quote [data-id="${id}"]`, card);
      await ctx.say(id, spans.map(sp => [sp.textContent.trim(), () => reveal(sp)])); await ctx.wait(250);
    }
    if (i < cards.length - 1){
      const nb = h('<button class="btn-primary pulse">Next feedback</button>'); $('.acts', card).appendChild(nb);
      await new Promise(r => nb.onclick = () => { sfx('CLICK', {vol:.6}); r(); }); ctx.check();
    }
  }
  if (!cards.length) right.innerHTML = '';
  if (confId){
    const host = $('.fb-card', right) || right;
    const line = h(`<div class="conf-line pop-in">${ICON.target}<span>${LINES[confId][1]}</span></div>`);
    const acts = $('.acts', host); acts ? host.insertBefore(line, acts) : host.appendChild(line);
    await ctx.wait(200); await ctx.say(confId);
  }
  ctx.unlock();
}},

/* ---------------- M1.13 Close ---------------- */
{ id:'m113', label:'Close and link to Module 2', shell:{app:true, rail:'call', stageStep:4, back:false}, async run(root, ctx){
  const {m} = callView(root, {main:'maya', pill:'Maya · End-of-day check-in'});
  await ctx.wait(500);
  await ctx.lines(['M1_13_MAYA_01','M1_13_MAYA_02','M1_13_ALEX_01','M1_13_MAYA_03','M1_13_MAYA_04'], 300);
  endCall(m); await ctx.wait(1200);
  setShell({app:true, rail:'calendar', stageStep:4, back:false, next:'locked'});
  tiles = []; capAnchor = null;
  root.innerHTML = '';
  const el = h(`<div class="cal fade-in"><div class="cal-head"><h2>Tuesday</h2><div class="sub">Tomorrow</div></div><div class="slots">
    <div class="slot"><div class="tm">9:00</div><div class="ev empty"></div></div>
    <div class="slot"><div class="tm">10:00</div><div class="ev plain" id="newslot" style="opacity:0">${av('alex')}<div><div class="n">Frame the problem</div><div class="s">Pick one idea and write a clear problem statement</div></div><div class="right"><span class="tag">Module 2</span></div></div></div>
    <div class="slot"><div class="tm">11:00</div><div class="ev empty"></div></div><div class="slot"><div class="tm">12:00</div><div class="ev empty"></div></div><div class="slot"><div class="tm">1:00</div><div class="ev empty"></div></div></div></div>`);
  root.appendChild(el);
  await ctx.wait(800);
  const ns = $('#newslot', el); ns.style.opacity = 1; ns.classList.add('pop-in', 'new'); sfx('NOTIFY');
  await ctx.wait(500);
  await ctx.say('M1_13_NAR_01');
  ctx.unlock();
}},

/* ---------------- M1.14 Key takeaways ---------------- */
{ id:'m114', label:'Key takeaways', shell:{course:true, stageStep:5, back:true, next:'hidden'}, async run(root, ctx){
  const T = [[ICON.list,'Check first','Is it worth fixing? Can standard automation do it? If so, it\'s not a candidate for AI.'],
             [ICON.stop,'Use AI only where it fits','AI fits when part of the work needs someone to understand the context and make a decision.'],
             [ICON.target,'Decide who stays in charge','If AI can finish on its own and unusual cases go to a person, it\'s AI automation. If a person checks or decides, it\'s AI augmentation.']];
  const el = h(`<div class="tk"><div class="kicker">Module 1 complete</div><div class="h1">Key takeaways</div>
    <div class="tk-cards">${T.map(t => `<div class="tk-card" style="opacity:0"><div class="num">${t[0]}</div><h3>${t[1]}</h3><p>${t[2]}</p></div>`).join('')}</div>
    <div class="tk-line"><span class="icon-btn">${ICON.list}</span>Your checklist stays available for the rest of the course.</div>
    <div class="tk-acts"><button class="btn-sec" id="exit">Exit</button><button class="btn-primary" id="cont">Continue to Module 2</button></div></div>`);
  root.appendChild(el);
  $$('.rail-steps li').forEach(li => { li.classList.remove('on'); li.classList.add('done'); });
  const tk = $$('.tk-card', el), show = c => () => { c.style.opacity = 1; c.classList.add('pop-in'); sfx('TICK', {vol:.5}); };
  const p = ctx.say('M1_14_NAR_01', [['Check first', show(tk[0])], ['use AI only', show(tk[1])], ['decide who', show(tk[2])]]);
  $('#cont', el).onclick = () => { sfx('CLICK'); toast('Module 2: Frame the problem is coming soon.'); };
  $('#exit', el).onclick = () => { sfx('CLICK'); endScreen(); };
  await p;
}}
];

/* ------------------------------------------------------------ extras */
function sentences(ids){ return ids.map(id => LINES[id][1].match(/[^.!?]+[.!?]+["”]?\s*/g).map(s => `<span class="rv" data-id="${id}">${s}</span>`).join('')).join(' '); }
function toast(t){ const e = h(`<div class="toast">${t}</div>`); stage.appendChild(e); setTimeout(() => e.remove(), 2600); }
function endScreen(){
  SID++; stopLoops();
  const e = h(`<div class="end"><div><div class="launch-kicker">Pfizer AI Academy</div><h2>Thanks for exploring Module 1</h2><p>This prototype shows the look, feel and flow of the full module.</p><button class="btn-primary big">Replay from the start</button></div></div>`);
  stage.appendChild(e);
  $('button', e).onclick = () => { e.remove(); Object.assign(state, {visited:new Set(), recall:null, ans:{dana:null, ...SAMPLE}, conf:{}, iconOn:false}); go(0); };
}
// scene menu (for demos)
const menu = $('#menu');
menu.innerHTML = '<div class="mh">Jump to a screen</div>' + SCREENS.map((s, i) => `<button class="mi" data-i="${i}"><b>${s.id === 'tl' ? 'Time-lapse' : 'M1.' + s.id.slice(2)}</b>${s.label}</button>`).join('');
$('#menuBtn').onclick = e => { e.stopPropagation(); menu.classList.toggle('hidden'); };
menu.onclick = e => { const b = e.target.closest('.mi'); if (!b) return; const i = +b.dataset.i; if (i > idx('m104d')) state.iconOn = true; go(i); };
document.addEventListener('click', e => { if (!menu.contains(e.target) && e.target !== $('#menuBtn')) menu.classList.add('hidden'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modalClose) modalClose(); });

/* ------------------------------------------------------------ boot */
fit();
$('#beginBtn').onclick = () => {
  Object.values(SFX).forEach(a => { a.load(); });
  $('#launch').classList.add('gone'); setTimeout(() => $('#launch').remove(), 700);
  go(0);
};
window.__proto = {go, state, SCREENS, current: () => SCREENS[state.i] && SCREENS[state.i].id};
})();
