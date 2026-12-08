/* ArifsLoop ভিডিও প্যানেল — এই ফাইল এডিট করার দরকার নেই */
/* ---- data unpacking (see enc.py): base64 -> XOR keystream -> raw inflate -> JSON ---- */
var unpack=(function(){
  function Tree(){this.t=new Uint16Array(16);this.s=new Uint16Array(288)}
  var LT=new Tree(),DT=new Tree(),LB=new Uint8Array(30),LS=new Uint16Array(30),DB=new Uint8Array(30),DS=new Uint16Array(30),
      CLO=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],CT=new Tree(),LEN=new Uint8Array(320),OFF=new Uint16Array(16);
  function base(b,s,d,f){var i,x;for(i=0;i<d;i++)b[i]=0;for(i=0;i<30-d;i++)b[i+d]=(i/d)|0;for(x=f,i=0;i<30;i++){s[i]=x;x+=1<<b[i]}}
  function build(t,l,o,n){var i,x;for(i=0;i<16;i++)t.t[i]=0;for(i=0;i<n;i++)t.t[l[o+i]]++;t.t[0]=0;for(x=0,i=0;i<16;i++){OFF[i]=x;x+=t.t[i]}for(i=0;i<n;i++)if(l[o+i])t.s[OFF[l[o+i]]++]=i}
  base(LB,LS,4,3);base(DB,DS,2,1);LB[28]=0;LS[28]=258;
  (function(){var i;for(i=0;i<7;i++)LT.t[i]=0;LT.t[7]=24;LT.t[8]=152;LT.t[9]=112;for(i=0;i<24;i++)LT.s[i]=256+i;for(i=0;i<144;i++)LT.s[24+i]=i;for(i=0;i<8;i++)LT.s[168+i]=280+i;for(i=0;i<112;i++)LT.s[176+i]=144+i;for(i=0;i<5;i++)DT.t[i]=0;DT.t[5]=32;for(i=0;i<32;i++)DT.s[i]=i})();
  function inflate(src,size){
    var out=new Uint8Array(size),op=0,ip=0,tag=0,bc=0,lt=new Tree(),dt=new Tree();
    function bit(){if(!bc--){tag=src[ip++];bc=7}var b=tag&1;tag>>>=1;return b}
    function bits(n,b){if(!n)return b;while(bc<24){tag|=src[ip++]<<bc;bc+=8}var v=tag&(0xffff>>>(16-n));tag>>>=n;bc-=n;return v+b}
    function sym(t){while(bc<24){tag|=src[ip++]<<bc;bc+=8}var s=0,c=0,l=0,ts=t.t;do{c=2*c+(tag&1);tag>>>=1;++l;s+=ts[l];c-=ts[l]}while(c>=0);bc-=l;return t.s[s+c]}
    function grow(n){if(op+n<=out.length)return;var o=new Uint8Array(Math.max(out.length*2,op+n));o.set(out);out=o}
    function block(l,d){for(;;){var s=sym(l);if(s===256)return;if(s<256){grow(1);out[op++]=s}else{s-=257;var len=bits(LB[s],LS[s]),ds=sym(d),off=op-bits(DB[ds],DS[ds]);grow(len);for(var i=off;i<off+len;i++)out[op++]=out[i]}}}
    function dyn(){var hl=bits(5,257),hd=bits(5,1),hc=bits(4,4),i,n;for(i=0;i<19;i++)LEN[i]=0;for(i=0;i<hc;i++)LEN[CLO[i]]=bits(3,0);build(CT,LEN,0,19);
      for(n=0;n<hl+hd;){var s=sym(CT),p,r;if(s===16){p=LEN[n-1];for(r=bits(2,3);r;r--)LEN[n++]=p}else if(s===17){for(r=bits(3,3);r;r--)LEN[n++]=0}else if(s===18){for(r=bits(7,11);r;r--)LEN[n++]=0}else LEN[n++]=s}
      build(lt,LEN,0,hl);build(dt,LEN,hl,hd)}
    var fin;do{fin=bit();var ty=bits(2,0);
      if(ty===0){while(bc>8){ip--;bc-=8}var ln=src[ip]|src[ip+1]<<8;ip+=4;grow(ln);for(var i=0;i<ln;i++)out[op++]=src[ip++];bc=0;tag=0}
      else if(ty===1)block(LT,DT);else{dyn();block(lt,dt)}}while(!fin);
    return out.subarray(0,op)}
  return function(b64){
    var bin=atob(b64.trim()),n=bin.length,z=new Uint8Array(n),x=0x5A17C0DE,i;
    for(i=0;i<n;i++){x^=x<<13;x^=x>>>17;x^=x<<5;z[i]=bin.charCodeAt(i)^(x&255)}
    var u=inflate(z,n*6);
    return JSON.parse(new TextDecoder('utf-8').decode(u));
  }
})();

/* ArifsLoop ভিডিও প্যানেল (arif.html) — এই ফাইল এডিট করার দরকার নেই।
   Firebase-এর REST API সরাসরি ব্যবহার করে (বাইরের কোনো লাইব্রেরি লোড হয় না)।
   নিরাপত্তা: পাসওয়ার্ড যাচাই করে Google-এর সার্ভার; লেখার অনুমতি দেয় firestore.rules,
   যেখানে শুধু অ্যাডমিনের UID আর ইমেইল দেওয়া আছে। লগইন শুধু মেমোরিতে থাকে:
   ট্যাব বন্ধ/রিলোড বা ৩০ মিনিট নিষ্ক্রিয় থাকলে আবার লগইন লাগে। */
(function () {
  'use strict';

  var ADMIN_EMAIL = 'arifhasan1595@gmail.com';

  /* ক্লিকজ্যাকিং ঠেকাতে: অন্য কোনো সাইট এই পেজ ফ্রেমে খুলতে পারবে না */
  if (window.top !== window.self) { document.documentElement.textContent = ''; return; }

  var CFG = (typeof ARIFSLOOP_FIREBASE !== 'undefined' && ARIFSLOOP_FIREBASE) || {};
  var KEY = String(CFG.apiKey || '').trim(), PID = String(CFG.projectId || '').trim();
  var IDLE_MS = 30 * 60 * 1000, MAX_VIDEOS = 2000;
  var CLASSES = [[0, 'সব শ্রেণি'], [6, '৬ষ্ঠ'], [7, '৭ম'], [8, '৮ম'], [9, '৯-১০']];
  var CLSN = { 0: 'সব শ্রেণি', 6: '৬ষ্ঠ শ্রেণি', 7: '৭ম শ্রেণি', 8: '৮ম শ্রেণি', 9: '৯-১০ শ্রেণি' };
  var SUBJ = [['sci', 'বিজ্ঞান'], ['ict', 'আইসিটি']];
  var HOSTS = ['youtube.com', 'youtu.be', 'facebook.com', 'fb.watch', 'fb.com'];

  var $ = function (id) { return document.getElementById(id); };
  var bn = function (x) { return String(x).replace(/\d/g, function (d) { return '০১২৩৪৫৬৭৮৯'[d]; }); };
  var en = function (x) { return String(x == null ? '' : x).replace(/[০-৯]/g, function (d) { return '০১২৩৪৫৬৭৮৯'.indexOf(d); }); };
  var normEmail = function (e) { return String(e || '').trim().toLowerCase(); };
  function newId() { var a = new Uint8Array(10); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (b) { return (b % 36).toString(36); }).join(''); }

  /* ---------- state (memory only) ---------- */
  var S = { token: '', refresh: '', exp: 0, uid: '', email: '', list: [], ver: null, busy: false, edit: null, filter: 'all' };
  var form = { cls: 9, subj: 'sci' };
  var chapCache = {}, idleT = 0, refreshT = 0;

  /* ---------- DOM helpers (never innerHTML with data) ---------- */
  function h(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'on') { for (var ev in attrs.on) e.addEventListener(ev, attrs.on[ev]); }
      else if (attrs[k] === true) e.setAttribute(k, '');
      else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function svgUse(id) {
    var NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), u = document.createElementNS(NS, 'use');
    s.setAttribute('aria-hidden', 'true'); u.setAttribute('href', '#' + id); s.appendChild(u); return s;
  }
  var toastT = 0;
  function toast(msg, bad) {
    var t = $('toast'); t.textContent = msg; t.className = 'toast on' + (bad ? ' bad' : '');
    clearTimeout(toastT); toastT = setTimeout(function () { t.className = 'toast'; }, 3600);
  }
  function show(id) { ['loading', 'setup', 'login', 'panel'].forEach(function (x) { $(x).hidden = x !== id; }); }
  function busyBtn(btn, on, label) { btn.disabled = on; if (label) btn.textContent = label; }

  /* ---------- URL checks ---------- */
  function cleanUrl(s) {
    var u; s = String(s || '').trim();
    if (!s || s.length > 500) return '';
    try { u = new URL(s); } catch (e) { return ''; }
    if (u.protocol !== 'https:' || u.username || u.password) return '';
    var host = u.hostname.toLowerCase().replace(/^(www|m|web|mbasic)\./, '');
    if (HOSTS.indexOf(host) < 0) return '';
    return u.href;
  }
  function ytId(u) { var m = String(u || '').match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live|v)\/)([\w-]{11})/); return m ? m[1] : ''; }
  function isFb(u) { return /^https:\/\/([a-z]+\.)?(facebook\.com|fb\.watch|fb\.com)\//i.test(u); }
  function isShort(u) { return /\/shorts\/|\/reels?\//i.test(u); }

  /* one video, validated the same way on the way in and out */
  function norm(v, show) {
    v = v || {};
    var cls = [0, 6, 7, 8, 9].indexOf(+v.cls) >= 0 ? +v.cls : 0;
    var url = cleanUrl(v.url), title = String(v.title || '').replace(/\s+/g, ' ').trim().slice(0, 150);
    if (!url || !title) return null;
    var ord = Math.floor(+v.ord);
    return {
      id: /^[a-z0-9]{6,24}$/.test(v.id || '') ? v.id : newId(),
      cls: cls,
      subj: cls ? (v.subj === 'ict' ? 'ict' : 'sci') : '',
      ch: cls ? Math.max(0, Math.min(20, Math.floor(+v.ch) || 0)) : 0,
      cat: String(v.cat || '').replace(/\s+/g, ' ').trim().slice(0, 60),
      title: title, url: url,
      ord: ord >= 0 && ord <= 9999 ? ord : -1,
      at: Math.max(0, Math.floor(+v.at) || Date.now()),
      show: show === undefined ? v.show !== false : !!show
    };
  }
  var pubItem = function (v) { return { id: v.id, cls: v.cls, subj: v.subj, ch: v.ch, cat: v.cat, title: v.title, url: v.url, ord: v.ord, at: v.at }; };

  /* ---------- Firestore value encoding ---------- */
  function fsEnc(v) {
    if (v === null || v === undefined) return { nullValue: null };
    if (typeof v === 'boolean') return { booleanValue: v };
    if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
    if (typeof v === 'string') return { stringValue: v };
    if (Array.isArray(v)) return { arrayValue: { values: v.map(fsEnc) } };
    var f = {}; Object.keys(v).forEach(function (k) { f[k] = fsEnc(v[k]); }); return { mapValue: { fields: f } };
  }
  function fsDec(x) {
    if (!x || typeof x !== 'object') return null;
    if ('stringValue' in x) return x.stringValue;
    if ('integerValue' in x) return Number(x.integerValue);
    if ('doubleValue' in x) return Number(x.doubleValue);
    if ('booleanValue' in x) return !!x.booleanValue;
    if ('arrayValue' in x) return ((x.arrayValue || {}).values || []).map(fsDec);
    if ('mapValue' in x) { var o = {}, f = (x.mapValue || {}).fields || {}; Object.keys(f).forEach(function (k) { o[k] = fsDec(f[k]); }); return o; }
    return null;
  }

  /* ---------- network ---------- */
  var FS = function () { return 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(PID) + '/databases/(default)/documents'; };
  var DOC = function (p) { return 'projects/' + PID + '/databases/(default)/documents/' + p; };
  function api(url, opt) {
    opt = opt || {};
    var head = { 'Content-Type': 'application/json' };
    if (opt.auth) head.Authorization = 'Bearer ' + S.token;
    return fetch(url, { method: opt.method || 'GET', headers: head, body: opt.body ? JSON.stringify(opt.body) : undefined, cache: 'no-store', credentials: 'omit', referrerPolicy: 'strict-origin' })
      .then(function (r) {
        return r.text().then(function (t) {
          var j = {}; try { j = t ? JSON.parse(t) : {}; } catch (e) { j = {}; }
          if (!r.ok) { var e = new Error(String(((j.error || {}).message) || ((j.error || {}).status) || ('HTTP ' + r.status))); e.status = r.status; e.code = (j.error || {}).status || ''; throw e; }
          return j;
        });
      });
  }
  function authed() {
    if (!S.token) return Promise.reject(new Error('NO_SESSION'));
    if (Date.now() < S.exp - 120000) return Promise.resolve();
    return refreshToken();
  }
  function refreshToken() {
    return api('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(KEY), { method: 'POST', body: { grant_type: 'refresh_token', refresh_token: S.refresh } })
      .then(function (j) { setSession(j.id_token, j.refresh_token, j.expires_in, j.user_id, S.email); });
  }
  function setSession(tok, ref, expIn, uid, email) {
    S.token = String(tok || ''); S.refresh = String(ref || ''); S.uid = String(uid || ''); S.email = String(email || '');
    S.exp = Date.now() + (parseInt(expIn, 10) || 3600) * 1000;
    clearTimeout(refreshT);
    refreshT = setTimeout(function () { refreshToken().catch(function () { signOut('সেশন শেষ হয়েছে, আবার লগইন করো।'); }); }, Math.max(60000, S.exp - Date.now() - 300000));
  }

  /* ---------- auth ---------- */
  var AUTH_ERR = {
    INVALID_LOGIN_CREDENTIALS: 'ইমেইল বা পাসওয়ার্ড ভুল।', INVALID_PASSWORD: 'ইমেইল বা পাসওয়ার্ড ভুল।', EMAIL_NOT_FOUND: 'ইমেইল বা পাসওয়ার্ড ভুল।',
    INVALID_EMAIL: 'ইমেইল বা পাসওয়ার্ড ভুল।', USER_DISABLED: 'এই অ্যাকাউন্ট বন্ধ করা আছে।',
    TOO_MANY_ATTEMPTS_TRY_LATER: 'অনেকবার ভুল চেষ্টা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করো।',
    API_KEY_INVALID: 'firebase-config.js-এর apiKey ঠিক নেই।', OPERATION_NOT_ALLOWED: 'Firebase-এ Email/Password লগইন চালু করা নেই।'
  };
  function login(ev) {
    ev.preventDefault();
    var email = normEmail($('email').value), pass = $('pass').value, err = $('loginErr'), btn = $('loginBtn');
    err.textContent = '';
    if (!email || !pass) { err.textContent = 'ইমেইল আর পাসওয়ার্ড দুটোই লেখো।'; return; }
    /* অন্য কোনো ইমেইল Google পর্যন্ত পাঠানোই হয় না */
    if (email !== normEmail(ADMIN_EMAIL)) { setTimeout(function () { err.textContent = 'ইমেইল বা পাসওয়ার্ড ভুল।'; }, 700); $('pass').value = ''; return; }
    btn.disabled = true; btn.textContent = 'লগইন হচ্ছে…';
    api('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + encodeURIComponent(KEY), { method: 'POST', body: { email: email, password: pass, returnSecureToken: true } })
      .then(function (j) {
        $('pass').value = '';
        if (normEmail(j.email) !== normEmail(ADMIN_EMAIL)) throw new Error('INVALID_LOGIN_CREDENTIALS');
        setSession(j.idToken, j.refreshToken, j.expiresIn, j.localId, j.email);
        return loadList();
      })
      .then(function () { $('whoMail').textContent = S.email; $('who').hidden = false; show('panel'); resetForm(); renderList(); bumpIdle(); })
      .catch(function (e) {
        var key = String(e.message || '').split(/[ :]/)[0];
        if (e.code === 'PERMISSION_DENIED' || e.status === 403) { wipe(); err.textContent = 'লগইন হয়েছে, কিন্তু অ্যাডমিন অনুমতি নেই। Firebase-এর Rules-এ তোমার UID ঠিকমতো বসানো আছে কি না দেখো।'; return; }
        wipe(); err.textContent = AUTH_ERR[key] || (e instanceof TypeError ? 'ইন্টারনেট সংযোগ দেখো, তারপর আবার চেষ্টা করো।' : 'লগইন হয়নি (' + String(e.message).slice(0, 80) + ')।');
      })
      .then(function () { btn.disabled = false; btn.textContent = 'লগইন করো'; });
  }
  function forgot() {
    var err = $('loginErr'), email = normEmail($('email').value);
    if (email !== normEmail(ADMIN_EMAIL)) { err.textContent = 'ওপরে অ্যাডমিনের ইমেইল লিখে তারপর “পাসওয়ার্ড ভুলে গেছি” চাপো।'; return; }
    api('https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=' + encodeURIComponent(KEY), { method: 'POST', body: { requestType: 'PASSWORD_RESET', email: email } })
      .then(function () { err.textContent = ''; toast('পাসওয়ার্ড বদলানোর লিংক ইমেইলে পাঠানো হয়েছে। Gmail-এর Inbox বা Spam দেখো।'); },
            function (e) { err.textContent = AUTH_ERR[String(e.message).split(/[ :]/)[0]] || 'ইমেইল পাঠানো যায়নি, কিছুক্ষণ পর আবার চেষ্টা করো।'; });
  }
  function wipe() {
    clearTimeout(refreshT); clearTimeout(idleT);
    S.token = S.refresh = S.uid = S.email = ''; S.exp = 0; S.list = []; S.ver = null; S.edit = null;
  }
  function signOut(msg) {
    wipe();
    $('who').hidden = true; $('whoMail').textContent = ''; $('vlist').textContent = ''; $('pass').value = '';
    show('login'); $('loginErr').textContent = msg || ''; $('email').focus();
  }
  function bumpIdle() {
    if (!S.token) return;
    clearTimeout(idleT);
    idleT = setTimeout(function () { signOut('৩০ মিনিট কিছু করা হয়নি, তাই নিরাপত্তার জন্য লগআউট করা হয়েছে।'); }, IDLE_MS);
  }

  /* ---------- data ---------- */
  function loadList() {
    return authed().then(function () { return api(FS() + '/private/videos', { auth: true }); })
      .then(function (j) {
        var raw = fsDec((j.fields || {}).list) || [];
        S.list = raw.map(function (v) { return norm(v); }).filter(Boolean); S.ver = j.updateTime || null;
      }, function (e) { if (e.status === 404) { S.list = []; S.ver = null; return; } throw e; });
  }
  /* full list (admin only) and the published list (students) in one atomic commit */
  function saveList(next) {
    if (next.length > MAX_VIDEOS) return Promise.reject(new Error('TOO_MANY'));
    var now = Date.now(), pub = next.filter(function (v) { return v.show; }).map(pubItem);
    var body = { writes: [
      { update: { name: DOC('private/videos'), fields: { list: fsEnc(next), updated: fsEnc(now) } }, currentDocument: S.ver ? { updateTime: S.ver } : { exists: false } },
      { update: { name: DOC('public/videos'), fields: { list: fsEnc(pub), updated: fsEnc(now) } } }
    ] };
    return authed().then(function () { return api(FS() + ':commit', { method: 'POST', auth: true, body: body }); })
      .then(function (j) { S.list = next; S.ver = ((j.writeResults || [])[0] || {}).updateTime || S.ver; });
  }
  function saveErr(e) {
    if (e.message === 'NO_SESSION' || e.status === 401) { signOut('সেশন শেষ হয়েছে, আবার লগইন করো।'); return; }
    if (e.code === 'FAILED_PRECONDITION' || e.code === 'ABORTED' || e.status === 409) {
      toast('অন্য কোনো ট্যাব থেকে তালিকা বদলেছে। নতুন তালিকা আনা হলো, আবার চেষ্টা করো।', true);
      loadList().then(renderList).catch(function () {}); return;
    }
    if (e.code === 'PERMISSION_DENIED' || e.status === 403) { toast('অনুমতি নেই। Firebase Rules-এ তোমার UID ঠিক আছে কি না দেখো।', true); return; }
    if (e.message === 'TOO_MANY') { toast('সর্বোচ্চ ' + bn(MAX_VIDEOS) + 'টি ভিডিও রাখা যায়।', true); return; }
    toast(e instanceof TypeError ? 'ইন্টারনেট সংযোগ নেই, সেভ হয়নি।' : 'সেভ হয়নি (' + String(e.message).slice(0, 80) + ')।', true);
  }
  function run(task) {
    if (S.busy) return Promise.resolve(false);
    S.busy = true; document.body.classList.add('busy'); bumpIdle();
    return task().then(function () { return true; }, function (e) { saveErr(e); return false; })
      .then(function (ok) { S.busy = false; document.body.classList.remove('busy'); return ok; });
  }

  /* ---------- chapters (from the site's own data files) ---------- */
  function chapters(cls, subj) {
    if (!cls) return Promise.resolve([]);
    if (subj === 'ict') { var L = []; for (var i = 1; i <= 8; i++) L.push({ n: i, name: '' }); return Promise.resolve(L); }
    var k = cls + '-sci';
    if (chapCache[k]) return Promise.resolve(chapCache[k]);
    return new Promise(function (res, rej) {
      var W = window.ARIFSLOOP_DAT = window.ARIFSLOOP_DAT || {}, sc = document.createElement('script');
      if (W[k]) return res(W[k]);
      sc.src = 'data/' + k + '.js'; sc.onload = function () { sc.remove(); W[k] ? res(W[k]) : rej(0); }; sc.onerror = function () { sc.remove(); rej(0); };
      document.head.appendChild(sc);
    }).then(function (t) { var j = unpack(t); return (j.chapters || []).map(function (c) { return { n: +c.n, name: String(c.name || '') }; }); })
      .catch(function () { var L = []; for (var i = 1; i <= 14; i++) L.push({ n: i, name: '' }); return L; })
      .then(function (L) { chapCache[k] = L; return L; });
  }
  function chapName(v) {
    if (!v.ch) return '';
    var L = chapCache[v.cls + '-sci'];
    var c = v.subj === 'sci' && L && L.filter(function (x) { return x.n === v.ch; })[0];
    return 'অধ্যায় ' + bn(v.ch) + (c && c.name ? ': ' + c.name : '');
  }

  /* ---------- form ---------- */
  function chips(box, items, val, onPick) {
    box.textContent = '';
    items.forEach(function (it) {
      box.appendChild(h('button', { type: 'button', role: 'radio', 'aria-checked': String(it[0] === val), 'data-v': String(it[0]), text: it[1], on: { click: function () { onPick(it[0]); } } }));
    });
  }
  function drawForm(keepCh) {
    chips($('clsChips'), CLASSES, form.cls, function (v) { form.cls = v; drawForm(); });
    chips($('subjChips'), SUBJ, form.subj, function (v) { form.subj = v; drawForm(); });
    $('subjBox').hidden = !form.cls; $('chBox').hidden = !form.cls;
    var sel = $('ch'), want = keepCh != null ? keepCh : 0, tag = form.cls + form.subj;
    sel.textContent = ''; sel.appendChild(h('option', { value: '0', text: 'অধ্যায় ছাড়া (সাধারণ ভিডিও)' }));
    chapters(form.cls, form.subj).then(function (L) {
      if (tag !== form.cls + form.subj) return;
      sel.textContent = ''; sel.appendChild(h('option', { value: '0', text: 'অধ্যায় ছাড়া (সাধারণ ভিডিও)' }));
      L.forEach(function (c) { sel.appendChild(h('option', { value: String(c.n), text: 'অধ্যায় ' + bn(c.n) + (c.name ? ': ' + c.name : '') })); });
      sel.value = String(want); if (sel.value !== String(want)) sel.value = '0';
    });
  }
  function resetForm() {
    S.edit = null; $('vForm').reset(); $('show').checked = true; $('formErr').textContent = '';
    $('formTitle').textContent = 'নতুন ভিডিও'; $('saveBtn').textContent = 'ভিডিও যোগ করো'; $('cancelEdit').hidden = true;
    $('preview').hidden = true; drawForm(); drawCats();
  }
  function startEdit(v) {
    S.edit = v.id; form.cls = v.cls; form.subj = v.subj || 'sci';
    $('url').value = v.url; $('title').value = v.title; $('cat').value = v.cat; $('ord').value = v.ord >= 0 ? v.ord : ''; $('show').checked = v.show;
    $('formTitle').textContent = 'ভিডিও বদলাও'; $('saveBtn').textContent = 'পরিবর্তন সেভ করো'; $('cancelEdit').hidden = false; $('formErr').textContent = '';
    drawForm(v.ch); preview(); $('vForm').scrollIntoView({ behavior: 'smooth', block: 'start' }); $('title').focus({ preventScroll: true });
  }
  function drawCats() {
    var dl = $('catList'), seen = {}; dl.textContent = '';
    S.list.forEach(function (v) { if (v.cat && !seen[v.cat]) { seen[v.cat] = 1; dl.appendChild(h('option', { value: v.cat })); } });
  }
  function preview() {
    var u = cleanUrl($('url').value), box = $('preview'), img = $('pvImg'), id = u && !isFb(u) ? ytId(u) : '';
    if (!$('url').value.trim()) { box.hidden = true; return; }
    box.hidden = false; box.classList.toggle('bad', !u);
    if (id) { img.hidden = false; img.src = 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg'; } else { img.hidden = true; img.removeAttribute('src'); }
    $('pvTxt').textContent = !u ? 'শুধু ইউটিউব বা ফেসবুকের https লিংক চলবে।'
      : (isFb(u) ? (isShort(u) ? 'ফেসবুক রিলস' : 'ফেসবুক ভিডিও') : id ? (isShort(u) ? 'ইউটিউব শর্টস' : 'ইউটিউব ভিডিও') : 'ইউটিউব লিংক, কিন্তু ভিডিও আইডি পাওয়া যায়নি') + ' · ঠিক আছে';
  }
  function submit(ev) {
    ev.preventDefault();
    var err = $('formErr'); err.textContent = '';
    var url = cleanUrl($('url').value), title = $('title').value.trim(), ordRaw = en($('ord').value).trim();
    if (!url) { err.textContent = 'ইউটিউব বা ফেসবুকের সঠিক লিংক দাও (https:// দিয়ে শুরু)।'; $('url').focus(); return; }
    if (!title) { err.textContent = 'ভিডিওর শিরোনাম লেখো।'; $('title').focus(); return; }
    if (ordRaw && !/^\d{1,4}$/.test(ordRaw)) { err.textContent = 'ক্রম ০ থেকে ৯৯৯৯-এর মধ্যে একটি সংখ্যা হবে।'; $('ord').focus(); return; }
    var old = S.edit && S.list.filter(function (x) { return x.id === S.edit; })[0];
    var dupe = S.list.filter(function (x) { return x.url === url && x.id !== S.edit; })[0];
    if (dupe) { err.textContent = 'এই লিংকটি আগেই যোগ করা আছে: “' + dupe.title + '”।'; return; }
    var v = norm({ id: old ? old.id : newId(), cls: form.cls, subj: form.subj, ch: +$('ch').value, cat: $('cat').value, title: title, url: url,
      ord: ordRaw === '' ? -1 : +ordRaw, at: old ? old.at : Date.now(), show: $('show').checked });
    if (!v) { err.textContent = 'তথ্যগুলো আবার দেখো।'; return; }
    var next = old ? S.list.map(function (x) { return x.id === old.id ? v : x; }) : [v].concat(S.list);
    $('saveBtn').disabled = true;
    run(function () { return saveList(next, (old ? 'ভিডিও বদল: ' : 'ভিডিও যোগ: ') + v.title.slice(0, 60)); }).then(function (ok) {
      $('saveBtn').disabled = false;
      if (!ok) return;
      toast(old ? 'পরিবর্তন সেভ হয়েছে।' : (v.show ? 'ভিডিও যোগ হয়েছে। ১–২ মিনিটের মধ্যে সাইটে দেখাবে।' : 'ভিডিও যোগ হয়েছে (লুকানো)।'));
      var keep = { cls: form.cls, subj: form.subj }; resetForm(); form.cls = keep.cls; form.subj = keep.subj; drawForm(); renderList();
    });
  }

  /* ---------- list ---------- */
  function renderList() {
    var fc = $('filterChips'), counts = { all: S.list.length };
    S.list.forEach(function (v) { counts[v.cls] = (counts[v.cls] || 0) + 1; });
    fc.textContent = '';
    [['all', 'সব']].concat(CLASSES).forEach(function (c) {
      var k = String(c[0]);
      fc.appendChild(h('button', { type: 'button', 'aria-pressed': String(S.filter === k), on: { click: function () { S.filter = k; renderList(); } } }, [c[1], h('em', { text: bn(counts[k] || 0) })]));
    });
    var q = $('q').value.trim().toLowerCase();
    var L = S.list.filter(function (v) { return (S.filter === 'all' || String(v.cls) === S.filter) && (!q || (v.title + ' ' + v.cat + ' ' + v.url).toLowerCase().indexOf(q) >= 0); });
    $('count').textContent = '(' + bn(S.list.length) + ')';
    var ul = $('vlist'); ul.textContent = '';
    L.forEach(function (v) { ul.appendChild(row(v)); });
    var em = $('empty'); em.hidden = !!L.length;
    em.textContent = S.list.length ? 'এই ফিল্টারে কোনো ভিডিও নেই।' : 'এখনো কোনো ভিডিও যোগ করা হয়নি। ফর্ম থেকে প্রথম ভিডিওটি যোগ করো।';
    [6, 7, 8, 9].forEach(function (c) { if (!chapCache[c + '-sci'] && S.list.some(function (v) { return v.cls === c && v.ch && v.subj === 'sci'; })) chapters(c, 'sci').then(function () { if (!S.busy && S.token) renderList(); }); });
    drawCats();
  }
  function row(v) {
    var id = isFb(v.url) ? '' : ytId(v.url);
    var thumb = h('span', { class: 'th' }, [id ? h('img', { src: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg', alt: '', loading: 'lazy' }) : svgUse('logo')]);
    var meta = [CLSN[v.cls] + (v.cls ? ' · ' + (v.subj === 'ict' ? 'আইসিটি' : 'বিজ্ঞান') : ''), chapName(v), v.cat, isFb(v.url) ? 'ফেসবুক' : 'ইউটিউব', v.ord >= 0 ? 'ক্রম ' + bn(v.ord) : ''].filter(Boolean).join(' · ');
    var del = h('button', { type: 'button', class: 'ghost danger', text: 'মুছো' });
    del.addEventListener('click', function () {
      if (del.dataset.armed) {
        run(function () { return saveList(S.list.filter(function (x) { return x.id !== v.id; }), 'ভিডিও মোছা: ' + v.title.slice(0, 60)); }).then(function (ok) {
          if (ok) { if (S.edit === v.id) resetForm(); toast('ভিডিও মুছে ফেলা হয়েছে।'); renderList(); }
        });
      } else {
        del.dataset.armed = '1'; del.textContent = 'নিশ্চিত?'; del.classList.add('armed');
        setTimeout(function () { if (del.isConnected) { delete del.dataset.armed; del.textContent = 'মুছো'; del.classList.remove('armed'); } }, 4000);
      }
    });
    var tog = h('button', { type: 'button', class: 'ghost', text: v.show ? 'লুকাও' : 'দেখাও', title: v.show ? 'শিক্ষার্থীদের কাছ থেকে লুকাও' : 'শিক্ষার্থীদের দেখাও' });
    tog.addEventListener('click', function () {
      var next = S.list.map(function (x) { if (x.id !== v.id) return x; var y = Object.assign({}, x); y.show = !x.show; return y; });
      run(function () { return saveList(next, (v.show ? 'ভিডিও লুকানো: ' : 'ভিডিও প্রকাশ: ') + v.title.slice(0, 60)); })
        .then(function (ok) { if (ok) { toast(v.show ? 'ভিডিওটি লুকানো হয়েছে।' : 'ভিডিওটি এখন শিক্ষার্থীরা দেখতে পাবে।'); renderList(); } });
    });
    return h('li', { class: v.show ? '' : 'hidden-v' }, [
      h('a', { class: 'tlink', href: v.url, target: '_blank', rel: 'noopener noreferrer', title: 'নতুন ট্যাবে ভিডিওটি খোলো' }, [thumb]),
      h('div', { class: 'vb' }, [h('b', { text: v.title }), h('small', { text: meta }), v.show ? null : h('span', { class: 'off', text: 'লুকানো' })]),
      h('div', { class: 'acts' }, [h('button', { type: 'button', class: 'ghost', text: 'এডিট', on: { click: function () { startEdit(v); } } }), tog, del])
    ]);
  }

  /* ---------- start ---------- */
  function start() {
    if (!KEY || !PID || !/^[\w-]{20,60}$/.test(KEY) || !/^[a-z0-9-]{4,40}$/.test(PID)) { show('setup'); return; }
    show('login');
    $('loginForm').addEventListener('submit', login);
    $('forgot').addEventListener('click', forgot);
    $('vForm').addEventListener('submit', submit);
    $('signOut').addEventListener('click', function () { signOut('লগআউট হয়েছে।'); });
    $('cancelEdit').addEventListener('click', resetForm);
    $('url').addEventListener('input', preview);
    $('q').addEventListener('input', renderList);
    ['pointerdown', 'keydown'].forEach(function (e) { document.addEventListener(e, bumpIdle, { passive: true }); });
    window.addEventListener('pagehide', wipe);
    window.addEventListener('pageshow', function (e) { if (e.persisted) signOut(); });
    $('email').focus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
