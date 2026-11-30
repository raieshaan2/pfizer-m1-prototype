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
  {k:'dana', time:'9:30', invite:'Same questions, every day'},
  {k:'sam', time:'11:00', invite:'Help with the tracker'},
  {k:'nina', time:'12:30', invite:'Drowning in call notes'},
  {k:'ravi', time:'2:00', invite:'Our inbox is overflowing'},
  {k:'grace', time:'3:30', invite:'Always chasing missing details'}
];
const OPTIONS = [
  ['AI-automation','AI does the whole task alone, for work fixed rules can\'t handle','<path d="M13 3L4 14h7l-1 7 9-11h-7z"/>'],
  ['AI-augmentation','AI helps people do their own work; people check and decide','<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M18 3.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>'],
  ['AI-decision support','AI analyzes information and flags or recommends; a person decides','<path d="M4 20V11M10 20V5M16 20v-6M2 20h20"/><path d="M19 4v5M19 4l3 1.5-3 1.5"/>'],
  ['AI-content generation','AI drafts new text, summaries or images for people to use','<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'],
  ['AI-workflow optimization','AI sorts and routes work so it reaches the right person faster','<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h7a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h7"/>'],
  ['No AI needed','A formula or fixed-rule tool gives the right answer every time','<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>']
];
const OPT_NOTE = 'Pick the one that fits best; others may also apply.';
const CHECK_ROWS = [
  ['1.','Does this work come up regularly and involve multiple people?',['it happens monthly or more often','multiple people do it or wait on it'],'It could be worth exploring further: look at questions 2 and 3. (If no, it may not be a priority right now.)'],
  ['2.','Do fixed rules decide any part of the work?',['it comes in the same format each time','the same input gives the same result'],'A formula or fixed-rule tool may be enough for that part.'],
  ['3.','Does any part of the work need someone to understand meaning?',['the content varies (free text, rough notes)','someone answers, summarizes or writes from it'],'AI could help with that part: pick how from the options below.'],
  ['4.','Did you answer yes to both 2 and 3?',['some parts follow rules','other parts need understanding'],'A combined approach could be worth exploring.']
];
const CHECK_FOOT = 'If a problem doesn\'t fit these, hold off on AI. A non-AI solution will most likely work better.';
const KEY = {dana:'AI-augmentation', sam:'No AI needed', nina:'AI-content generation', ravi:'AI-workflow optimization', grace:'AI-automation'};
const SAMPLE = {sam:'No AI needed', nina:'AI-content generation', ravi:'AI-automation', grace:'AI-automation'};

const LINES = {
  M1_03_NAR_01:['nar',"Meet Alex. Alex has recently joined the company's Shared AI Service team, the team that leads AI initiatives across the company."],
  M1_03_NAR_02:['nar',"So when colleagues think AI could help, they reach out to Alex's team."],
  M1_03_NAR_03:['nar',"This is Maya, Alex's manager. She has a message."],
  M1_04_MAYA_01:['maya',"Morning, Alex! Quick one. We've got budget for two AI pilots this quarter."],
  M1_04_MAYA_02:['maya',"And you've got five people booked in today, all hoping AI can help."],
  M1_04_MAYA_03:['maya',"Hear them out. By the end of the day, tell me which ideas could really use AI, and how."],
  M1_04_MAYA_04:['maya',"Here's the checklist our team uses."],
  M1_04_MAYA_05:['maya',"First, does this work come up regularly and involve multiple people? If not, it may not be worth the effort yet."],
  M1_04_MAYA_06:['maya',"Second, do fixed rules decide any part of it? Same format, same result every time? Then a formula or fixed-rule tool may be enough for that part."],
  M1_04_MAYA_07:['maya',"Third, does any part need someone to understand meaning? Free text, or questions asked in different ways? That's where AI could help."],
  M1_04_MAYA_08:['maya',"Yes to both two and three? A combined approach could work."],
  M1_04_MAYA_09:['maya',"And if a problem doesn't fit any of these, hold off on AI. A non-AI solution will most likely work better."],
  M1_04_ALEX_01:['alex',"This helps me spot where AI fits. But should we also think about how AI would solve it?"],
  M1_04_MAYA_10:['maya',"Exactly. That's part two."],
  M1_04_MAYA_11:['maya',"There are five ways AI can add value, plus one for when you don't need AI at all. For each idea, pick the one that fits best. I'll drop both in our chat."],
  M1_04_ALEX_02:['alex',"Got it. Check where AI fits, then choose how."],
  M1_04_MAYA_12:['maya',"That's it. Your first call's at nine-thirty. Good luck!"],
  M1_04_ALEX_03:['alex',"Thanks, Maya. Talk later."],
  M1_05_NAR_01:['nar',"Five calls. Two pilots. Let's help Alex decide."],
  M1_06_DANA_01:['dana',"Morning, Alex! How are you?"],
  M1_06_ALEX_01:['alex',"Good, thanks. You?"],
  M1_06_DANA_02:['dana',"Not bad at all. So, here's my problem. My senior keeps getting pulled away to answer the same questions, even though the answers are already in our team guides. Could AI help people find answers in the guides themselves, so my senior only gets the tricky ones?"],
  M1_06_ALEX_02:['alex',"How much of their time does this take?"],
  M1_06_DANA_03:['dana',"Every single day. About fifteen newer colleagues ask, and my senior loses around an hour and a half a day to it."],
  M1_06_ALEX_03:['alex',"What kind of questions come in?"],
  M1_06_DANA_04:['dana',"All sorts, by chat, email or at their desk. “Where's the latest template?” “Which form do I use?” Someone has to work out what they mean, then find the right page."],
  M1_06_ALEX_04:['alex',"Thanks, Dana. I'll get back to you by end of day."],
  M1_06_DANA_05:['dana',"Brilliant, thanks, Alex!"],
  M1_11_NAR_01:['nar',"Five calls done. Time to send Maya the answers."],
  M1_12_MAYA_01:['maya',"Thanks, Alex. I've been through your answers."],
  M1_12_MAYA_DANA:['maya',"Dana's people would still do the work. AI helps them find answers in the guides themselves, and her senior keeps the tricky ones. That's augmentation."],
  M1_12_MAYA_SAM:['maya',"Sam's job follows fixed rules: same template, same sums. A formula gets it right every time; the AI didn't, so the team ended up checking it by hand."],
  M1_12_MAYA_SAM_AUTO:['maya',"AI-automation is for work fixed rules can't handle. Here, fixed rules handle it perfectly."],
  M1_12_MAYA_NINA:['maya',"Every call is different, so no fixed rule can write the notes. AI drafts them from the conversation, and the person who ran the call checks them."],
  M1_12_MAYA_NINA_CLOSE:['maya',"Close. Nina's team still checks the notes, but the main value is the draft itself."],
  M1_12_MAYA_RAVI:['maya',"Ravi's real problem is getting messages to the right person. AI can read the free-text emails and route them, while the standard forms can follow fixed rules."],
  M1_12_MAYA_GRACE:['maya',"By our checklist, this looks like an AI job: AI could read each reply and fill the gaps itself, with spot checks."],
  M1_12_MAYA_ALL:['maya',"Five for five. That's exactly how I'd have called it."],
  M1_12_MAYA_CONF_2:['maya',"You got more right than you thought. Trust the checklist."],
  M1_13_MAYA_01:['maya',"So: four ideas that could use AI, and one that just needs a formula."],
  M1_13_MAYA_02:['maya',"But we've only got budget for two pilots. So we need to be sure each idea solves a real problem."],
  M1_13_ALEX_01:['alex',"Where do we start?"],
  M1_13_MAYA_03:['maya',"Tomorrow, pick one and turn it into a clear problem: who it affects, and how we'd know it's fixed."],
  M1_13_MAYA_04:['maya',"Good work today, Alex."],
  M1_13_NAR_01:['nar',"Alex has spotted the opportunities. Next, framing the problem."],
  M1_14_NAR_01:['nar',"Check first, don't force AI and name how it helps."]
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

/* ------------------------------------------------------------- checklist */
const SHORT_ROWS = [
  ['1.','Comes up regularly and involves several people?',['Monthly or more often','Several people do it or wait on it'],'Worth exploring: check 2 and 3'],
  ['2.','Do fixed rules decide any part?',['Same format each time','Same input, same result'],'A formula or fixed-rule tool may do that part'],
  ['3.','Does any part need someone to understand meaning?',['Content varies (free text, notes)','Someone answers, summarizes or writes from it'],'AI could help with that part'],
  ['4.','Yes to both 2 and 3?',['Some parts follow rules','Other parts need understanding'],'Try a combined approach']
];
const SHORT_FOOT = 'Fits none of these? Hold off on AI; a non-AI fix will likely work better.';
const SHORT_OPTS = ['AI handles the whole task on its own','AI helps; people check and decide','AI flags or recommends; a person decides','AI drafts text, summaries or images','AI routes work to the right person','A formula or fixed rule does the job'];
// Maya's shared screen: concise wording, built to reveal piece by piece
function checklistShare(){
  return `<table class="ck share-ck"><thead><tr><th></th><th>Question</th><th>Yes if</th><th>Suggests</th></tr></thead><tbody>${
    SHORT_ROWS.map((r, i) => `<tr data-r="${i}" class="rv"><td>${r[0]}</td><td class="q">${r[1]}</td><td><ul>${r[2].map((x, j) => `<li class="rv b${j}">${x}</li>`).join('')}</ul></td><td><span class="rv sg">${r[3]}</span></td></tr>`).join('')
  }</tbody></table><div class="ck-foot rv">${SHORT_FOOT}</div>`;
}
function optionShare(){
  return `<div class="opts6 share-opts">${OPTIONS.map((o, i) => `<div class="o6 rv ${i === 5 ? 'noai' : ''}"><div class="t"><span class="ic"><svg viewBox="0 0 24 24">${o[2]}</svg></span>${o[0]}</div><div class="d">${SHORT_OPTS[i]}</div></div>`).join('')}</div>`;
}
function checklistTable(){
  return `<table class="ck"><thead><tr><th></th><th>Question</th><th>Consider it a yes if both apply:</th><th>What a yes suggests</th></tr></thead><tbody>${
    CHECK_ROWS.map((r, i) => `<tr data-r="${i}"><td>${r[0]}</td><td class="q">${r[1]}</td><td><ul>${r[2].map(x => `<li>${x}</li>`).join('')}</ul></td><td>${r[3]}</td></tr>`).join('')
  }</tbody></table><div class="ck-foot">${CHECK_FOOT}</div>`;
}
function optionCards(pick=false){
  return `<div class="opts6">${OPTIONS.map((o, i) => `<div class="o6 ${i === 5 ? 'noai' : ''} ${pick ? 'pick' : ''}" data-o="${o[0]}" ${pick ? 'role="radio" tabindex="0"' : ''}>${pick ? '<span class="radio"></span>' : ''}<div class="t"><span class="ic"><svg viewBox="0 0 24 24">${o[2]}</svg></span>${o[0]}</div><div class="d">${o[1]}</div></div>`).join('')}</div>`;
}
let modalClose = null;
function openChecklist(onClose){
  sfx('CLICK', {vol:.6});
  const m = h(`<div class="modal-bg"><div class="modal" role="dialog" aria-label="Spot the Opportunity checklist">
    <div class="modal-head"><span class="ic">${ICON.list}</span><h3>Spot the Opportunity checklist</h3><button class="ghost x" aria-label="Close">${ICON.x}</button></div>
    <div class="modal-body">${checklistTable()}
      <h4>How could this be solved?</h4>${optionCards()}<div class="note">${OPT_NOTE}</div>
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

/* ---------------- M1.02 Quick recall ---------------- */
{ id:'m102', label:'Quick recall', shell:{course:true, stageStep:1, back:true}, async run(root, ctx){
  const opts = ['A. Which tool we have access to','B. How much time the task takes today','C. Whether the work actually has a problem worth solving','D. Whether it is allowed under our policies'];
  const el = h(`<div class="content fade-in">
    <svg class="recall-art" viewBox="0 0 360 360"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0000C9"/><stop offset="1" stop-color="#00A3E0"/></linearGradient></defs>
      <circle cx="180" cy="180" r="150" fill="#E9EDFF" stroke="none"/><circle cx="180" cy="180" r="104" fill="url(#rg)" stroke="none"/>
      <path d="M150 150a30 30 0 1 1 42 27c-8 4-12 9-12 17v8" stroke="#fff" stroke-width="16" fill="none"/><circle cx="180" cy="232" r="9" fill="#fff" stroke="none"/>
      <circle cx="300" cy="80" r="14" fill="#00A3E0" stroke="none" opacity=".6"/><circle cx="62" cy="282" r="10" fill="#0000C9" stroke="none" opacity=".4"/></svg>
    <div class="kicker">Quick recall</div>
    <div class="h1" style="max-width:880px">When a colleague says, “We should use AI for this,” what do you usually check first?</div>
    <div class="opt-list stagger">${opts.map((o, i) => `<button class="opt" data-l="${'ABCD'[i]}"><span class="radio"></span>${o}</button>`).join('')}</div>
    <div style="margin-top:26px"><button class="btn-primary" id="sub" disabled>Submit</button></div>
  </div>`);
  root.appendChild(el);
  let sel = state.recall;
  const paint = () => $$('.opt', el).forEach(b => b.classList.toggle('sel', b.dataset.l === sel));
  $$('.opt', el).forEach(b => b.onclick = () => { sfx('CLICK', {vol:.6}); sel = b.dataset.l; paint(); $('#sub', el).disabled = false; });
  const showFb = () => {
    $$('.opt', el).forEach(b => b.disabled = true); $('#sub', el).parentElement.remove();
    el.appendChild(h(`<div class="feedback pop-in">${ICON.bulb}<div>There's no wrong answer here. Many people start with the tool. Keep your answer in mind; we'll come back to it later.</div></div>`));
    ctx.unlock();
  };
  $('#sub', el).onclick = () => { sfx('SUBMIT'); state.recall = sel; showFb(); };
  if (sel){ paint(); showFb(); }
}},

/* ---------------- M1.03 Introduction ---------------- */
{ id:'m103', label:'Introduction: meet Alex', shell:{course:true, stageStep:2, back:true, next:'locked'}, revisitOpen:false, async run(root, ctx){
  const el = h(`<div class="scene letterbox"><video class="kb" src="media/video/vid_M1_03_intro.mp4" muted playsinline autoplay></video><div class="vignette"></div><div class="cap-zone"></div>
    <div class="scene-title reveal"><div class="k">Monday · 9:05</div><div class="t">Meet Alex</div></div>
    <div class="call-banner"><div class="av" style="background-image:url(${PEOPLE.maya.av})"></div><div><div class="who">Maya</div><div class="what">Video call</div></div>
      <div class="acts"><span class="round decline">${ICON.hang}</span><button class="round accept" disabled aria-label="Accept">${ICON.phone}</button></div></div></div>`);
  root.appendChild(el);
  capAnchor = $('.cap-zone', el);
  const amb = sfx('AMBIENCE', {loop:true, vol:.5});
  await ctx.wait(600);
  $('.scene-title', el).classList.add('in');
  await ctx.say('M1_03_NAR_01'); await ctx.wait(300);
  $('.scene-title', el).classList.remove('in');
  await ctx.say('M1_03_NAR_02'); await ctx.wait(500);
  // Maya's call arrives as the narrator says "This is Maya", ringing softly under the voice
  let ring = null;
  await ctx.say('M1_03_NAR_03', [[0, () => { $('.call-banner', el).classList.add('in'); ring = sfx('RING', {loop:true, vol:.18}); }]]);
  if (ring) ring.volume = .35;
  const acc = $('.accept', el); acc.disabled = false; acc.classList.add('ready');
  acc.onclick = () => { stopLoops(); sfx('JOIN'); go(idx('m104a')); };
}},

/* ---------------- M1.04a Briefing call ---------------- */
{ id:'m104a', label:'Briefing call with Maya', shell:{app:true, rail:'call', stageStep:2}, async run(root, ctx){
  callView(root, {main:'maya', pill:'Maya · Video call'});
  await ctx.wait(700);
  await ctx.lines(['M1_04_MAYA_01','M1_04_MAYA_02','M1_04_MAYA_03','M1_04_MAYA_04']);
  await ctx.auto();
}},

/* ---------------- M1.04b Checklist walkthrough ---------------- */
{ id:'m104b', label:'Checklist walkthrough', shell:{app:true, rail:'call', stageStep:2}, async run(root, ctx){
  const {m} = callView(root, {main:'maya', pill:'Maya is sharing', self:false});
  const share = h(`<div class="share fade-in" style="padding-right:300px"><div class="share-head"><span class="live">LIVE</span>Maya's screen</div><h2>Spot the Opportunity checklist</h2>${checklistShare()}</div>`);
  m.appendChild(share);
  const mt = h('<div class="minitile"></div>'); mt.appendChild($('.tile', m)); m.appendChild(mt);
  const at = h('<div class="minitile" style="top:169px"></div>'); at.appendChild(tile('alex').el); m.appendChild(at);
  $('.pill', m).style.display = 'none';
  const rows = $$('.ck tbody tr', share), foot = $('.ck-foot', share);
  const focus = i => rows.forEach((r, j) => { r.classList.toggle('hl', j === i); r.classList.toggle('dim', i !== null && j < i); });
  const R = i => ({row: () => { reveal(rows[i]); focus(i); }, b0: () => reveal($('.b0', rows[i])), b1: () => reveal($('.b1', rows[i])), sg: () => reveal($('.sg', rows[i]))});
  if (ctx.revisit) $$('.rv', share).forEach(reveal);
  await ctx.wait(500);
  let r = R(0); await ctx.say('M1_04_MAYA_05', [[0, r.row], ['regularly', r.b0], ['multiple people', r.b1], ['If not', r.sg]]); await ctx.wait(300);
  r = R(1); await ctx.say('M1_04_MAYA_06', [[0, r.row], ['Same format', r.b0], ['same result', r.b1], ['Then a formula', r.sg]]); await ctx.wait(300);
  r = R(2); await ctx.say('M1_04_MAYA_07', [[0, r.row], ['Free text', r.b0], ['or questions', r.b1], ["That's where", r.sg]]); await ctx.wait(300);
  r = R(3); await ctx.say('M1_04_MAYA_08', [[0, r.row], ['Yes to both', r.b0], ['two and three', r.b1], ['A combined', r.sg]]); await ctx.wait(300);
  await ctx.say('M1_04_MAYA_09', [[0, () => { focus(null); reveal(foot); foot.classList.add('hl'); }]]);
  await ctx.wait(400);
  await ctx.auto();
}},

{ id:'m104c', label:'Solution options walkthrough', shell:{app:true, rail:'call', stageStep:2}, async run(root, ctx){
  const {m} = callView(root, {main:'maya', pill:'Maya is sharing', self:false});
  const share = h(`<div class="share" style="padding-right:300px"><div class="share-head"><span class="live">LIVE</span>Maya's screen</div><h2 class="rv">How could this be solved?</h2>${optionShare()}<div class="note rv">${OPT_NOTE}</div></div>`);
  m.appendChild(share);
  const mt = h('<div class="minitile"></div>'); mt.appendChild($('.tile', m)); m.appendChild(mt);
  const at = h('<div class="minitile" style="top:169px"></div>'); at.appendChild(tile('alex').el); m.appendChild(at);
  $('.pill', m).style.display = 'none';
  const cards = $$('.o6', share);
  if (ctx.revisit) $$('.rv', share).forEach(reveal);
  await ctx.wait(500);
  await ctx.say('M1_04_ALEX_01', [['how AI would solve', () => reveal($('h2', share))]]); await ctx.wait(300);
  await ctx.say('M1_04_MAYA_10'); await ctx.wait(300);
  const T = LINES.M1_04_MAYA_11[1], f0 = cueAt(T, 'five ways'), f1 = cueAt(T, 'plus one');
  const cues = cards.slice(0, 5).map((c, i) => [f0 + (f1 - f0) * i / 5, () => reveal(c)]);
  cues.push(['plus one', () => reveal(cards[5])], ['pick the one', () => reveal($('.note', share))]);
  await ctx.say('M1_04_MAYA_11', cues); await ctx.wait(300);
  await ctx.lines(['M1_04_ALEX_02','M1_04_MAYA_12','M1_04_ALEX_03'], 300);
  endCall(m); await ctx.wait(1300);
  await ctx.auto();
}},

{ id:'m104d', label:'Checklist reference', shell:{app:true, rail:'chat', stageStep:2, next:'locked'}, revisitOpen:false, async run(root, ctx){
  const el = h(`<div class="chat"><div class="chat-list"><h4>Chat</h4>
      <div class="cl-item on">${av('maya')}<div><div class="n">Maya</div><div class="p">Checklist and options, as promised</div></div></div>
      ${CALLS.map(c => `<div class="cl-item">${av(c.k)}<div><div class="n">${PEOPLE[c.k].name}</div><div class="p">Meeting: ${c.invite}</div></div></div>`).join('')}
    </div><div class="chat-main"><div class="chat-head">${av('maya')}Maya</div><div class="chat-body"></div></div></div>`);
  root.appendChild(el);
  await ctx.wait(700);
  sfx('MSG');
  const msg = h(`<div class="msg pop-in">${av('maya')}<div class="bubble"><div class="meta">Maya · 9:12</div><div class="t">Checklist and options, as promised</div>
    <button class="card-att pulse"><span class="ic">${ICON.list}</span><span>Spot the Opportunity checklist<small>Questions, solution options and glossary</small></span></button></div></div>`);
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
  callView(root, {main:'dana', pill:'9:30 · Same questions, every day'});
  await ctx.wait(800);
  await ctx.lines(['M1_06_DANA_01','M1_06_ALEX_01','M1_06_DANA_02']);
  await ctx.auto();
}},

/* ---------------- M1.06b Follow-up questions ---------------- */
{ id:'m106b', label:'Call 1 (Dana): follow-up questions', shell:{app:true, rail:'call', stageStep:2}, async run(root, ctx){
  const {v, m} = callView(root, {main:'dana', pill:'9:30 · Same questions, every day'});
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
{ id:'m106c', label:'Call 1 (Dana): solution choice', shell:{app:true, rail:'call', stageStep:2}, revisitOpen:false, async run(root, ctx){
  const el = h(`<div class="content fade-in" style="padding:44px 70px">
    <div class="kicker">Call 1 · Dana</div><div class="h1">How could Dana's problem be solved?</div>
    <div class="sub">Pick the one that fits best. Open the checklist (top right) if you need it.</div>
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
  if (!state.ans.dana) state.ans.dana = 'AI-augmentation';
  const scale = ['Guessing','Fairly sure','Certain'];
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
  send.onclick = () => { sfx('SEND'); go(idx('m112')); };
  if (!ctx.revisit) await ctx.say('M1_11_NAR_01');
}},

/* ---------------- M1.12 Feedback ---------------- */
{ id:'m112', label:'Feedback from Maya', shell:{app:true, rail:'call', stageStep:4, back:false}, async run(root, ctx){
  CALLS.forEach(c => { if (!state.conf[c.k]) state.conf[c.k] = 2; });
  if (!state.ans.dana) state.ans.dana = 'AI-augmentation';
  const res = CALLS.map(c => { const a = state.ans[c.k]; const close = c.k === 'nina' && a === 'AI-augmentation'; return {k:c.k, a, ok: a === KEY[c.k] || close, close}; });
  const el = h(`<div class="fb"><div class="fb-left"><div class="fb-video"></div><div class="fb-list"><h3>Your answers</h3>${
    res.map(r => `<div class="fb-row" data-k="${r.k}">${av(r.k)}<div class="n">${PEOPLE[r.k].name}</div><div class="a">${r.a}</div><span class="mark ${r.ok ? 'ok' : 'no'}">${r.ok ? ICON.check : ICON.cross}</span></div>`).join('')
  }</div></div><div class="fb-right"><div class="fb-empty"><div>${ICON.search.replace('<svg','<svg style="width:46px;height:46px;margin-bottom:10px"')}<br>Maya is going through your answers…</div></div></div></div>`);
  root.appendChild(el);
  const t = tile('maya'); $('.fb-video', el).appendChild(t.el);
  const right = $('.fb-right', el); capAnchor = right;
  sfx('RING', {vol:.6}); await ctx.wait(1300); sfx('JOIN'); await ctx.wait(600);
  const p = ctx.say('M1_12_MAYA_01');
  for (const r of $$('.fb-row', el)){ await ctx.wait(450); r.classList.add('in'); sfx('TICK', {vol:.7}); }
  await p; await ctx.wait(400);
  const cards = [];
  res.forEach(r => {
    if (!r.ok) { const ids = ['M1_12_MAYA_' + r.k.toUpperCase()]; if (r.k === 'sam' && r.a === 'AI-automation') ids.push('M1_12_MAYA_SAM_AUTO'); cards.push({r, ids, title:PEOPLE[r.k].name}); }
    else if (r.close) cards.push({r, ids:['M1_12_MAYA_NINA_CLOSE'], title:'Close', close:true});
  });
  const allRight = res.every(r => r.ok);
  if (allRight) cards.push({all:true, ids:['M1_12_MAYA_ALL']});
  // confidence line: first rule that applies
  const wrongCertain = res.find(r => !r.ok && state.conf[r.k] === 3);
  const rightGuess = res.filter(r => r.ok && state.conf[r.k] === 1).length >= 2;
  const confId = wrongCertain ? 'M1_12_MAYA_CONF_1_' + wrongCertain.k.toUpperCase() : (rightGuess ? 'M1_12_MAYA_CONF_2' : null);
  for (let i = 0; i < cards.length; i++){
    const c = cards[i]; right.innerHTML = '';
    const card = c.all
      ? h(`<div class="fb-card pop-in"><div class="top"><div class="av" style="background-image:url(${PEOPLE.maya.av})"></div><div><div class="n">Five for five</div><div class="s">Maya's view</div></div></div><div class="quote">${sentences(c.ids)}</div><div class="acts"></div></div>`)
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
  const {m} = callView(root, {main:'maya', pill:'Maya · Video call'});
  await ctx.wait(500);
  await ctx.lines(['M1_13_MAYA_01','M1_13_MAYA_02','M1_13_ALEX_01','M1_13_MAYA_03','M1_13_MAYA_04'], 300);
  endCall(m); await ctx.wait(1200);
  setShell({app:true, rail:'calendar', stageStep:4, back:false, next:'locked'});
  tiles = []; capAnchor = null;
  root.innerHTML = '';
  const el = h(`<div class="cal fade-in"><div class="cal-head"><h2>Tuesday</h2><div class="sub">Tomorrow</div></div><div class="slots">
    <div class="slot"><div class="tm">9:00</div><div class="ev empty"></div></div>
    <div class="slot"><div class="tm">10:00</div><div class="ev plain" id="newslot" style="opacity:0">${av('alex')}<div><div class="n">Frame the problem</div><div class="s">Pick one idea and turn it into a clear problem</div></div><div class="right"><span class="tag">Module 2</span></div></div></div>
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
  const T = [[ICON.list,'Check first.','Does it come up regularly and involve multiple people? Do fixed rules decide it, or does it need someone to understand meaning?'],
             [ICON.stop,'Don\'t force AI.','If fixed rules can do it, a formula or fixed-rule tool usually works better.'],
             [ICON.target,'Name how AI helps.','Pick the option that fits best. If you can\'t name how AI helps, it isn\'t an AI opportunity yet.']];
  const el = h(`<div class="tk"><div class="kicker">Module 1 complete</div><div class="h1">Key takeaways</div>
    <div class="tk-cards">${T.map(t => `<div class="tk-card" style="opacity:0"><div class="num">${t[0]}</div><h3>${t[1]}</h3><p>${t[2]}</p></div>`).join('')}</div>
    <div class="tk-line"><span class="icon-btn">${ICON.list}</span>Your checklist stays available for the rest of the course.</div>
    <div class="tk-acts"><button class="btn-sec" id="exit">Exit</button><button class="btn-primary" id="cont">Continue to Module 2</button></div></div>`);
  root.appendChild(el);
  $$('.rail-steps li').forEach(li => { li.classList.remove('on'); li.classList.add('done'); });
  const tk = $$('.tk-card', el), show = c => () => { c.style.opacity = 1; c.classList.add('pop-in'); sfx('TICK', {vol:.5}); };
  const p = ctx.say('M1_14_NAR_01', [['Check first', show(tk[0])], ["don't force", show(tk[1])], ['name how', show(tk[2])]]);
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
