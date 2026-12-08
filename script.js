/* =====================================================================
   ArifsLoop — সাইট সেটিংস (শুধু এই অংশটুকু এডিট করলেই চলবে)
   ---------------------------------------------------------------------
   ১) facebook / youtube: তোমার পেজ ও চ্যানেলের লিংক বসাও।
      লিংক খালি ('') থাকলেও বোতাম দেখাবে, পাশে লেখা থাকবে “শীঘ্রই”।
   ২) myVideos: “ArifsLoop ভিডিও” সেকশনের ভিডিও — সব শ্রেণির জন্য একই।
      এগুলোতে চাপ দিলে সরাসরি ইউটিউবে খুলবে। প্রতিটির জন্য এক লাইন:
        {title:'ভিডিওর নাম', url:'ইউটিউব লিংক'},
   ৩) videoSheet: গুগল শিটের CSV লিংক (সবচেয়ে সহজ উপায়, কোড ছুঁতে হয় না)।
      ArifsLoop-ভিডিও-শিট.xlsx ফাইলটি গুগল শিটে খুলে "File > Share > Publish to web"
      থেকে "ভিডিও" শিটটি CSV হিসেবে পাবলিশ করো, তারপর পাওয়া লিংকটি নিচে বসাও।
      এরপর শিটে নতুন সারি যোগ করলেই ভিডিও সাইটে চলে আসবে (৫ মিনিট পর্যন্ত লাগতে পারে)।
      ইউটিউব ও ফেসবুক দুই জায়গার লিংকই চলবে।
   ৪) videos: শ্রেণি ও অধ্যায়ভিত্তিক ভিডিও ক্লাস (শিট ছাড়া সরাসরি এখানে লিখতে চাইলে) — প্রতিটির জন্য এক লাইন —
        cls   : শ্রেণি — 6, 7, 8 অথবা 9 (৯-১০ শ্রেণির জন্য 9)
        subj  : 'sci' (বিজ্ঞান) বা 'ict' (আইসিটি) — না দিলে 'sci'
        ch    : অধ্যায় নম্বর (না দিলে ভিডিওটি "সাধারণ ভিডিও" তে যাবে)
        title : ভিডিওর নাম
        url   : ইউটিউব বা ফেসবুক লিংক (youtu.be/…, watch?v=…, shorts/…, facebook.com/…/videos/…, reel/… সব চলবে)
      প্রতিটি লাইনের শেষে কমা দিতে ভুলো না।
   ===================================================================== */
var SITE={
  facebook:'https://www.facebook.com/arifhasanaraf',
  youtube:'',    // যেমন: 'https://www.youtube.com/@arifsloop'
  videoSheet:'', // যেমন: 'https://docs.google.com/spreadsheets/d/e/XXXX/pub?gid=0&single=true&output=csv'
  myVideos:[
    // ▼ ArifsLoop ভিডিও — নতুন ভিডিও যোগ করতে নিচের খালি লাইনগুলোর একটির শুরু থেকে // মুছে দাও,
    //   তারপর url-এ ইউটিউব লিংক আর title-এ ভিডিওর নাম বসাও। আরও লাগলে লাইন কপি করে নিচে পেস্ট করো।
    //   শর্টস (youtube.com/shorts/…) লম্বা কার্ডে আর সাধারণ ভিডিও চওড়া কার্ডে আলাদা সারিতে দেখাবে।
    {title:'ArifsLoop শর্টস ১', url:'https://youtube.com/shorts/yo_-lFpe5kw?feature=share'},
    {title:'ArifsLoop শর্টস ২', url:'https://youtube.com/shorts/nmHk2HhDQJQ'},
    // {title:'ভিডিওর নাম', url:'এখানে ইউটিউব লিংক পেস্ট করো'},
    // {title:'ভিডিওর নাম', url:'এখানে ইউটিউব লিংক পেস্ট করো'},
    // {title:'ভিডিওর নাম', url:'এখানে ইউটিউব লিংক পেস্ট করো'},
    // {title:'ভিডিওর নাম', url:'এখানে ইউটিউব লিংক পেস্ট করো'},
    // {title:'ভিডিওর নাম', url:'এখানে ইউটিউব লিংক পেস্ট করো'},
  ],
  videos:[
    // ▼ শ্রেণি ও অধ্যায়ভিত্তিক ভিডিও ক্লাস — একইভাবে // মুছে লিংক বসাও।
    // {cls:6, ch:1, title:'ভিডিওর নাম', url:'এখানে ইউটিউব লিংক পেস্ট করো'},
    // {cls:7, ch:1, title:'ভিডিওর নাম', url:'এখানে ইউটিউব লিংক পেস্ট করো'},
    // {cls:9, ch:1, title:'ভিডিওর নাম', url:'এখানে ইউটিউব লিংক পেস্ট করো'},
    // {cls:8, ch:1, title:'কোষ ও টিস্যু — পুরো অধ্যায়', url:'https://youtu.be/XXXXXXXXXXX'},
    // {cls:6, title:'বিজ্ঞান পড়ার সহজ কৌশল', url:'https://www.youtube.com/watch?v=XXXXXXXXXXX'},
  ]
};

/* ---------- নিচের অংশ এডিট করার দরকার নেই ---------- */
var ARIFSLOOP_PWA=true;
var ARIFSLOOP_DATA={courses:{"6-sci": null, "7-sci": null, "8-sci": null, "9-sci": null}}; /* নোট ও প্রশ্ন data/ ফোল্ডারে এনকোড করা আছে, শ্রেণি খুললে লোড হয় */

/* স্প্ল্যাশ স্ক্রিন */
(function(){var s=document.getElementById('splash'),t0=Date.now();function go(){if(!s||s.classList.contains('out'))return;s.classList.add('out');setTimeout(function(){s.remove()},500)}s.addEventListener('click',go);setTimeout(go,2000)})();

/* অ্যাপ */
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
(function(){
var D=ARIFSLOOP_DATA, CH=[], MCQ={}, PDF='pdf/', plain=[], LOADED='';
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var view=$('#view'), app=$('#app'), qIn=$('#q'), bar=$('#bar');
var bn=function(n){return String(n).replace(/\d/g,function(d){return '০১২৩৪৫৬৭৮৯'[d]})};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var pad=function(n){return n<10?'0'+n:''+n};
var LET=['ক','খ','গ','ঘ'];
var SUBJ={bio:'জীববিজ্ঞান',chem:'রসায়ন',phys:'পদার্থবিজ্ঞান',earth:'ভূবিজ্ঞান',env:'পরিবেশ'};
function I(p,c){return '<svg class="ic'+(c?' '+c:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'}
var IC={
  book:I('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5M8 7h8"/>'),
  exam:I('<rect x="5" y="3.5" width="14" height="17" rx="2"/><circle cx="9" cy="9" r="1.3"/><circle cx="9" cy="14" r="1.3"/><path d="M12 9h4M12 14h4"/>'),
  dl:I('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),
  clock:I('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'),
  next:I('<path d="M9 6l6 6-6 6"/>'),
  prev:I('<path d="M15 6l-6 6 6 6"/>'),
  back:I('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  playF:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  play:I('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'),
  home:I('<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>'),
  list:I('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>'),
  redo:I('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/><path d="M9 12l2 2 4-4"/>'),
  cards:I('<rect x="7" y="3" width="13" height="16" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/>'),
  model:I('<path d="M9 4h6l1 2h3v14H5V6h3z"/><path d="M9 13l2 2 4-4"/>'),
  bank:I('<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M13 4h5.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H13z"/><path d="M7 8.5h1.5M15.5 8.5H17M7 12h1.5M15.5 12H17"/>'),
  sun:I('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>'),
  moon:I('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  pen:I('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/><path d="M13 20h7"/>'),
  chart:I('<path d="M5 20V10M12 20V4M19 20v-7"/>'),
  star:I('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>'),
  starF:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>',
  check:I('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/>'),
  checkF:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M8.3 12.3l2.5 2.5 4.9-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  menu:I('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  phone:I('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/><path d="M12 7v6M9.5 10.5L12 13l2.5-2.5"/>'),
  flip:I('<path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2"/><path d="M20 4v4h-4M4 20v-4h4"/>'),
  fb:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z"/></svg>',
  yt:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>'};
var REDRING='<svg viewBox="0 0 150 120" aria-hidden="true"><path d="M30 92C6 70 12 30 52 16c40-14 86 0 92 36 6 38-40 62-82 58-24-2-44-14-50-34"/></svg>';
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function NQ(){var t=0;for(var k in MCQ)t+=MCQ[k].length;return t}
function chap(n){for(var i=0;i<CH.length;i++)if(CH[i].n===n)return CH[i]}
function setK(k){view.className='main k'+k}
var tt=null;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2600)}

/* ---- course (class & subject) ---- */
var CLS=[6,7,8,9], CLSN={6:'ষষ্ঠ',7:'সপ্তম',8:'অষ্টম',9:'নবম-দশম'}, SHORT={6:'৬ষ্ঠ',7:'৭ম',8:'৮ম',9:'৯-১০'};
var SUBJS=[['sci','বিজ্ঞান'],['ict','আইসিটি']], SN={sci:'বিজ্ঞান',ict:'আইসিটি'};
var CK='arifsloop-course', cur={cls:8,subj:'sci'};
try{var c0=JSON.parse(localStorage.getItem(CK));if(c0&&CLSN[c0.cls]&&SN[c0.subj])cur=c0}catch(e){}
function ckey(){return cur.cls+'-'+cur.subj}
function ready(){return ckey() in D.courses}
function ctag(){return CLSN[cur.cls]+' শ্রেণি, '+SN[cur.subj]}
function courseUI(){return '<div class="tabs" role="group" aria-label="শ্রেণি বাছাই">'+CLS.map(function(c){return '<button data-cls="'+c+'" aria-pressed="'+(cur.cls===c)+'" aria-label="'+CLSN[c]+' শ্রেণি">'+SHORT[c]+'</button>'}).join('')+'</div>'
  +'<div class="tabs subj" role="group" aria-label="বিষয় বাছাই">'+SUBJS.map(function(x){return '<button data-subj="'+x[0]+'" aria-pressed="'+(cur.subj===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'}
function need(k){
  if(!(k in D.courses))return Promise.resolve(null);
  if(D.courses[k])return Promise.resolve(D.courses[k]);
  /* <script> দিয়ে লোড হয়, তাই কম্পিউটারে সরাসরি index.html খুললেও (file://) চলে */
  return new Promise(function(res,rej){var W=window.ARIFSLOOP_DAT=window.ARIFSLOOP_DAT||{};
    function done(){try{var j=unpack(W[k]);delete W[k];D.courses[k]=j;res(j)}catch(e){rej(e)}}
    if(W[k])return done();
    var sc=document.createElement('script');sc.src='data/'+k+'.js';sc.async=true;
    sc.onload=function(){sc.remove();W[k]?done():rej(new Error('data'))};sc.onerror=function(){sc.remove();rej(new Error('data'))};
    document.head.appendChild(sc)});
}

/* ---- saved progress (this browser only) ---- */
var KEY, mem;
function defMem(){return {ch:{},model:[],read:{},bm:{},last:null,fc:{},seen:{},cqp:{}}}
function loadCourse(){
  var k=ckey();
  KEY=k==='8-sci'?'science8-scores':'arifsloop-scores-'+k;mem=defMem();
  try{var s0=JSON.parse(localStorage.getItem(KEY));if(s0&&typeof s0==='object')for(var p in s0)if(s0[p]!=null)mem[p]=s0[p];delete mem.wrong}catch(e){}
  return need(k).then(function(C){
    CH=C?C.chapters:[];MCQ=C?C.mcq:{};PDF=C?C.pdf:'pdf/';LOADED=k;
    plain=CH.map(function(c){return c.notes.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/\s+/g,' ')});
  });
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}}
function nRead(){return CH.filter(function(c){return mem.read[c.n]}).length}

/* ---- rail ---- */
function renderRail(){
  $('#sideCourse').innerHTML=courseUI();
  $$('.ctag').forEach(function(e){e.textContent=ctag()});
  $('#toc').innerHTML=ready()&&LOADED===ckey()?CH.map(function(c){return '<a href="#ch-'+c.n+'" data-nav="ch-'+c.n+'"><b>'+bn(c.n)+'</b><span>'+esc(c.name)+'</span><span class="st">'+(mem.bm[c.n]?'<span class="bm">'+IC.starF+'</span>':'')+(mem.read[c.n]?'<span class="done">'+IC.checkF+'</span>':'')+'</span></a>'}).join(''):'<p class="hint" style="padding:0 10px">এই বিষয়ের অধ্যায় শীঘ্রই যোগ হবে।</p>';
  renderInstall();
}
function setCourse(cls,subj){
  if(cls)cur.cls=+cls;if(subj)cur.subj=subj;
  try{localStorage.setItem(CK,JSON.stringify(cur))}catch(e){}
  if(location.hash&&location.hash!=='#home')location.hash='#home';else route();
}
function toggleMenu(force){var o=typeof force==='boolean'?force:!app.classList.contains('open');app.classList.toggle('open',o);$('#menuBtn').setAttribute('aria-expanded',o)}
$('#sideCourse').addEventListener('click',function(e){var b=e.target.closest('button');if(b)setCourse(b.dataset.cls,b.dataset.subj)});
$('#menuBtn').addEventListener('click',function(){toggleMenu()});$('#bMenu').addEventListener('click',function(){toggleMenu()});
$('#scrim').addEventListener('click',function(){toggleMenu(false)});
$('#sBtn').addEventListener('click',function(){var o=bar.classList.toggle('searching');this.setAttribute('aria-expanded',o);if(o)qIn.focus()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){toggleMenu(false);if(bar.classList.contains('searching')&&!qIn.value){bar.classList.remove('searching')}}});
function markNav(id){
  $$('[data-nav]').forEach(function(a){if(a.dataset.nav===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  toggleMenu(false);
}

/* ---- install as app ---- */
var deferredPrompt=null, isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent), standalone=window.matchMedia&&matchMedia('(display-mode: standalone)').matches||navigator.standalone;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredPrompt=e;renderInstall()});
window.addEventListener('appinstalled',function(){deferredPrompt=null;renderInstall();toast('ArifsLoop ইনস্টল হয়েছে। এখন হোম স্ক্রিন থেকে খুলতে পারবে।')});
function canInstall(){return !standalone&&(deferredPrompt||(isIOS&&window.ARIFSLOOP_PWA))}
function installBtn(){return canInstall()?'<button class="install" data-act="install">'+IC.phone+'<span>অ্যাপ হিসেবে ইনস্টল করো<small>ইন্টারনেট ছাড়াও নোট পড়া ও এক্সাম দেওয়া যাবে</small></span></button>':''}
function renderInstall(){var s=$('#installSlot');if(s)s.innerHTML=installBtn()}
function doInstall(){
  if(deferredPrompt){deferredPrompt.prompt();deferredPrompt.userChoice.then(function(){deferredPrompt=null;renderInstall()});return}
  if(isIOS)toast('Safari-র নিচের Share বোতাম চেপে “Add to Home Screen” বেছে নাও।');
}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act="install"]');if(b)doInstall()});
if(window.ARIFSLOOP_PWA&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}

/* ---- PDF download ---- */
var dlP=(window.claude&&window.claude.use)?window.claude.use('downloads').catch(function(){return null}):Promise.resolve(null);
function downloadPdf(n,btn,hint){
  var url=PDF+'ch-'+pad(n)+'.pdf',fn='ArifsLoop-Class-'+(cur.cls==9?'9-10':cur.cls)+'-Science-Chapter-'+pad(n)+'.pdf';
  function direct(){var l=document.createElement('a');l.href=url;l.download=fn;l.target='_blank';l.rel='noopener';document.body.appendChild(l);l.click();l.remove();hint.className='hint';hint.textContent='PDF খোলা হচ্ছে… না খুললে pdf ফোল্ডারটি index.html-এর পাশে আছে কিনা দেখো।'}
  hint.className='hint';btn.disabled=true;hint.textContent='PDF তৈরি হচ্ছে…';
  dlP.then(function(api){
    if(!api&&location.protocol==='file:'){direct();return}
    return fetch(url).then(function(r){if(!r.ok)throw new Error('fetch');return r.blob()}).then(function(blob){
      if(!api){var u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=fn;document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);hint.textContent='PDF সেভ হয়েছে।';return}
      return api.save({filename:fn,data:blob}).then(function(){hint.textContent='PDF সেভ হয়েছে।'})
    },function(e){if(!api){direct();return}throw e})
  })
  .catch(function(e){var c=e&&e.code;hint.className='hint'+(c==='declined'?'':' err');
    hint.textContent=c==='declined'?'ডাউনলোড বাতিল করা হয়েছে।':c==='rate_limited'?'একটু পরে আবার চেষ্টা করো।':'PDF নামানো যায়নি। আবার চেষ্টা করো।'})
  .then(function(){btn.disabled=false});
}

/* ---- home ---- */
function scoreTxt(n){var s=mem.ch[n];return s?'<span class="score" title="সেরা স্কোর">'+bn(s.best)+'/'+bn(s.bn||30)+'</span>':''}
var HF='all';
function greet(){var h=new Date().getHours();return h<5?'রাত জেগে পড়ছ?':h<12?'শুভ সকাল!':h<16?'শুভ দুপুর!':h<19?'শুভ বিকেল!':'শুভ সন্ধ্যা!'}
function nextStep(){
  var L=mem.last&&chap(mem.last.n);
  if(L&&(mem.last.y||0)<.95&&!mem.read[L.n])return {c:L,k:'resume',y:mem.last.y||0};
  var ue=CH.filter(function(c){return mem.read[c.n]&&!mem.ch[c.n]})[0];
  if(ue)return {c:ue,k:'exam'};
  var un=CH.filter(function(c){return !mem.read[c.n]})[0];
  if(un)return {c:un,k:'start'};
  return null;
}
function home(){
  setK(0);
  var NC=CH.length,rd=nRead(),ex=Object.keys(mem.ch).length,cq=Object.keys(mem.cqp||{}).length,ns=nextStep();
  var h='<section class="hm-top"><div><p class="hm-greet">'+greet()+'</p><h1>'+CLSN[cur.cls]+' শ্রেণির বিজ্ঞান</h1>'
   +'<p class="hm-status">'+(rd||ex||cq?bn(NC)+'টি অধ্যায়ের '+bn(rd)+'টি পড়া শেষ'+(ex?', '+bn(ex)+'টির এক্সাম দিয়েছ':'')+(cq?', '+bn(cq)+'টি সৃজনশীল প্রশ্ন লিখেছ':'')+'।':bn(NC)+'টি অধ্যায়, প্রতিটিতে নোট, ৬০টি MCQ আর উত্তরসহ সৃজনশীল প্রশ্ন।')+'</p></div>'
   +'<div class="home-course course">'+courseUI()+'</div></section>'
   +'<div class="segs" aria-label="অধ্যায়ভিত্তিক অগ্রগতি">'+CH.map(function(c){return '<a href="#ch-'+c.n+'" class="'+(mem.read[c.n]?'done':'')+'" title="অধ্যায় '+bn(c.n)+': '+esc(c.name)+(mem.read[c.n]?' (পড়া শেষ)':'')+'" aria-label="অধ্যায় '+bn(c.n)+'"></a>'}).join('')+'</div>';
  if(ns){var c=ns.c,p=Math.round((ns.y||0)*100);
    var lab=ns.k==='resume'?'যেখানে থেমেছিলে':ns.k==='exam'?'পড়া শেষ, এবার যাচাই করো':'পরের অধ্যায়',
        cta=ns.k==='resume'?'পড়া চালিয়ে যাও':ns.k==='exam'?'এক্সাম দাও':'পড়া শুরু করো',
        href=ns.k==='exam'?'#quiz-'+c.n:'#ch-'+c.n;
    h+='<a class="next k'+c.color+'" href="'+href+'"'+(ns.k==='resume'?' data-resume="'+c.n+'"':'')+'><span class="nx-n">'+bn(c.n)+'</span><span class="nx-b"><small>'+lab+'</small><b>'+esc(c.name)+'</b>'
     +(ns.k==='resume'?'<span class="bar2" aria-label="'+bn(p)+'% পড়া হয়েছে"><i style="width:'+p+'%"></i></span>':'<span class="nx-t">'+esc(c.topics.slice(0,3).join(', '))+'</span>')+'</span><span class="btn pri">'+cta+IC.next+'</span></a>';
  }else h+='<div class="next done"><span class="nx-b"><small>পুরো বই শেষ</small><b>দারুণ! এবার মডেল টেস্ট দিয়ে নিজেকে যাচাই করো।</b></span><a class="btn pri" href="#model">মডেল টেস্ট'+IC.next+'</a></div>';
  h+='<div class="tiles">'
   +'<a class="tile t1" href="#bank">'+IC.bank+'<b>প্রশ্ন ব্যাংক</b><span>'+bn(NQ())+'টি MCQ, উত্তরসহ</span></a>'
   +'<a class="tile t2" href="#cqp">'+IC.pen+'<b>সৃজনশীল প্র্যাকটিস</b><span>টাইমার ধরে লেখো, নিজেই নম্বর দাও</span></a>'
   +'<a class="tile t3" href="#model">'+IC.model+'<b>মডেল টেস্ট</b><span>পুরো বই থেকে ২৫টি প্রশ্ন</span></a>'
   +'<a class="tile t4" href="#cards">'+IC.cards+'<b>ফ্ল্যাশকার্ড</b><span>দেখো, মনে করো, উল্টাও</span></a></div>';
  h+=studio(false);
  var bms=CH.filter(function(c){return mem.bm[c.n]});
  if(bms.length)h+='<h2 class="h2"><span class="mk">সংরক্ষিত অধ্যায়</span></h2><ul class="contents">'+bms.map(row).join('')+'</ul>';
  var subs=[];CH.forEach(function(c){if(subs.indexOf(c.subj)<0)subs.push(c.subj)});
  if(HF!=='all'&&subs.indexOf(HF)<0)HF='all';
  h+='<h2 class="h2"><span class="mk">সূচিপত্র</span></h2><div class="chips" role="group" aria-label="বিষয় অনুযায়ী দেখো">'+[['all','সব অধ্যায়']].concat(subs.map(function(k){return [k,SUBJ[k]]})).map(function(x){return '<button data-hf="'+x[0]+'" aria-pressed="'+(HF===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'
   +'<ul class="contents" id="hcont">'+CH.filter(function(c){return HF==='all'||c.subj===HF}).map(row).join('')+'</ul>';
  view.innerHTML=h+'<div id="installHome">'+installBtn()+'</div>'+followBox();
}
function row(c){return '<li class="k'+c.color+'"><a class="row" href="#ch-'+c.n+'"><span class="num">'+bn(c.n)+'</span><span class="ttl">'+esc(c.name)+'<span class="tp">'+esc(c.topics.slice(0,3).join(', '))+'</span></span><span class="meta">'+scoreTxt(c.n)+(mem.bm[c.n]?'<span class="bm" title="সংরক্ষিত">'+IC.starF+'</span>':'')+(mem.read[c.n]?'<span class="done" title="পড়া শেষ">'+IC.checkF+'</span>':'')+'</span></a></li>'}

/* ---- chapter notes ---- */
var RESUME=null, CUR_N=0, scT=null;
function chapter(n){
  var c=chap(n);setK(c.color);CUR_N=n;
  var cv=vids().filter(function(v){return +v.ch===n});
  view.innerHTML='<a class="crumb" href="#home">'+IC.back+'সূচিপত্র</a>'
   +'<header class="ch-head"><div class="tags"><span class="tag c">অধ্যায় '+bn(c.n)+'</span><span class="tag">'+SUBJ[c.subj]+'</span></div><h1>'+esc(c.name)+'</h1><p class="lead">'+esc(c.sub)+'</p>'
   +'<div class="facts">'+c.stats.map(function(s){return '<div><b>'+esc(s[0])+'</b>'+esc(s[1])+'</div>'}).join('')+'</div></header>'
   +'<div class="tbar" role="toolbar" aria-label="অধ্যায়ের কাজ">'+readBtn(n)+bmBtn(n)+'<a class="btn" href="#cards-'+n+'">'+IC.cards+'ফ্ল্যাশকার্ড</a><a class="btn" href="#quiz-'+n+'">'+IC.exam+'এক্সাম দাও</a><a class="btn" href="#bank-'+n+'">'+IC.bank+'প্রশ্ন ব্যাংক</a></div>'
   +'<div class="topics">'+c.topics.map(function(t){return '<span>'+esc(t)+'</span>'}).join('')+'</div>'
   +'<article class="notes">'+c.notes+'</article>'
   +'<section class="chvid"><h2 class="h2"><span class="mk">এই অধ্যায়ের ভিডিও</span>'+(cv.length?'<a class="more btn" href="#videos-ch'+n+'">গ্যালারিতে দেখো</a>':'')+'</h2>'+(cv.length?'<div class="ggrid">'+cv.map(vcard).join('')+'</div>':'<div class="vg-empty">'+IC.playF+'<p><b>এই অধ্যায়ের ভিডিও শীঘ্রই আসছে।</b>অন্য অধ্যায়ের ভিডিও দেখতে <a href="#videos">ভিডিও গ্যালারি</a> খোলো।</p></div>')+'</section>'
   +(c.cq&&c.cq.length?'<section class="cqsec"><h2 class="h2"><span class="mk">গুরুত্বপূর্ণ সৃজনশীল প্রশ্ন</span><a class="more btn" href="#bank-'+n+'-cq">সব প্রশ্ন ব্যাংকে</a></h2><p class="hint">আগে নিজে খাতায় উত্তর লেখো, তারপর মিলিয়ে নাও।</p>'+(CQN=n,c.cq.map(cqCard).join(''))+'</section>':'')
   +'<div class="endcap"><div><h3>'+(mem.read[n]?'অধ্যায়টি পড়া শেষ':'পড়া শেষ হলে চিহ্ন দাও')+'</h3><p>এরপর ফ্ল্যাশকার্ডে ঝালিয়ে নিয়ে এক্সাম দাও। প্রতিবার '+bn(MCQ[n].length)+'টি প্রশ্নের ব্যাংক থেকে নতুন '+bn(Math.min(EXN,MCQ[n].length))+'টি প্রশ্ন আসবে।</p></div><div class="acts">'+readBtn(n)+'<a class="btn pri" href="#quiz-'+n+'">'+IC.exam+'এক্সাম দাও</a>'+(chap(n+1)?'<a class="btn" href="#ch-'+(n+1)+'">পরের অধ্যায়'+IC.next+'</a>':'')+'</div></div>';
}
function readBtn(n){return '<button class="btn'+(mem.read[n]?' on':'')+'" data-act="read" aria-pressed="'+!!mem.read[n]+'">'+(mem.read[n]?IC.checkF+'পড়া শেষ':IC.check+'পড়া শেষ চিহ্ন দাও')+'</button>'}
function bmBtn(n){return '<button class="btn'+(mem.bm[n]?' bmon':'')+'" data-act="bm" aria-pressed="'+!!mem.bm[n]+'">'+(mem.bm[n]?IC.starF+'সংরক্ষিত':IC.star+'সংরক্ষণ')+'</button>'}
function setRead(n,v){if(v)mem.read[n]=1;else delete mem.read[n];save();$$('[data-act="read"]').forEach(function(b){b.outerHTML=readBtn(n)});var h=$('.endcap h3');if(h)h.textContent=v?'অধ্যায়টি পড়া শেষ':'পড়া শেষ হলে চিহ্ন দাও';renderRail();markNav('ch-'+n)}
function onScroll(){
  var pr=$('#readProg');
  if(!CUR_N||!/^#ch-/.test(location.hash)){pr.style.transform='scaleX(0)';return}
  var max=document.documentElement.scrollHeight-innerHeight,f=max>0?Math.min(1,scrollY/max):1;
  pr.style.transform='scaleX('+f+')';
  clearTimeout(scT);var n=CUR_N;scT=setTimeout(function(){
    if(!/^#ch-/.test(location.hash)||CUR_N!==n)return;
    mem.last={n:n,y:Math.round(f*1000)/1000,t:Date.now()};
    if(f>.96&&!mem.read[n]){setRead(n,true);toast('অধ্যায় '+bn(n)+' পড়া শেষ হিসেবে চিহ্নিত হলো ✓')}else save();
  },600);
}
addEventListener('scroll',onScroll,{passive:true});

/* ---- quiz engine ---- */
var Q=null,tick=null;
function mkQ(row,ch){var o=shuffle(row.slice(1));return {q:row[0],opts:o,ans:o.indexOf(row[1]),ch:ch}}
var EXN=20;
/* chapter exam: EXN questions from the bank, unseen ones first; the cycle restarts once every question has appeared */
function pickRows(n,k){
  var rows=MCQ[n],seen=(mem.seen[n]||[]).filter(function(i){return i<rows.length}),fresh=[];
  for(var i=0;i<rows.length;i++)if(seen.indexOf(i)<0)fresh.push(i);
  var pick=shuffle(fresh).slice(0,k);
  if(pick.length<k){var fill=shuffle(seen).slice(0,k-pick.length);seen=fill.slice();pick=pick.concat(fill)}
  else seen=seen.concat(pick);
  mem.seen[n]=seen;save();
  return shuffle(pick).map(function(i){return rows[i]});
}
function startChapter(n){var c=chap(n);setK(c.color);Q={kind:'ch',n:n,title:'অধ্যায় '+bn(n)+': '+c.name,qs:pickRows(n,Math.min(EXN,MCQ[n].length)).map(function(r){return mkQ(r,n)})};begin()}
function sBest(s){return [s.best,s.bn||30]}
function sLast(s){return [s.last,s.ln||30]}
function startModel(){
  setK(0);var picks=[],sec={};
  CH.forEach(function(c){var s=shuffle(MCQ[c.n]);picks.push(mkQ(s[0],c.n));sec[c.n]=s.slice(1)});
  for(var r=0;picks.length<25&&r<29;r++)shuffle(CH).slice(0,25-picks.length).forEach(function(c){picks.push(mkQ(sec[c.n][r],c.n))});
  Q={kind:'model',title:'পুরো বইয়ের মডেল টেস্ট',qs:shuffle(picks)};begin();
}
function begin(){Q.pick=Q.qs.map(function(){return -1});Q.done=false;Q.ask=false;Q.show='all';Q.t0=Date.now();Q.secs=0;renderQuiz();window.scrollTo(0,0);
  clearInterval(tick);tick=setInterval(function(){if(!Q||Q.done)return clearInterval(tick);Q.secs=Math.round((Date.now()-Q.t0)/1000);var e=$('#qtime');if(e)e.textContent=clock(Q.secs);else clearInterval(tick)},1000)}
function clock(s){return bn(pad(Math.floor(s/60)))+':'+bn(pad(s%60))}
function answered(){return Q.pick.filter(function(p){return p>=0}).length}
function score(){var r=0,w=0;Q.qs.forEach(function(q,i){if(Q.pick[i]<0)return;if(Q.pick[i]===q.ans)r++;else w++});return {r:r,w:w,s:Q.qs.length-r-w}}
function verdictText(p){return p>=80?'দারুণ! তোমার প্রস্তুতি বেশ ভালো।':p>=60?'ভালো হয়েছে। ভুলগুলো দেখে আরেকবার চেষ্টা করো।':p>=40?'মোটামুটি। নোট আরেকবার পড়ে নিলে আরও ভালো হবে।':'আরও অনুশীলন দরকার। নোট পড়ে আবার এক্সাম দাও।'}
function backLink(){return Q.kind==='ch'?['#ch-'+Q.n,'নোটে ফিরে যাও']:['#home','সূচিপত্র']}
function renderQuiz(){
  var N=Q.qs.length,bl=backLink(),h='<a class="crumb" href="'+bl[0]+'">'+IC.back+bl[1]+'</a><div class="qhead"><h1 class="pg-h">'+esc(Q.title)+'</h1></div>';
  if(!Q.done){
    var a=answered();
    h+='<div class="qbar"><span>উত্তর দিয়েছ <b id="qcount">'+bn(a)+'</b>/'+bn(N)+'</span><div class="meter" aria-hidden="true"><i id="qmeter" style="width:'+(a/N*100)+'%"></i></div><span class="timer">'+IC.clock+'<span id="qtime">'+clock(Q.secs)+'</span></span><button class="btn pri" data-act="submit">জমা দাও</button></div>';
    if(Q.ask)h+='<div class="confirm" role="alert"><p>'+bn(N-a)+'টি প্রশ্নের উত্তর দাওনি। তবু জমা দেবে?</p><button class="btn pri" data-act="force">হ্যাঁ, জমা দাও</button><button class="btn" data-act="cancel">ফিরে যাই</button></div>';
  }else{
    var sc=score(),p=Math.round(sc.r/N*100);
    h+='<div class="mark"><div class="redmark" aria-label="স্কোর '+bn(sc.r)+'/'+bn(N)+'">'+REDRING+'<div><b>'+bn(sc.r)+'/'+bn(N)+'</b><small>'+bn(p)+'%</small></div></div><div><h2>'+verdictText(p)+'</h2><p>সময় লেগেছে '+clock(Q.secs)+' মিনিট</p>'
     +'<div class="tally"><span class="r">সঠিক '+bn(sc.r)+'</span><span class="w">ভুল '+bn(sc.w)+'</span><span class="s">বাদ '+bn(sc.s)+'</span></div><div class="acts">'
     +'<button class="btn pri" data-act="again">'+(Q.kind==='ch'?'নতুন প্রশ্নে আবার এক্সাম দাও':'নতুন মডেল টেস্ট')+'</button>'+(Q.kind==='ch'?'<a class="btn" href="#cards-'+Q.n+'">'+IC.cards+'ফ্ল্যাশকার্ড</a><a class="btn" href="#bank-'+Q.n+'-cq">'+IC.bank+'সৃজনশীল প্রশ্ন</a>':'')
     +'</div></div></div>'
     +'<h2 class="h2"><span class="mk">উত্তরপত্র</span><span class="more"><span class="seg" role="group" aria-label="প্রশ্ন বাছাই">'+[['all','সব'],['wrong','ভুল ও বাদ'],['right','সঠিক']].map(function(f){return '<button data-show="'+f[0]+'" aria-pressed="'+(Q.show===f[0])+'">'+f[1]+'</button>'}).join('')+'</span></span></h2>';
  }
  h+='<div class="qlist">';var shown=0;
  Q.qs.forEach(function(q,i){
    var pk=Q.pick[i],ok=pk===q.ans;
    if(Q.done&&((Q.show==='wrong'&&ok)||(Q.show==='right'&&!ok)))return;
    shown++;
    h+='<div class="q"><div class="q-h"><span class="q-n">'+bn(i+1)+'.</span><p class="q-t" id="qt'+i+'">'+esc(q.q)+'</p>'+(Q.done&&Q.kind!=='ch'?'<span class="q-tag">অধ্যায় '+bn(q.ch)+'</span>':'')+'</div><div class="opts" role="radiogroup" aria-labelledby="qt'+i+'">';
    q.opts.forEach(function(o,j){var cls='opt';if(Q.done){if(j===q.ans)cls+=' right';else if(j===pk)cls+=' wrong'}
      h+='<button class="'+cls+'" role="radio" aria-checked="'+(pk===j)+'" data-q="'+i+'" data-o="'+j+'"'+(Q.done?' disabled':'')+'><i>'+LET[j]+'</i><span>'+esc(o)+'</span></button>'});
    h+='</div>';
    if(Q.done)h+=ok?'<p class="q-verdict ok">সঠিক হয়েছে</p>':pk<0?'<p class="q-verdict skip">উত্তর দাওনি। সঠিক উত্তর: '+LET[q.ans]+') '+esc(q.opts[q.ans])+'</p>':'<p class="q-verdict no">ভুল হয়েছে। সঠিক উত্তর: '+LET[q.ans]+') '+esc(q.opts[q.ans])+'</p>';
    h+='</div>';
  });
  if(Q.done&&!shown)h+='<div class="empty">এই তালিকায় কোনো প্রশ্ন নেই।</div>';
  h+='</div>';
  if(!Q.done)h+='<div class="acts" style="margin-top:20px"><button class="btn pri" data-act="submit">জমা দাও</button><span class="hint">জমা দিলে স্কোর ও সঠিক উত্তর দেখতে পাবে।</span></div>';
  view.innerHTML=h;
}
function finish(){
  Q.done=true;Q.ask=false;Q.secs=Math.round((Date.now()-Q.t0)/1000);clearInterval(tick);
  var sc=score(),when=Date.now();
  if(Q.kind==='ch'){var N=Q.qs.length,s=mem.ch[Q.n]||{best:0,bn:N,tries:0};if(sc.r/N>=s.best/(s.bn||30)){s.best=sc.r;s.bn=N}s.last=sc.r;s.ln=N;s.tries++;s.when=when;mem.ch[Q.n]=s}
  else if(Q.kind==='model'){mem.model.unshift({r:sc.r,n:Q.qs.length,secs:Q.secs,when:when});mem.model=mem.model.slice(0,10)}
  save();renderRail();renderQuiz();window.scrollTo(0,0);
}

/* ---- flashcards ---- */
var FC=null;
function cards(){
  Q=null;FC=null;setK(0);
  view.innerHTML='<h1 class="pg-h" style="font-size:34px">ফ্ল্যাশকার্ড</h1><p class="lead">কার্ডে প্রশ্ন দেখে উত্তরটা মনে করো, তারপর কার্ড উল্টে মিলিয়ে নাও। যেগুলো জানো “জানি” চাপো, বাকিগুলো পরে আবার আসবে।</p>'
   +'<h2 class="h2"><span class="mk">অধ্যায় বেছে নাও</span></h2><ul class="picker">'+CH.map(function(c){var k=(mem.fc[c.n]||[]).length,t=MCQ[c.n].length;return '<li class="k'+c.color+'"><a href="#cards-'+c.n+'"><span class="num">'+bn(c.n)+'</span><span class="nm">'+esc(c.name)+'</span><span class="ct">'+(k?'জানা '+bn(k)+'/'+bn(t):bn(t)+'টি কার্ড')+'</span></a></li>'}).join('')+'</ul>';
}
function deck(n,mode){
  var c=chap(n),rows=MCQ[n],known=mem.fc[n]||[];setK(c.color);Q=null;
  var idx=rows.map(function(r,i){return i});
  if(mode!=='all'){var u=idx.filter(function(i){return known.indexOf(i)<0});if(u.length)idx=u;else mode='all'}
  FC={n:n,mode:mode||'unknown',order:shuffle(idx),i:0,flip:false,knew:0};renderDeck();
}
function renderDeck(){
  var c=chap(FC.n),rows=MCQ[FC.n],known=mem.fc[FC.n]||[],T=FC.order.length;
  var h='<a class="crumb" href="#ch-'+FC.n+'">'+IC.back+'নোটে ফিরে যাও</a><h1 class="pg-h" style="font-size:30px">ফ্ল্যাশকার্ড: '+esc(c.name)+'</h1>';
  if(FC.i>=T){
    var left=rows.length-known.length;
    view.innerHTML=h+'<div class="deck"><div class="deck-done"><h2>সেট শেষ!</h2><p>এই সেটে '+bn(FC.knew)+'টি “জানি” দিয়েছ। পুরো অধ্যায়ে জানা কার্ড '+bn(known.length)+'/'+bn(rows.length)+'টি।</p><div class="acts">'+(left?'<button class="btn pri" data-fc="unknown">না-জানা '+bn(left)+'টি আবার</button>':'')+'<button class="btn" data-fc="all">সব কার্ড আবার</button><a class="btn" href="#quiz-'+FC.n+'">'+IC.exam+'এক্সাম দাও</a></div>'+(known.length?'<p style="margin:16px 0 0"><button class="btn" data-fc="reset" style="min-height:34px;font-size:13.5px">জানা কার্ডের হিসাব মুছে দাও</button></p>':'')+'</div></div>';return}
  var r=rows[FC.order[FC.i]];
  h+='<div class="deck"><div class="deck-top"><span>'+bn(FC.i+1)+'/'+bn(T)+'</span><div class="meter"><i style="width:'+(FC.i/T*100)+'%"></i></div><span class="seg" role="group" aria-label="কার্ড বাছাই"><button data-fc="unknown" aria-pressed="'+(FC.mode!=='all')+'">না-জানা</button><button data-fc="all" aria-pressed="'+(FC.mode==='all')+'">সব</button></span></div>'
   +'<div class="card3d'+(FC.flip?' flip':'')+'" id="fcard" role="button" tabindex="0" aria-label="কার্ড উল্টাও" aria-pressed="'+FC.flip+'"><div class="in"><div class="face front"><small>অধ্যায় '+bn(FC.n)+', প্রশ্ন</small><p class="fq">'+esc(r[0])+'</p><p class="hint2">'+IC.flip.replace('class="ic"','class="ic" style="width:16px;height:16px;vertical-align:-3px"')+' উত্তর দেখতে কার্ডে চাপ দাও</p></div>'
   +'<div class="face back"><small>উত্তর</small><p class="fa">'+esc(r[1])+'</p><p class="hint2">'+esc(r[0])+'</p></div></div></div>'
   +'<div class="deck-acts"><button class="btn nav-b" data-fc="prev" aria-label="আগের কার্ড"'+(FC.i?'':' disabled')+'>'+IC.prev+'</button><button class="btn again" data-fc="again">আবার দেখব</button><button class="btn know" data-fc="know">'+IC.check+'জানি</button><button class="btn nav-b" data-fc="skip" aria-label="পরের কার্ড">'+IC.next+'</button></div>'
   +'<p class="hint" style="text-align:center;margin-top:12px">কিবোর্ডে: স্পেস = উল্টাও, ← = আবার দেখব, → = জানি</p></div>';
  view.innerHTML=h;
  var el=$('#fcard'),x0=null;
  el.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  el.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>70){fcAct(dx>0?'know':'again');e.preventDefault()}});
}
function fcAct(a){
  if(!FC)return;var rows=MCQ[FC.n],cur_i=FC.order[FC.i];
  if(a==='flip'){FC.flip=!FC.flip;var el=$('#fcard');if(el){el.classList.toggle('flip',FC.flip);el.setAttribute('aria-pressed',FC.flip)}return}
  if(a==='know'||a==='again'){if(FC.i>=FC.order.length)return;var k=mem.fc[FC.n]=mem.fc[FC.n]||[],p=k.indexOf(cur_i);
    if(a==='know'){if(p<0)k.push(cur_i);FC.knew++}else if(p>=0)k.splice(p,1);save();FC.i++;FC.flip=false;renderDeck();return}
  if(a==='skip'){FC.i++;FC.flip=false;renderDeck();return}
  if(a==='prev'){if(FC.i>0){FC.i--;FC.flip=false;renderDeck()}return}
  if(a==='all'||a==='unknown'){deck(FC.n,a);return}
  if(a==='reset'){mem.fc[FC.n]=[];save();deck(FC.n,'all')}
}
document.addEventListener('keydown',function(e){
  if(!FC||!/^#cards-/.test(location.hash)||e.target.closest('input,textarea'))return;
  if(e.key===' '||e.key==='Enter'){if(e.target.closest('button:not(#fcard)'))return;e.preventDefault();fcAct('flip')}
  else if(e.key==='ArrowRight'){fcAct('know')}else if(e.key==='ArrowLeft'){fcAct('again')}
});

/* ---- clicks inside the page ---- */
view.addEventListener('click',function(e){
  var r=e.target.closest('[data-resume]');if(r){RESUME={n:+r.dataset.resume,y:mem.last?mem.last.y:0};return}
  if(e.target.closest('#fcard')){fcAct('flip');return}
  var t=e.target.closest('button');if(!t)return;
  if(t.dataset.cls||t.dataset.subj){setCourse(t.dataset.cls,t.dataset.subj);return}
  if(t.dataset.hf){HF=t.dataset.hf;$$('[data-hf]').forEach(function(x){x.setAttribute('aria-pressed',x===t)});$('#hcont').innerHTML=CH.filter(function(c){return HF==='all'||c.subj===HF}).map(row).join('');return}
  if(t.dataset.fc){fcAct(t.dataset.fc);return}
  var act=t.dataset.act;
  if(act==='read'){setRead(CUR_N,!mem.read[CUR_N]);if(mem.read[CUR_N])toast('অধ্যায় '+bn(CUR_N)+' পড়া শেষ হিসেবে চিহ্নিত হলো ✓');return}
  if(act==='bm'){var n=CUR_N;if(mem.bm[n])delete mem.bm[n];else mem.bm[n]=1;save();t.outerHTML=bmBtn(n);renderRail();markNav('ch-'+n);toast(mem.bm[n]?'অধ্যায়টি হোম পেজের “সংরক্ষিত অধ্যায়”-এ রাখা হলো':'সংরক্ষণ থেকে সরানো হলো');return}
  if(act==='start-model'){startModel();return}
  if(act==='clear'){if(confirmClear(t)){var k=mem.read,b=mem.bm,l=mem.last;mem=defMem();mem.read=k;mem.bm=b;mem.last=l;save();renderRail();results()}return}
  if(!Q)return;
  if(t.dataset.q!==undefined&&!Q.done){
    var i=+t.dataset.q;Q.pick[i]=+t.dataset.o;
    t.parentNode.querySelectorAll('.opt').forEach(function(b){b.setAttribute('aria-checked',b===t)});
    var a=answered();$('#qcount').textContent=bn(a);$('#qmeter').style.width=(a/Q.qs.length*100)+'%';
    if(Q.ask){Q.ask=false;var c=$('.confirm');if(c)c.remove()}
    return;
  }
  if(act==='submit'){if(answered()<Q.qs.length){Q.ask=true;renderQuiz();window.scrollTo(0,0)}else finish()}
  else if(act==='force')finish();
  else if(act==='cancel'){Q.ask=false;renderQuiz()}
  else if(act==='again'){if(Q.kind==='ch')startChapter(Q.n);else startModel()}
  else if(t.dataset.show){Q.show=t.dataset.show;renderQuiz()}
});
function confirmClear(t){if(t.dataset.sure)return true;t.dataset.sure=1;t.textContent='নিশ্চিত? আবার চাপলে মুছে যাবে';setTimeout(function(){if(t.isConnected){delete t.dataset.sure;t.textContent='এক্সামের সব ফলাফল মুছে ফেলো'}},4000);return false}

/* ---- model intro ---- */
function model(){
  Q=null;setK(0);
  view.innerHTML='<h1 class="pg-h" style="font-size:34px">মডেল টেস্ট</h1><p class="lead">বার্ষিক পরীক্ষার আগে পুরো বইয়ের প্রস্তুতি যাচাই করো। '+bn(CH.length)+'টি অধ্যায় থেকে ২৫টি প্রশ্ন, প্রতিটির মান ১।</p>'
   +'<div class="acts" style="margin:22px 0"><button class="btn pri" data-act="start-model">'+IC.model+'পরীক্ষা শুরু করো</button><a class="btn" href="#results">আগের ফলাফল</a></div>'
   +'<h2 class="h2"><span class="mk">নিয়মগুলো</span></h2><ul class="notes" style="padding-left:22px"><li>প্রতিটি অধ্যায় থেকে অন্তত একটি প্রশ্ন; বাকিগুলো এলোমেলোভাবে বিভিন্ন অধ্যায় থেকে</li><li>প্রতিবার '+bn(NQ())+'টি প্রশ্নের ভাণ্ডার থেকে নতুন সেট তৈরি হয়</li><li>২৫ মিনিটে শেষ করার চেষ্টা করো; ঘড়ি চলবে, তবে সময় শেষ হলে পরীক্ষা বন্ধ হবে না</li><li>জমা দেওয়ার পর স্কোর, সঠিক উত্তর আর প্রশ্নটি কোন অধ্যায়ের তা দেখতে পাবে</li><li>জমা দেওয়ার পর প্রতিটি প্রশ্নের সঠিক উত্তর দেখাবে</li></ul>';
}

/* ---- question bank ---- */
var MK={'ক':1,'খ':2,'গ':3,'ঘ':4},CQN=0;
function NCQ(){var t=0;CH.forEach(function(c){t+=(c.cq||[]).length});return t}
function cqCard(q,i){
  return '<div class="cq"><div class="cq-stem"><a class="cq-try" href="#cqp-'+CQN+'-'+(i+1)+'">'+IC.clock+'টাইমার ধরে লেখো</a><b>প্রশ্ন '+bn(i+1)+'</b><p>'+esc(q.stem)+'</p></div><ol class="cq-parts">'+q.parts.map(function(p,j){var k='কখগঘ'[j];
    return '<li><div class="cq-q"><span class="cq-k">'+k+'</span><span class="cq-t">'+esc(p[0])+'</span><span class="cq-m">'+bn(MK[k])+'</span></div><details><summary>উত্তর দেখো</summary><p>'+esc(p[1])+'</p></details></li>'}).join('')+'</ol></div>';
}
function bank(){
  setK(0);
  view.innerHTML='<a class="crumb" href="#home">'+IC.back+'সূচিপত্র</a><h1 class="pg-h" style="font-size:34px">প্রশ্ন ব্যাংক</h1><p class="lead">প্রতিটি অধ্যায়ের সব MCQ উত্তরসহ, আর বাছাই করা গুরুত্বপূর্ণ সৃজনশীল প্রশ্নের নমুনা উত্তর। অধ্যায়ের এক্সাম এই ব্যাংক থেকেই প্রতিবার নতুন প্রশ্ন নেয়।</p>'
   +'<ul class="picker">'+CH.map(function(c){var m=MCQ[c.n].length,q=(c.cq||[]).length;
     return '<li class="k'+c.color+'"><a href="#bank-'+c.n+'"><span class="num">'+bn(c.n)+'</span><span class="nm">'+esc(c.name)+'</span><span class="ct">'+bn(m)+' MCQ'+(q?', '+bn(q)+' সৃজনশীল':'')+'</span></a></li>'}).join('')+'</ul>';
}
function bankCh(n,tab){
  var c=chap(n),rows=MCQ[n],cq=c.cq||[];setK(c.color);
  var h='<a class="crumb" href="#bank">'+IC.back+'প্রশ্ন ব্যাংক</a><header class="ch-head"><div class="tags"><span class="tag c">অধ্যায় '+bn(n)+'</span><span class="tag">প্রশ্ন ব্যাংক</span></div><h1>'+esc(c.name)+'</h1></header>'
   +'<div class="seg" role="tablist"><a role="tab" href="#bank-'+n+'" aria-selected="'+(tab==='mcq')+'" class="'+(tab==='mcq'?'on':'')+'">MCQ ('+bn(rows.length)+')</a>'+(cq.length?'<a role="tab" href="#bank-'+n+'-cq" aria-selected="'+(tab==='cq')+'" class="'+(tab==='cq'?'on':'')+'">সৃজনশীল ('+bn(cq.length)+')</a>':'')+'</div>';
  if(tab==='cq'&&cq.length)CQN=n,h+='<p class="hint">প্রতিটি অংশের নম্বর ডান পাশে দেওয়া আছে। আগে নিজে উত্তর লেখো, তারপর মিলিয়ে নাও।</p>'+cq.map(cqCard).join('');
  else h+='<div class="tbar bk-bar"><label class="sw"><input type="checkbox" id="bkAns"'+(BKANS?' checked':'')+'><span>সঠিক উত্তর দেখাও</span></label><a class="btn pri" href="#quiz-'+n+'">'+IC.exam+'এখান থেকে এক্সাম দাও</a></div>'
   +'<ol class="bk-list'+(BKANS?' show':'')+'" id="bkList">'+rows.map(function(r,i){return '<li><p class="bk-q"><b>'+bn(i+1)+'.</b> '+esc(r[0])+'</p><ul class="bk-o">'+ordOpts(r).map(function(o,j){return '<li'+(o===r[1]?' class="ok"':'')+'><span class="ok-k">'+'কখগঘ'[j]+'</span>'+esc(o)+'</li>'}).join('')+'</ul></li>'}).join('')+'</ol>';
  view.innerHTML=h;
  var cb=$('#bkAns');if(cb)cb.addEventListener('change',function(){BKANS=this.checked;$('#bkList').classList.toggle('show',BKANS)});
}
var BKANS=false;
function hsh(t){var h=7;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))%100003;return h}
function ordOpts(r){return r.slice(1).sort(function(x,y){return hsh(r[0]+x)-hsh(r[0]+y)})}

/* ---- creative-question practice ---- */
var P=null,ptick=null;
function cqLimit(){return cur.cls===9?25:20}
function cqpList(){
  Q=null;P=null;setK(0);
  var tot=0,done=0;CH.forEach(function(c){(c.cq||[]).forEach(function(q,i){tot++;if(mem.cqp[c.n+'-'+(i+1)])done++})});
  var h='<h1 class="pg-h" style="font-size:34px">সৃজনশীল প্র্যাকটিস</h1><p class="lead">পরীক্ষার মতো করে লেখো: একটি প্রশ্নের জন্য '+bn(cqLimit())+' মিনিট। জমা দিলে নমুনা উত্তর দেখাবে, মিলিয়ে নিজেই নম্বর দেবে। খাতায় লিখলে শুধু টাইমার চালিয়েও অনুশীলন করতে পারো।</p>'
   +'<p class="cqp-sum">'+bn(tot)+'টির মধ্যে <b>'+bn(done)+'টি</b> লেখা হয়েছে</p>';
  CH.forEach(function(c){if(!(c.cq||[]).length)return;
    h+='<div class="cqp-ch k'+c.color+'"><h3><span>'+bn(c.n)+'</span>'+esc(c.name)+'</h3><div class="cqp-row">'+c.cq.map(function(q,i){var r=mem.cqp[c.n+'-'+(i+1)];
      return '<a href="#cqp-'+c.n+'-'+(i+1)+'" class="'+(r?'did':'')+'"><b>প্রশ্ন '+bn(i+1)+'</b><span>'+(r?'সেরা '+bn(r.best)+'/১০':'এখনো লেখোনি')+'</span></a>'}).join('')+'</div></div>'});
  view.innerHTML=h;
}
function cqpStart(n,i){
  var c=chap(n),q=c.cq&&c.cq[i-1];if(!q){location.hash='#cqp';return}
  setK(c.color);clearInterval(ptick);
  P={n:n,i:i,q:q,ans:['','','',''],marks:[-1,-1,-1,-1],done:false,saved:false,t0:Date.now(),lim:cqLimit()*60};
  renderCqp();
  ptick=setInterval(function(){if(!P||P.done)return clearInterval(ptick);var left=P.lim-Math.floor((Date.now()-P.t0)/1000),e=$('#ptime');
    if(!e)return clearInterval(ptick);
    if(left<=0){toast('সময় শেষ! এবার নমুনা উত্তরের সাথে মিলিয়ে নাও।');cqpSubmit();return}
    e.textContent=clock(left);e.parentNode.classList.toggle('low',left<=120)},1000);
}
function cqpSubmit(){P.done=true;P.secs=Math.min(P.lim,Math.round((Date.now()-P.t0)/1000));clearInterval(ptick);renderCqp();window.scrollTo(0,0)}
function cqpTotal(){var t=0;P.marks.forEach(function(m){if(m>0)t+=m});return t}
function renderCqp(){
  var c=chap(P.n),q=P.q,cnt=c.cq.length;
  var h='<a class="crumb" href="#cqp">'+IC.back+'সৃজনশীল প্র্যাকটিস</a><div class="qhead"><h1 class="pg-h">অধ্যায় '+bn(P.n)+', প্রশ্ন '+bn(P.i)+'</h1><p class="lead" style="margin-top:2px">'+esc(c.name)+'</p></div>';
  if(!P.done)h+='<div class="qbar cqp-bar"><span class="timer">'+IC.clock+'<span id="ptime">'+clock(P.lim)+'</span></span><span class="hint">খাতায় বা নিচের ঘরে লেখো</span><button class="btn pri" data-pact="submit">জমা দাও</button></div>';
  else{var tot=cqpTotal(),all=P.marks.every(function(m){return m>=0});
    h+='<div class="mark cqp-mark"><div class="redmark">'+REDRING+'<div><b>'+(all?bn(tot):'?')+'/১০</b><small>'+clock(P.secs)+'</small></div></div><div><h2>'+(all?(tot>=8?'চমৎকার লিখেছ!':tot>=5?'ভালো হয়েছে, আরেকটু গুছিয়ে লেখো।':'নমুনা উত্তরটা মন দিয়ে পড়ে আবার লেখো।'):'এবার নিজেকে নম্বর দাও')+'</h2><p>প্রতিটি অংশের নমুনা উত্তর পড়ে তোমার উত্তরের সাথে মিলাও, তারপর সৎভাবে নম্বর বেছে নাও।</p><div class="acts">'
     +'<button class="btn pri" data-pact="save"'+(all&&!P.saved?'':' disabled')+'>'+(P.saved?'সংরক্ষিত হয়েছে':'নম্বর সংরক্ষণ করো')+'</button>'
     +'<button class="btn" data-pact="again">আবার লেখো</button>'+(P.i<cnt?'<a class="btn" href="#cqp-'+P.n+'-'+(P.i+1)+'">পরের প্রশ্ন'+IC.next+'</a>':chap(P.n+1)&&(chap(P.n+1).cq||[]).length?'<a class="btn" href="#cqp-'+(P.n+1)+'-1">পরের অধ্যায়'+IC.next+'</a>':'')+'</div></div></div>';}
  h+='<div class="cq cqp"><div class="cq-stem"><b>উদ্দীপক</b><p>'+esc(q.stem)+'</p></div><ol class="cq-parts">';
  q.parts.forEach(function(p,j){var k='কখগঘ'[j],m=MK[k];
    h+='<li><div class="cq-q"><span class="cq-k">'+k+'</span><span class="cq-t">'+esc(p[0])+'</span><span class="cq-m">'+bn(m)+'</span></div>';
    if(!P.done)h+='<textarea class="cqp-in" data-pj="'+j+'" rows="'+[2,3,5,7][j]+'" placeholder="তোমার উত্তর ('+bn(m)+' নম্বর)" aria-label="'+k+' অংশের উত্তর">'+esc(P.ans[j])+'</textarea>';
    else{h+=(P.ans[j].trim()?'<div class="cqp-mine"><small>তোমার উত্তর</small><p>'+esc(P.ans[j])+'</p></div>':'')+'<div class="cqp-model"><small>নমুনা উত্তর</small><p>'+esc(p[1])+'</p></div>'
      +'<div class="cqp-score"><span>নম্বর দাও</span>'+Array.apply(null,{length:m+1}).map(function(_,v){return '<button data-pm="'+j+'" data-v="'+v+'" aria-pressed="'+(P.marks[j]===v)+'">'+bn(v)+'</button>'}).join('')+'</div>'}
    h+='</li>'});
  h+='</ol></div>';
  if(!P.done)h+='<div class="acts" style="margin-top:18px"><button class="btn pri" data-pact="submit">জমা দাও ও নমুনা উত্তর দেখো</button></div>';
  view.innerHTML=h;
}
view.addEventListener('input',function(e){var t=e.target.closest('.cqp-in');if(t&&P)P.ans[+t.dataset.pj]=t.value});
view.addEventListener('click',function(e){if(!P)return;var t=e.target.closest('button');if(!t)return;
  if(t.dataset.pact==='submit'){cqpSubmit();return}
  if(t.dataset.pact==='again'){cqpStart(P.n,P.i);window.scrollTo(0,0);return}
  if(t.dataset.pact==='save'){var k=P.n+'-'+P.i,tot=cqpTotal(),r=mem.cqp[k]||{best:0,tries:0};r.best=Math.max(r.best,tot);r.last=tot;r.tries++;r.when=Date.now();mem.cqp[k]=r;save();P.saved=true;renderCqp();toast('নম্বর সংরক্ষিত হলো: '+bn(tot)+'/১০');return}
  if(t.dataset.pm!==undefined){P.marks[+t.dataset.pm]=+t.dataset.v;P.saved=false;var y=window.scrollY;renderCqp();window.scrollTo(0,y)}
});

/* ---- results ---- */
function day(t){var d=new Date(t);return bn(d.getDate())+'/'+bn(d.getMonth()+1)+'/'+bn(d.getFullYear())}
function pct(r,n){var p=Math.round(r/n*100);return '<span class="pill '+(p>=80?'g':p>=50?'m':'b')+'">'+bn(p)+'%</span>'}
function results(){
  Q=null;setK(0);
  var h='<h1 class="pg-h" style="font-size:34px">আমার ফলাফল</h1><p class="lead">পড়া, ফ্ল্যাশকার্ড আর এক্সামের হিসাব শুধু এই ডিভাইসের এই ব্রাউজারে জমা থাকে।</p><h2 class="h2"><span class="mk">অধ্যায়ভিত্তিক</span></h2><div class="tscroll"><table class="table"><thead><tr><th>অধ্যায়</th><th>পড়া</th><th>সেরা স্কোর</th><th>শেষবার</th><th>কতবার</th><th></th></tr></thead><tbody>';
  CH.forEach(function(c){var s=mem.ch[c.n],b=s&&sBest(s),l=s&&sLast(s);
    h+='<tr><td><a href="#ch-'+c.n+'">'+bn(c.n)+'. '+esc(c.name)+'</a></td><td>'+(mem.read[c.n]?'<span class="pill g">শেষ</span>':'—')+'</td><td>'+(s?bn(b[0])+'/'+bn(b[1])+' '+pct(b[0],b[1]):'—')+'</td><td>'+(s?bn(l[0])+'/'+bn(l[1]):'—')+'</td><td>'+(s?bn(s.tries):'—')+'</td><td><a class="btn" href="#quiz-'+c.n+'">'+(s?'আবার দাও':'এক্সাম দাও')+'</a></td></tr>'});
  h+='</tbody></table></div><h2 class="h2"><span class="mk">মডেল টেস্ট</span><a class="more btn pri" href="#model">নতুন মডেল টেস্ট</a></h2>';
  if(mem.model.length)h+='<div class="tscroll"><table class="table"><thead><tr><th>তারিখ</th><th>স্কোর</th><th>সময়</th></tr></thead><tbody>'+mem.model.map(function(m){return '<tr><td>'+day(m.when)+'</td><td>'+bn(m.r)+'/'+bn(m.n)+' '+pct(m.r,m.n)+'</td><td>'+clock(m.secs)+'</td></tr>'}).join('')+'</tbody></table></div>';
  else h+='<div class="empty">'+IC.model+'<div><b>মডেল টেস্টের ফলাফল এখানে জমা হবে</b>প্রথমটি দিলে স্কোর এখানে দেখা যাবে।</div></div>';
  var cqk=Object.keys(mem.cqp||{});h+='<h2 class="h2"><span class="mk">সৃজনশীল প্র্যাকটিস</span><a class="more btn" href="#cqp">প্র্যাকটিস করো</a></h2>';
  h+=cqk.length?'<div class="tscroll"><table class="table"><thead><tr><th>প্রশ্ন</th><th>সেরা</th><th>শেষবার</th><th>কতবার</th></tr></thead><tbody>'+cqk.sort(function(a,b){var x=a.split('-'),y=b.split('-');return x[0]-y[0]||x[1]-y[1]}).map(function(k){var r=mem.cqp[k],x=k.split('-');return '<tr><td><a href="#cqp-'+k+'">অধ্যায় '+bn(x[0])+', প্রশ্ন '+bn(x[1])+'</a></td><td>'+bn(r.best)+'/১০ '+pct(r.best,10)+'</td><td>'+bn(r.last)+'/১০</td><td>'+bn(r.tries)+'</td></tr>'}).join('')+'</tbody></table></div>':'<div class="empty">'+IC.pen+'<div><b>সৃজনশীল প্র্যাকটিসের নম্বর এখানে জমা হবে</b>একটি প্রশ্ন টাইমার ধরে লিখে নিজেকে নম্বর দাও।</div></div>';
  if(mem.model.length||Object.keys(mem.ch).length)h+='<div class="acts" style="margin-top:26px"><button class="btn" data-act="clear">এক্সামের সব ফলাফল মুছে ফেলো</button></div>';
  view.innerHTML=h;
}

/* ---- search ---- */
function hl(s,q){var i=s.toLowerCase().indexOf(q.toLowerCase());if(i<0)return esc(s);return esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length))}
function search(q){
  if(!ready())return comingSoon();
  Q=null;FC=null;CUR_N=0;clearInterval(tick);setK(0);markNav('');
  var ql=q.toLowerCase(),hits=[];
  CH.forEach(function(c,ix){
    var inName=c.name.toLowerCase().indexOf(ql)>=0, tp=c.topics.filter(function(t){return t.toLowerCase().indexOf(ql)>=0});
    var p=plain[ix],at=p.toLowerCase().indexOf(ql),cnt=0,k=at;while(k>=0){cnt++;k=p.toLowerCase().indexOf(ql,k+ql.length)}
    if(!inName&&!tp.length&&at<0)return;
    var snip=at>=0?(at>60?'…':'')+p.slice(Math.max(0,at-60),at+q.length+90)+'…':'';
    hits.push({c:c,score:(inName?100:0)+tp.length*20+cnt,snip:snip,cnt:cnt});
  });
  hits.sort(function(a,b){return b.score-a.score});
  view.innerHTML='<h1 style="font-size:30px">“'+esc(q)+'” খোঁজার ফলাফল</h1><p class="lead">'+(hits.length?bn(hits.length)+'টি অধ্যায়ে পাওয়া গেছে':'')+'</p>'
   +(hits.length?'<div class="sres">'+hits.map(function(x){return '<a class="k'+x.c.color+'" href="#ch-'+x.c.n+'"><small>অধ্যায় '+bn(x.c.n)+', '+SUBJ[x.c.subj]+(x.cnt?', নোটে '+bn(x.cnt)+' বার':'')+'</small><b>'+hl(x.c.name,q)+'</b>'+(x.snip?'<p>'+hl(x.snip,q)+'</p>':'')+'</a>'}).join('')+'</div>'
     :'<div class="empty">“'+esc(q)+'” কোনো অধ্যায়ে পাওয়া যায়নি। বানান একটু বদলে বা ছোট শব্দ দিয়ে খুঁজে দেখো।</div>');
}
var st=null;
qIn.addEventListener('input',function(){clearTimeout(st);var v=qIn.value.trim();st=setTimeout(function(){if(v)search(v);else route()},150)});
view.addEventListener('click',function(e){var a=e.target.closest('.sres a');if(!a)return;qIn.value='';if(a.getAttribute('href')===location.hash){e.preventDefault();route()}});

/* ---- videos & social ---- */
function ytId(u){u=String(u||'').trim();if(/^[\w-]{11}$/.test(u))return u;var m=u.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live|v)\/)([\w-]{11})/);return m?m[1]:''}
/* ---- videos: SITE settings + Google Sheet (published as CSV) ---- */
var VSHEET=[];
try{var vc=JSON.parse(localStorage.getItem('arifsloop-vsheet'));if(vc&&vc.u===SITE.videoSheet)VSHEET=vc.rows||[]}catch(e){}
function bnNum(x){return String(x==null?'':x).replace(/[০-৯]/g,function(d){return '০১২৩৪৫৬৭৮৯'.indexOf(d)}).trim()}
function csv(t){var R=[],r=[],f='',q=false,i,c;t=t.replace(/^﻿/,'');
  for(i=0;i<t.length;i++){c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"')q=true;else if(c===','){r.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;r.push(f);R.push(r);r=[];f=''}else f+=c}
  if(f||r.length){r.push(f);R.push(r)}return R}
var VCOL={cls:/^(শ্রেণি|শ্রেণী|class)/i,subj:/^(বিষয়|subject)/i,ch:/^(অধ্যায়|chapter)/i,cat:/^(ক্যাটাগরি|বিভাগ|category)/i,title:/^(শিরোনাম|ভিডিওর নাম|নাম|title)/i,url:/^(লিংক|লিঙ্ক|link|url)/i,show:/^(দেখাবে|show)/i,ord:/^(ক্রম|order)/i};
function sheetRows(t){var R=csv(t).filter(function(r){return r.some(function(x){return x.trim()})});if(!R.length)return [];
  var H=R[0].map(function(h){h=h.trim();for(var k in VCOL)if(VCOL[k].test(h))return k;return ''});
  return R.slice(1).map(function(r,i){var o={row:i};H.forEach(function(k,j){if(k)o[k]=(r[j]||'').trim()});
    var c=bnNum(o.cls);o.cls=/^9|10/.test(c)?9:/^[678]$/.test(c)?+c:0;
    o.subj=/আইসিটি|ict/i.test(o.subj||'')?'ict':/বিজ্ঞান|sci/i.test(o.subj||'')?'sci':'';o.ch=+bnNum(o.ch)||0;o.ord=o.ord?+bnNum(o.ord):NaN;
    o.hide=/^(না|no|n|0)$/i.test(o.show||'');return o}).filter(function(o){return /^https?:\/\//i.test(o.url||'')&&!o.hide})}
function loadSheet(){if(!SITE.videoSheet||!window.fetch)return;
  fetch(SITE.videoSheet,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){
    var rows=sheetRows(t),chg=JSON.stringify(rows)!==JSON.stringify(VSHEET);VSHEET=rows;
    try{localStorage.setItem('arifsloop-vsheet',JSON.stringify({u:SITE.videoSheet,rows:rows,t:Date.now()}))}catch(e){}
    if(chg&&!Q&&!P&&/^(home|videos|ch-\d+|$)/.test((location.hash||'').slice(1)))route();
  }).catch(function(){})}
/* ---- videos added from the admin panel (arif.html) — Firebase Firestore, public read only ---- */
var FBC=(typeof ARIFSLOOP_FIREBASE!=='undefined'&&ARIFSLOOP_FIREBASE)||{},VCLOUD=[],
    CLOUD_URL=FBC.apiKey&&FBC.projectId?'https://firestore.googleapis.com/v1/projects/'+encodeURIComponent(FBC.projectId)+'/databases/(default)/documents/public/videos?key='+encodeURIComponent(FBC.apiKey):'',
    CLOUD_AGE=0;
try{var cc0=JSON.parse(localStorage.getItem('arifsloop-vcloud'));if(cc0&&cc0.u===CLOUD_URL&&Array.isArray(cc0.rows)){VCLOUD=cc0.rows.map(cloudRow).filter(Boolean);CLOUD_AGE=+cc0.t||0}}catch(e){}
function fsDec(x){if(!x||typeof x!=='object')return null;if('stringValue' in x)return x.stringValue;if('integerValue' in x)return +x.integerValue;if('doubleValue' in x)return +x.doubleValue;if('booleanValue' in x)return !!x.booleanValue;
  if('arrayValue' in x)return ((x.arrayValue||{}).values||[]).map(fsDec);if('mapValue' in x){var o={},f=(x.mapValue||{}).fields||{};for(var k in f)o[k]=fsDec(f[k]);return o}return null}
function cloudRow(v){if(!v||typeof v!=='object')return null;var url=String(v.url||'').trim(),title=String(v.title||'').trim().slice(0,150);
  if(!/^https:\/\/([a-z]+\.)?(youtube\.com|youtu\.be|facebook\.com|fb\.watch|fb\.com)\//i.test(url)||!title)return null;
  var cls=[6,7,8,9].indexOf(+v.cls)>=0?+v.cls:0,ord=+v.ord;
  return {cls:cls,subj:cls?(v.subj==='ict'?'ict':'sci'):'',ch:cls?Math.max(0,Math.min(20,Math.floor(+v.ch)||0)):0,cat:String(v.cat||'').slice(0,60),title:title,url:url,
    ord:ord>=0&&ord<=9999?ord:NaN,row:1e7+Math.floor((+v.at||0)/1000)}}
function loadCloud(){if(!CLOUD_URL||!window.fetch)return;
  if(Date.now()-CLOUD_AGE<60000)return; /* ১ মিনিটের মধ্যে আবার আনার দরকার নেই */
  fetch(CLOUD_URL,{cache:'no-store',credentials:'omit',referrerPolicy:'strict-origin'}).then(function(r){if(r.status===404)return {};if(!r.ok)throw 0;return r.json()}).then(function(j){
    var raw=(fsDec((j.fields||{}).list)||[]).slice(0,2000),rows=raw.map(cloudRow).filter(Boolean),chg=JSON.stringify(rows)!==JSON.stringify(VCLOUD);VCLOUD=rows;
    try{localStorage.setItem('arifsloop-vcloud',JSON.stringify({u:CLOUD_URL,rows:raw,t:Date.now()}))}catch(e){}
    if(chg&&!Q&&!P&&/^(home|videos|ch-\d+|$)/.test((location.hash||'').slice(1)))route();
  }).catch(function(){})}
function fbUrl(u){return /(^|\.|\/\/)(facebook\.com|fb\.watch|fb\.com)/i.test(u||'')}
function allVideos(){
  var L=[];
  (SITE.myVideos||[]).forEach(function(v,i){if(v&&v.url)L.push({cls:0,subj:'',ch:0,cat:v.cat||'',title:v.title,url:v.url,ord:NaN,row:-1000+i})});
  (SITE.videos||[]).forEach(function(v,i){if(v&&v.url)L.push({cls:+v.cls||0,subj:v.subj||'sci',ch:+v.ch||0,cat:v.cat||'',title:v.title,url:v.url,ord:NaN,row:-500+i})});
  VSHEET.forEach(function(v){L.push(v)});
  VCLOUD.forEach(function(v){L.push(Object.assign({},v))});
  L.forEach(function(v){v.plat=fbUrl(v.url)?'fb':ytId(v.url)?'yt':'web';v.short=isShort(v)});
  /* same video in site.js and the sheet: keep the sheet row (added last) */
  var seen={};for(var i=L.length-1;i>=0;i--){var k=(fbUrl(L[i].url)?'':ytId(L[i].url))||L[i].url.replace(/[?#].*$/,'').replace(/\/$/,'');if(seen[k])L.splice(i,1);else seen[k]=1}
  /* newest first: rows lower in the sheet are newer; a number in ক্রম puts a video first */
  return L.sort(function(a,b){var x=isNaN(a.ord)?1e9:a.ord,y=isNaN(b.ord)?1e9:b.ord;return x-y||b.row-a.row});
}
function vids(){return allVideos().filter(function(v){return (!v.cls||v.cls===cur.cls)&&(!v.subj||v.subj===cur.subj)})}
function vcard(v){var id=v.plat==='yt'?ytId(v.url):'',t=esc(v.title||'ভিডিও'),c=v.ch&&chap(v.ch),pl=v.plat==='fb'?'ফেসবুকে':v.plat==='yt'?'ইউটিউবে':'';
  return '<a class="gv'+(v.short?' sh':'')+(c?' k'+c.color:'')+'" href="'+esc(vurl(v))+'" target="_blank" rel="noopener" aria-label="'+t+(pl?', '+pl+' দেখো':'')+'"><span class="sv-th">'+poster(v,id)+'<span class="sv-play">'+IC.playF+'</span>'
   +'<span class="gv-pl '+v.plat+'">'+(v.plat==='fb'?IC.fb+'Facebook':v.plat==='yt'?IC.yt+'YouTube':'ভিডিও')+'</span>'+(v.short?'<span class="sv-tag">'+(v.plat==='fb'?'রিলস':'শর্টস')+'</span>':'')+'</span>'
   +'<span class="gv-b">'+(c?'<small>অধ্যায় '+bn(c.n)+'</small>':v.cat?'<small>'+esc(v.cat)+'</small>':'')+'<b>'+t+'</b></span></a>'}
function sbtn(k,url,ic,label){return url?'<a class="soc '+k+'" href="'+esc(url)+'" target="_blank" rel="noopener">'+ic+'<span>'+label+'</span></a>':'<span class="soc '+k+' off" title="শীঘ্রই আসছে">'+ic+'<span>'+label+'</span><em>শীঘ্রই</em></span>'}
function social(){return '<div class="socials">'+sbtn('fb',SITE.facebook,IC.fb,'ফেসবুক পেজ')+sbtn('yt',SITE.youtube,IC.yt,'ইউটিউব চ্যানেল')+'</div>'}
function isShort(v){return /\/shorts\/|\/reels?\//i.test(v.url||'')}
function vurl(v){var id=fbUrl(v.url)?'':ytId(v.url);return id?(isShort(v)?'https://www.youtube.com/shorts/'+id:'https://www.youtube.com/watch?v='+id):v.url}
function poster(v,id){return '<span class="vposter'+(fbUrl(v.url)?' fbp':'')+'"><svg><use href="#logo"/></svg><i>'+esc(v.title||'ভিডিও')+'</i></span>'+(id?'<img src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">':'')}
function mycard(v){var id=fbUrl(v.url)?'':ytId(v.url),sh=isShort(v),t=esc(v.title||'ভিডিও');
  return '<a class="sv'+(sh?' sh':'')+'" href="'+esc(vurl(v))+'" target="_blank" rel="noopener" aria-label="'+t+'"><span class="sv-th">'+poster(v,id)+'<span class="sv-play">'+IC.playF+'</span>'+(sh?'<span class="sv-tag">শর্টস</span>':'')+'</span><b>'+t+'</b><span class="sv-yt">'+(fbUrl(v.url)?IC.fb+'ফেসবুকে দেখো':IC.yt+'ইউটিউবে দেখো')+'</span></a>'}
function studio(full){
  var V=vids(),S=V.filter(isShort),L=V.filter(function(v){return !isShort(v)});
  var head='<div class="st-head"><svg class="st-logo"><use href="#logo"/></svg><div><h2>ArifsLoop ভিডিও</h2><p>'+(V.length?bn(V.length)+'টি ভিডিও · ছোট ছোট ভিডিওতে বিজ্ঞানের কঠিন বিষয় সহজ করে':'ছোট ছোট ভিডিওতে বিজ্ঞানের কঠিন বিষয় সহজ করে')+'</p></div>'
   +'<div class="st-acts">'+sbtn('yt',SITE.youtube,IC.yt,'সাবস্ক্রাইব')+(full?'':'<a class="st-all" href="#videos">ভিডিও গ্যালারি'+IC.next+'</a>')+'</div></div>';
  var body='';
  if(!V.length)body='<p class="st-empty">শীঘ্রই নতুন ভিডিও আসছে।</p>';
  else{
    if(L.length){var f=L[0],fid=fbUrl(f.url)?'':ytId(f.url);
      body+='<a class="st-feat" href="'+esc(vurl(f))+'" target="_blank" rel="noopener"><span class="sv-th">'+poster(f,fid)+'<span class="sv-play big">'+IC.playF+'</span></span><span class="st-ft"><small>নতুন ভিডিও'+(f.ch&&chap(f.ch)?' · অধ্যায় '+bn(f.ch):'')+'</small><b>'+esc(f.title||'ভিডিও')+'</b><span class="sv-yt">'+(fbUrl(f.url)?IC.fb+'ফেসবুকে দেখো':IC.yt+'ইউটিউবে দেখো')+'</span></span></a>';
      if(L.length>1)body+='<div class="reel wide">'+L.slice(1,full?99:7).map(mycard).join('')+'</div>';}
    if(S.length){var reel='<div class="reel" id="reelS">'+(full?S:S.slice(0,10)).map(mycard).join('')+'</div>',nav=S.length>2?'<span class="reel-nav"><button data-reel="-1" aria-label="আগের শর্টস">‹</button><button data-reel="1" aria-label="পরের শর্টস">›</button></span>':'';
      if(!L.length)body+='<div class="st-split"><div class="st-note"><small>শর্টস</small><h3>ছোট ভিডিও, বড় ধারণা</h3><p>প্রতিটি শর্টসে বিজ্ঞানের একটি ধারণা, এক মিনিটের মধ্যে। ক্লাসের পড়া মনে রাখতে বা পরীক্ষার আগে ঝালিয়ে নিতে দেখে নাও।</p><p class="st-hint">ভিডিওতে চাপ দিলে ইউটিউবে খুলবে।</p>'+nav+'</div>'+reel+'</div>';
      else body+='<div class="st-sub"><h3>শর্টস</h3><span>এক মিনিটে একটি ধারণা</span>'+nav+'</div>'+reel;}
  }
  return '<section class="studio" aria-label="ArifsLoop ভিডিও">'+head+body+'</section>';
}
function followBox(){return '<div class="follow"><div><h2>আমাদের সাথে থাকো</h2><p>নতুন ভিডিও, নোট আর পরীক্ষার টিপস সবার আগে পেতে ফলো করো।</p></div>'+social()+'</div>'}
var VG='all';
function videos(cat){
  Q=null;setK(0);if(cat!==undefined)VG=cat;
  var V=vids(),cats=[],cc={};
  var vcat=function(v){var h=v.ch&&chap(v.ch);return v.cat?'c:'+v.cat:h?'':'c:সাধারণ'};
  V.forEach(function(v){if(v.ch&&chap(v.ch))cc['ch'+v.ch]=(cc['ch'+v.ch]||0)+1;var k=vcat(v);if(k){cc[k]=(cc[k]||0)+1;if(cats.indexOf(k)<0)cats.push(k)}});
  var ns=V.filter(function(v){return v.short}).length;
  if(VG!=='all'&&VG!=='short'&&!cc[VG]&&!/^ch\d+$/.test(VG))VG='all';
  if(/^ch/.test(VG)&&!chap(+VG.slice(2)))VG='all';
  var item=function(k,label,n,extra){return '<button data-vg="'+esc(k)+'" aria-pressed="'+(VG===k)+'" class="'+(n?'':'zero')+(extra||'')+'"><span>'+label+'</span><em>'+bn(n)+'</em></button>'};
  var side='<div class="vg-cats" role="group" aria-label="ভিডিওর ক্যাটাগরি">'+item('all','সব ভিডিও',V.length)+(ns?item('short','শর্টস ও রিলস',ns):'')
   +cats.map(function(k){return item(k,esc(k.slice(2)),cc[k])}).join('')
   +'<p class="vg-lbl">অধ্যায়ভিত্তিক</p>'+CH.map(function(c){return item('ch'+c.n,'<i>'+bn(c.n)+'</i>'+esc(c.name),cc['ch'+c.n]||0,' k'+c.color)}).join('')+'</div>';
  var list,title,sub='';
  if(VG==='all'){title='সব ভিডিও';list=V}
  else if(VG==='short'){title='শর্টস ও রিলস';list=V.filter(function(v){return v.short})}
  else if(/^ch/.test(VG)){var c=chap(+VG.slice(2));title='অধ্যায় '+bn(c.n)+': '+esc(c.name);sub='<a class="btn" href="#ch-'+c.n+'">'+IC.book+'নোট পড়ো</a><a class="btn" href="#quiz-'+c.n+'">'+IC.exam+'এক্সাম দাও</a>';list=V.filter(function(v){return v.ch===c.n})}
  else{title=esc(VG.slice(2));list=V.filter(function(v){return vcat(v)===VG})}
  var main='<div class="vg-head"><div><h2>'+title+'</h2><span>'+bn(list.length)+'টি ভিডিও</span></div>'+(sub?'<div class="vg-acts">'+sub+'</div>':'')+'</div>'
   +(list.length?'<div class="ggrid">'+list.map(vcard).join('')+'</div>':'<div class="vg-empty">'+IC.playF+'<p><b>এই ক্যাটাগরির ভিডিও শীঘ্রই আসছে।</b>নতুন ভিডিওর খবর পেতে ফেসবুক পেজে চোখ রাখো।</p></div>');
  view.innerHTML='<h1 class="pg-h" style="font-size:34px">ভিডিও গ্যালারি</h1><p class="lead">'+CLSN[cur.cls]+' শ্রেণির অধ্যায়ভিত্তিক ভিডিও ক্লাস আর ArifsLoop-এর শর্টস। ভিডিওতে চাপ দিলে ইউটিউব বা ফেসবুকে খুলবে।</p>'
   +'<div class="vg">'+side+'<div class="vg-main" id="vgMain">'+main+'</div></div>'+followBox();
}
view.addEventListener('click',function(e){var vg=e.target.closest('[data-vg]');if(vg){videos(vg.dataset.vg);var m=$('#vgMain');if(m&&window.innerWidth<900)m.scrollIntoView({behavior:'smooth',block:'start'});return}
  var rn=e.target.closest('[data-reel]');if(rn){var r=$('#reelS');if(r)r.scrollBy({left:+rn.dataset.reel*r.clientWidth*.8,behavior:'smooth'});return}
  var b=e.target.closest('.vthumb[data-yt]');if(!b)return;
  var f=document.createElement('iframe');f.className='vframe';f.src='https://www.youtube-nocookie.com/embed/'+b.getAttribute('data-yt')+'?autoplay=1&rel=0';
  f.title=b.getAttribute('aria-label');f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';f.allowFullscreen=true;b.replaceWith(f)});
$('#sideSocial').innerHTML=social();

/* ---- day / night ---- */
function themeNow(){return document.documentElement.getAttribute('data-theme')==='dark'?'dark':'light'}
function themeBtn(){var d=themeNow()==='dark',b=$('#themeBtn');b.innerHTML=d?IC.sun:IC.moon;b.setAttribute('aria-label',d?'দিনের রঙে যাও':'রাতের রঙে যাও');b.title=b.getAttribute('aria-label')}
$('#themeBtn').addEventListener('click',function(){var o={};try{o=JSON.parse(localStorage.getItem('arifsloop-prefs'))||{}}catch(e){}o.theme=themeNow()==='dark'?'light':'dark';var n=new Date(),u=new Date(n);u.setMinutes(0,0,0);if(n.getHours()<6)u.setHours(6);else if(n.getHours()<18)u.setHours(18);else{u.setDate(u.getDate()+1);u.setHours(6)}o.until=+u;try{localStorage.setItem('arifsloop-prefs',JSON.stringify(o))}catch(e){}if(window.applyPrefs)applyPrefs();else document.documentElement.setAttribute('data-theme',o.theme);themeBtn()});
themeBtn();setInterval(themeBtn,60000);

/* ---- copy protection (deterrent: blocks selecting, copying, saving and printing the content) ---- */
(function(){
  function editable(t){return t&&t.closest&&t.closest('input,textarea,[contenteditable="true"]')}
  ['copy','cut','contextmenu','dragstart','selectstart'].forEach(function(ev){document.addEventListener(ev,function(e){if(!editable(e.target)){e.preventDefault();if(ev==='copy'||ev==='cut')toast('এই সাইটের লেখা কপি করা যায় না।')}})});
  document.addEventListener('keydown',function(e){if(!(e.ctrlKey||e.metaKey))return;var k=(e.key||'').toLowerCase();
    if((k==='c'||k==='x'||k==='a')&&editable(e.target))return;
    if('acxspu'.indexOf(k)>=0&&k){e.preventDefault();if(k==='s'||k==='p')toast('এই পাতা সেভ বা প্রিন্ট করা যায় না।')}});
  window.addEventListener('beforeprint',function(){document.body.classList.add('noprint')});
})();

/* ---- coming soon ---- */
function comingSoon(){
  setK(0);
  var name=cur.subj==='sci'?CLSN[cur.cls]+' শ্রেণির বিজ্ঞান':CLSN[cur.cls]+' শ্রেণির তথ্য ও যোগাযোগ প্রযুক্তি (ICT)';
  view.innerHTML='<div class="home-course course" style="margin-bottom:10px">'+courseUI()+'</div><section class="soon"><svg class="big"><use href="#logo"/></svg><h1>'+name+' শীঘ্রই আসছে</h1><p>এই বিষয়ের অধ্যায়ভিত্তিক নোট, ফ্ল্যাশকার্ড, এক্সাম আর মডেল টেস্ট তৈরি হচ্ছে। ততক্ষণ বিজ্ঞান দিয়ে অনুশীলন চালিয়ে যাও।</p><button class="btn pri" data-subj="sci">'+CLSN[cur.cls]+' শ্রেণির বিজ্ঞান দেখো'+IC.next+'</button></section>';
}

/* ---- router ---- */
function route(){
  var id=(location.hash||'#home').slice(1),m;
  clearInterval(tick);clearInterval(ptick);if(!/^cqp-/.test((location.hash||'').slice(1)))P=null;
  if(qIn.value)qIn.value='';
  bar.classList.remove('searching');$('#sBtn').setAttribute('aria-expanded','false');
  if(!ready()){Q=null;FC=null;CUR_N=0;renderRail();comingSoon();markNav('home');window.scrollTo(0,0);return}
  if(LOADED!==ckey()){view.innerHTML='<p class="hint" style="padding:40px 0">লোড হচ্ছে…</p>';loadCourse().then(function(){renderRail();route()},function(){view.innerHTML='<div class="empty" style="margin-top:30px">'+IC.book+'<div><b>নোট লোড করা যায়নি</b>ইন্টারনেট সংযোগ দেখে পেজটি আবার খোলো।<div class="acts"><button class="btn pri" onclick="location.reload()">আবার চেষ্টা করো</button></div></div></div>'});return}
  var resume=RESUME;RESUME=null;
  if(!/^cards-/.test(id))FC=null;
  if(!/^ch-/.test(id))CUR_N=0;
  if((m=id.match(/^ch-(\d+)$/))&&chap(+m[1])){Q=null;chapter(+m[1]);markNav(id)}
  else if((m=id.match(/^quiz-(\d+)$/))&&chap(+m[1])){startChapter(+m[1]);markNav('ch-'+m[1])}
  else if((m=id.match(/^cards-(\d+)$/))&&chap(+m[1])){deck(+m[1]);markNav('cards')}
  else if(id==='cards'){cards();markNav('cards')}
  else if(id==='model'){model();markNav('model')}
  else if(id==='results'){results();markNav('results')}
  else if(id==='bank'){Q=null;bank();markNav('bank')}
  else if(id==='cqp'){cqpList();markNav('cqp')}
  else if((m=id.match(/^cqp-(\d+)-(\d+)$/))&&chap(+m[1])){Q=null;cqpStart(+m[1],+m[2]);markNav('cqp')}
  else if((m=id.match(/^bank-(\d+)(-cq)?$/))&&chap(+m[1])){Q=null;bankCh(+m[1],m[2]?'cq':'mcq');markNav('bank')}
  else if(id==='videos'){videos('all');markNav('videos')}
  else if((m=id.match(/^videos-ch(\d+)$/))){videos('ch'+m[1]);markNav('videos')}
  else{Q=null;home();markNav('home')}
  window.scrollTo(0,0);
  if(resume&&CUR_N===resume.n&&resume.y>0&&resume.y<.96)requestAnimationFrame(function(){setTimeout(function(){window.scrollTo(0,resume.y*(document.documentElement.scrollHeight-innerHeight))},60)});
  onScroll();
}
window.addEventListener('hashchange',route);
loadSheet();loadCloud();
loadCourse().then(function(){renderRail();route()},function(){renderRail();route()});
})();
