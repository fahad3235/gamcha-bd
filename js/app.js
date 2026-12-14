"use strict";
/* Gamcha BD — offline bilingual guide + check-pattern designer. No network, no tracking. */
const FACTS=[
 {big:"GI",en:["Sirajganj gamcha is GI-recognised","Sirajganj's gamcha (and lungi) received a Geographical Indication certificate on 30 April 2025, among 24 new Bangladeshi GI products; some GI lists record the registration year as 2024."],
  bn:["সিরাজগঞ্জের গামছা GI স্বীকৃত","সিরাজগঞ্জের গামছা (ও লুঙ্গি) ৩০ এপ্রিল ২০২৫-এ ২৪টি নতুন GI পণ্যের সঙ্গে ভৌগোলিক নির্দেশক সনদ পায়; কিছু তালিকায় নিবন্ধনের বছর ২০২৪ লেখা আছে।"],src:"Voice7 News / UNB GI reporting, 2025"},
 {big:"150×75 cm",en:["A typical gamcha's size","A typical gamcha is roughly 150 cm long and 75 cm wide (about 60×30 inches) — sizes vary by region and maker, so treat this as typical, not a standard."],
  bn:["সাধারণ গামছার মাপ","সাধারণ গামছা প্রায় ১৫০ সেমি লম্বা ও ৭৫ সেমি চওড়া (প্রায় ৬০×৩০ ইঞ্চি) — অঞ্চল ও কারিগরভেদে মাপ বদলায়, তাই এটি প্রচলিত মাপ, নির্দিষ্ট মান নয়।"],src:"General gamcha references"},
 {big:"Plain weave",en:["Checks are woven, not printed","Yarn is dyed before weaving; coloured warp and weft bands cross in a simple plain weave (one thread over, one under), and the checks appear where the bands meet."],
  bn:["চেক ছাপা নয়, বোনা","সুতা বোনার আগেই রং করা হয়; রঙিন টানা ও পড়েনের ব্যান্ড সাধারণ প্লেইন বুননে (এক সুতা ওপরে, এক সুতা নিচে) পরস্পরকে ছেদ করে, আর যেখানে ব্যান্ড মেলে সেখানেই চেক তৈরি হয়।"],src:"Handloom references"},
 {big:"90 min",en:["One thaan, about 90 minutes","The Daily Star reported that an expert tati (weaver) takes about 90 minutes to produce one spread (thaan) of gamcha."],
  bn:["এক থান, প্রায় ৯০ মিনিট","দ্য ডেইলি স্টারের প্রতিবেদন অনুযায়ী একজন দক্ষ তাঁতির এক থান গামছা বুনতে প্রায় ৯০ মিনিট লাগে।"],src:"The Daily Star, 'The Story of Gamccha'"},
 {big:"4 hubs",en:["Four famous gamcha trade areas","Baburhat in Narsingdi, Shahjadpur haat in Sirajganj, Kumarkhali in Kushtia and Gournadi in Barishal are widely known for colourful gamcha, though the industry exists in every district."],
  bn:["চারটি বিখ্যাত গামছা বাণিজ্য এলাকা","নরসিংদীর বাবুরহাট, সিরাজগঞ্জের শাহজাদপুর হাট, কুষ্টিয়ার কুমারখালী ও বরিশালের গৌরনদী রঙিন গামছার জন্য বিখ্যাত, যদিও এই শিল্প সব জেলাতেই আছে।"],src:"The Daily Star, 'The Story of Gamccha'"},
 {big:"Chaitra–Jaishtha",en:["Peak season is high summer","Peak gamcha production runs through Chaitra, Baishakh and Jaishtha — the hot months, when a thin, fast-drying towel earns its keep."],
  bn:["ভরা মৌসুম গ্রীষ্মে","গামছা উৎপাদনের ভরা মৌসুম চৈত্র, বৈশাখ ও জ্যৈষ্ঠ — গরমের মাসগুলো, যখন পাতলা ও দ্রুত-শুকানো তোয়ালের কদর সবচেয়ে বেশি।"],src:"The Daily Star, 'The Story of Gamccha'"}];
const STYLES=[
 {id:"sirajganj",en:["Sirajganj","Tight checks, classically red-and-white or blue-and-white; GI-recognised since the 2025 certificate round."],bn:["সিরাজগঞ্জ","ঘন চেক, ধ্রুপদি লাল-সাদা বা নীল-সাদা; ২০২৫ সালের সনদ পর্ব থেকে GI স্বীকৃত।"],tags:["gi","red","blue","check"]},
 {id:"kushtia",en:["Kushtia","Half-inch checks in four or five colours — among the most colourful gamchas in the country."],bn:["কুষ্টিয়া","আধা-ইঞ্চি চেকে চার-পাঁচটি রং — দেশের সবচেয়ে রঙিন গামছাগুলোর একটি।"],tags:["colourful","small-check"]},
 {id:"kumarkhali",en:["Kumarkhali dobi","Thick-textured 'dobi' gamcha; unusually, these come in stripes rather than checks. Large size; red, blue and yellow shades are preferred locally."],bn:["কুমারখালীর ডবি","মোটা বুননের 'ডবি' গামছা; ব্যতিক্রমীভাবে এগুলো চেকের বদলে ডোরাকাটা হয়। বড় মাপের; স্থানীয়ভাবে লাল, নীল ও হলুদ রং পছন্দের।"],tags:["stripes","thick"]},
 {id:"barishal",en:["Barishal jhuri","Red gamchas with 'jhuri' checks — tiny, condensed checks."],bn:["বরিশালের ঝুরি","লাল গামছায় 'ঝুরি' চেক — ছোট ছোট ঘন চেক।"],tags:["red","tiny-check"]},
 {id:"jhalakathi",en:["Jhalakathi","Greenish base with large checks; large checks are quicker to make and sell cheaper."],bn:["ঝালকাঠি","সবুজাভ জমিনে বড় চেক; বড় চেক বুনতে সহজ বলে দামও কম।"],tags:["green","large-check"]},
 {id:"sylhet",en:["Sylhet Manipuri","Very large gamchas woven by Manipuri weavers, with thin borders and small checks."],bn:["সিলেটের মণিপুরি","মণিপুরি তাঁতিদের বোনা খুব বড় গামছা, সরু পাড় ও ছোট চেকসহ।"],tags:["large","border"]},
 {id:"hills",en:["Hill districts","Thick texture (rayon is used), with small checks or dots."],bn:["পার্বত্য জেলা","মোটা বুনন (রেয়ন ব্যবহার হয়), ছোট চেক বা ডটসহ।"],tags:["thick","dots"]}];
const STEPS={
 en:["Dye the yarn first — colour goes into the hank before weaving, which is why checks do not fade like prints. Traditional dyes included indigo, lac, madder and turmeric.",
     "Warp the loom — coloured warp threads are wound in the planned band sequence.",
     "Weave plain weave — the weft shuttle crosses over-under; coloured weft bands crossing coloured warp bands create the checks.",
     "Finish with fringe — warp ends at the short edges are left loose or knotted instead of hemmed."],
 bn:["আগে সুতা রং করুন — বোনার আগেই গোছায় রং ধরে, তাই চেক ছাপার মতো ফিকে হয় না। ঐতিহ্যবাহী রঙের মধ্যে ছিল নীল, লাক্ষা, মঞ্জিষ্ঠা ও হলুদ।",
     "তাঁতে টানা সাজান — পরিকল্পিত ব্যান্ডের ক্রমে রঙিন টানা সুতা জড়ানো হয়।",
     "প্লেইন বুনন বুনুন — পড়েনের মাকু ওপরে-নিচে যায়; রঙিন পড়েন ব্যান্ড রঙিন টানা ব্যান্ডকে ছেদ করলেই চেক তৈরি হয়।",
     "ঝালর দিয়ে শেষ করুন — ছোট প্রান্তে টানা সুতার শেষাংশ সেলাই না করে খোলা বা গিঁট বাঁধা রাখা হয়।"]};
const USES={en:["Towel after a bath or river dip — thin cotton dries fast in humid heat","Head wrap / pagri against sun and dust","Shoulder cloth for farmers, rickshaw-pullers and boatmen","Tablecloth, cushion covers and guest napkins (designer Bibi Russell's Prabartana popularised gamcha cloth in fashion from 1989)","Scarves, shirts, bags and home textiles in modern fashion"],
 bn:["গোসল বা নদীতে ডুবের পর তোয়ালে — পাতলা সুতি আর্দ্র গরমে দ্রুত শুকায়","রোদ ও ধুলো থেকে বাঁচতে মাথায় পাগড়ি","কৃষক, রিকশাচালক ও মাঝির কাঁধের কাপড়","টেবিলক্লথ, কুশন কভার ও অতিথির ন্যাপকিন (ডিজাইনার বিবি রাসেলের প্রবর্তনা ১৯৮৯ সাল থেকে ফ্যাশনে গামছা কাপড় জনপ্রিয় করে)","আধুনিক ফ্যাশনে স্কার্ফ, শার্ট, ব্যাগ ও গৃহসজ্জার কাপড়"]};
const PRESETS=[
 {name:{en:"Lal-Shada (red-white)",bn:"লাল-সাদা"},a:"#b3271e",b:"#ffffff",c:"#b3271e",size:26,type:"check",border:true,fringe:true},
 {name:{en:"Shobuj-Lal (green-red)",bn:"সবুজ-লাল"},a:"#17603a",b:"#f5eeda",c:"#b3271e",size:30,type:"check",border:true,fringe:true},
 {name:{en:"Nil-Shada (blue-white)",bn:"নীল-সাদা"},a:"#1d4e89",b:"#ffffff",c:"#e8a13a",size:20,type:"check",border:false,fringe:true},
 {name:{en:"Kumarkhali dobi stripes",bn:"কুমারখালীর ডবি ডোরা"},a:"#b3271e",b:"#e8a13a",c:"#1d4e89",size:34,type:"stripe",border:true,fringe:false}];
const QUIZ=[
 {q:{en:"Sirajganj's gamcha received its GI certificate in which year?",bn:"সিরাজগঞ্জের গামছা কোন সালে GI সনদ পায়?"},opts:[{en:"2025",bn:"২০২৫"},{en:"2013",bn:"২০১৩"},{en:"1998",bn:"১৯৯৮"}],a:0},
 {q:{en:"Gamcha checks are made by…",bn:"গামছার চেক তৈরি হয়…"},opts:[{en:"Printing on white cloth",bn:"সাদা কাপড়ে ছাপা দিয়ে"},{en:"Weaving yarn dyed before weaving",bn:"বোনার আগে রং করা সুতা বুনে"},{en:"Embroidery",bn:"সূচিকর্ম দিয়ে"}],a:1},
 {q:{en:"The weave of a gamcha is…",bn:"গামছার বুনন হলো…"},opts:[{en:"Plain weave",bn:"প্লেইন বুনন"},{en:"Satin weave",bn:"সাটিন বুনন"},{en:"Knitting",bn:"নিটিং"}],a:0},
 {q:{en:"'Jhuri' tiny condensed checks are associated with…",bn:"'ঝুরি' ছোট ঘন চেক কোন এলাকার?"},opts:[{en:"Barishal",bn:"বরিশাল"},{en:"Sylhet",bn:"সিলেট"},{en:"Jhalakathi",bn:"ঝালকাঠি"}],a:0},
 {q:{en:"Kumarkhali 'dobi' gamcha is unusual because it is…",bn:"কুমারখালীর 'ডবি' গামছা ব্যতিক্রমী কারণ এটি…"},opts:[{en:"Striped, not checked",bn:"চেক নয়, ডোরাকাটা"},{en:"Made of silk",bn:"রেশমের তৈরি"},{en:"Round",bn:"গোল"}],a:0},
 {q:{en:"An expert weaver takes about how long for one thaan?",bn:"একজন দক্ষ তাঁতির এক থান বুনতে প্রায় কতক্ষণ লাগে?"},opts:[{en:"10 minutes",bn:"১০ মিনিট"},{en:"90 minutes",bn:"৯০ মিনিট"},{en:"3 days",bn:"৩ দিন"}],a:1},
 {q:{en:"Peak gamcha production season is…",bn:"গামছা উৎপাদনের ভরা মৌসুম…"},opts:[{en:"Chaitra–Jaishtha (summer)",bn:"চৈত্র–জ্যৈষ্ঠ (গ্রীষ্ম)"},{en:"Poush–Magh (winter)",bn:"পৌষ–মাঘ (শীত)"},{en:"Shraban only",bn:"শুধু শ্রাবণ"}],a:0},
 {q:{en:"A typical gamcha measures about…",bn:"সাধারণ গামছার মাপ প্রায়…"},opts:[{en:"50×50 cm",bn:"৫০×৫০ সেমি"},{en:"150×75 cm",bn:"১৫০×৭৫ সেমি"},{en:"300×200 cm",bn:"৩০০×২০০ সেমি"}],a:1}];
const T={
 en:{sub:"The checked cotton cloth of Bengal — guide, pattern lab & log",tabs:["Guide","Regional styles","Pattern lab","My collection","Quiz","Data"],
  facts:"Verified facts",how:"How a gamcha is made",uses:"What people use it for",search:"Search styles (try: stripes, red, GI)…",
  labNote:"Design your own check. The preview weaves warp × weft bands exactly like a loom: where two colours cross, they blend.",
  colA:"Warp colour A",colB:"Ground colour B",colC:"Accent colour C",size:"Check size",type:"Pattern",check:"Checks",stripe:"Stripes (dobi)",
  border:"Border band",fringe:"Fringe ends",random:"Randomise",save:"Save design",designName:"Design name",saved:"Saved designs",load:"Load",del:"Delete",
  spec:"Weaver's spec",place:"Where did you get it? (required)",date:"Date",colours:"Colours",notes:"Notes",add:"Add to collection",
  emptyLog:"No gamchas logged yet. Add your first one above.",emptySaved:"No saved designs yet.",best:"Best score",score:"Score",
  export:"Export JSON",import:"Import JSON",erase:"Erase all data",eraseHint:"Type DELETE to erase designs, collection and quiz best.",
  foot:"Sources: The Daily Star 'The Story of Gamccha'; Voice7 News & UNB GI reporting (2025); general handloom references. Sizes are typical, not standards. Everything runs offline; your designs and log stay in this browser.",
  errPlace:"Place is required.",errDate:"Date cannot be in the future.",errName:"Give the design a name.",errImport:"That file is not valid Gamcha BD data.",errErase:"Type DELETE exactly to erase.",done:"Done."},
 bn:{sub:"বাংলার চেক-কাটা সুতি কাপড় — গাইড, প্যাটার্ন ল্যাব ও লগ",tabs:["গাইড","আঞ্চলিক ধরন","প্যাটার্ন ল্যাব","আমার সংগ্রহ","কুইজ","ডেটা"],
  facts:"যাচাইকৃত তথ্য",how:"গামছা যেভাবে তৈরি হয়",uses:"মানুষ যা কাজে ব্যবহার করে",search:"ধরন খুঁজুন (যেমন: ডোরা, লাল, GI)…",
  labNote:"নিজের চেক ডিজাইন করুন। প্রিভিউতে তাঁতের মতোই টানা × পড়েন ব্যান্ড বোনা হয়: যেখানে দুটি রং মেলে, সেখানে রং মিশে যায়।",
  colA:"টানার রং A",colB:"জমিনের রং B",colC:"অ্যাকসেন্ট রং C",size:"চেকের মাপ",type:"প্যাটার্ন",check:"চেক",stripe:"ডোরা (ডবি)",
  border:"পাড়ের ব্যান্ড",fringe:"ঝালর প্রান্ত",random:"এলোমেলো করুন",save:"ডিজাইন সংরক্ষণ",designName:"ডিজাইনের নাম",saved:"সংরক্ষিত ডিজাইন",load:"লোড",del:"মুছুন",
  spec:"তাঁতির স্পেসিফিকেশন",place:"কোথা থেকে পেয়েছেন? (আবশ্যক)",date:"তারিখ",colours:"রং",notes:"নোট",add:"সংগ্রহে যোগ করুন",
  emptyLog:"এখনো কোনো গামছা লগ করা হয়নি। ওপরে প্রথমটি যোগ করুন।",emptySaved:"এখনো কোনো সংরক্ষিত ডিজাইন নেই।",best:"সেরা স্কোর",score:"স্কোর",
  export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব ডেটা মুছুন",eraseHint:"ডিজাইন, সংগ্রহ ও কুইজের সেরা স্কোর মুছতে DELETE লিখুন।",
  foot:"সূত্র: দ্য ডেইলি স্টার 'The Story of Gamccha'; Voice7 News ও UNB-এর GI প্রতিবেদন (২০২৫); সাধারণ তাঁত তথ্যসূত্র। মাপগুলো প্রচলিত, নির্দিষ্ট মান নয়। সবকিছু অফলাইনে চলে; আপনার ডিজাইন ও লগ এই ব্রাউজারেই থাকে।",
  errPlace:"জায়গা আবশ্যক।",errDate:"তারিখ ভবিষ্যতের হতে পারবে না।",errName:"ডিজাইনের একটি নাম দিন।",errImport:"এই ফাইলটি বৈধ Gamcha BD ডেটা নয়।",errErase:"মুছতে ঠিক DELETE লিখুন।",done:"হয়ে গেছে।"}};
/* ---- pure helpers (unit-tested) ---- */
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
function num(n,lang){return lang==="bn"?bnDigits(n):String(n);}
function searchStyles(q){q=(q||"").trim().toLowerCase();if(!q)return STYLES.slice();
 return STYLES.filter(s=>(s.en[0]+" "+s.en[1]+" "+s.bn[0]+" "+s.tags.join(" ")).toLowerCase().includes(q));}
function validateLog(e,today){if(!e||!String(e.place||"").trim())return "place";
 if(e.date&&e.date>today)return "date";return null;}
function validateDesign(d){if(!d||!String(d.name||"").trim())return "name";
 if(!/^#[0-9a-f]{6}$/i.test(d.a||"")||!/^#[0-9a-f]{6}$/i.test(d.b||"")||!/^#[0-9a-f]{6}$/i.test(d.c||""))return "colour";
 if(!(d.size>=8&&d.size<=64))return "size";if(d.type!=="check"&&d.type!=="stripe")return "type";return null;}
function blend(hex1,hex2){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const a=p(hex1),b=p(hex2);return "#"+a.map((v,i)=>Math.round((v+b[i])/2).toString(16).padStart(2,"0")).join("");}
function specText(d,lang){const t=T[lang];
 return `${t.spec}: ${d.type==="stripe"?t.stripe:t.check} · A ${d.a} · B ${d.b} · C ${d.c} · ${t.size} ${num(d.size,lang)}px · ${t.border}: ${d.border?"✓":"—"} · ${t.fringe}: ${d.fringe?"✓":"—"}`;}
function quizScore(answers){return answers.reduce((s,a,i)=>s+(a===QUIZ[i].a?1:0),0);}
function parseImport(text){try{const o=JSON.parse(text);
 if(!o||o.app!=="gamcha-bd"||!Array.isArray(o.designs)||!Array.isArray(o.log))return null;
 if(o.designs.some(d=>validateDesign(d)))return null;
 if(o.log.some(e=>validateLog(e,"9999-12-31")))return null;
 return {designs:o.designs,log:o.log,best:Math.max(0,Math.min(QUIZ.length,+o.best||0))};}catch(e){return null;}}
if(typeof module!=="undefined"&&module.exports){module.exports={FACTS,STYLES,PRESETS,QUIZ,T,bnDigits,num,searchStyles,validateLog,validateDesign,blend,specText,quizScore,parseImport};}
/* ---- browser app ---- */
if(typeof document!=="undefined"){
let lang=localStorage.getItem("gamcha-lang")||"en",tab=0;
let design={...PRESETS[0],name:""};
let designs=JSON.parse(localStorage.getItem("gamcha-designs")||"[]");
let log=JSON.parse(localStorage.getItem("gamcha-log")||"[]");
let best=+localStorage.getItem("gamcha-best")||0,answers=Array(QUIZ.length).fill(-1);
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const save=()=>{localStorage.setItem("gamcha-designs",JSON.stringify(designs));localStorage.setItem("gamcha-log",JSON.stringify(log));localStorage.setItem("gamcha-best",best);};
function drawCloth(cv,d){const ctx=cv.getContext("2d"),W=cv.width,H=cv.height,s=d.size;
 const seq=[d.a,d.b,d.b,d.c,d.b,d.b]; // band sequence across warp and weft
 for(let y=0;y<H;y+=s)for(let x=0;x<W;x+=s){
   const warp=seq[Math.floor(x/s)%seq.length];
   const weft=d.type==="stripe"?warp:seq[Math.floor(y/s)%seq.length];
   ctx.fillStyle=blend(warp,weft);ctx.fillRect(x,y,s,s);}
 ctx.strokeStyle="rgba(0,0,0,.08)";for(let x=0;x<=W;x+=s){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
 if(d.border){ctx.fillStyle=d.c;ctx.fillRect(0,0,W,10);ctx.fillRect(0,H-10,W,10);ctx.fillRect(0,0,10,H);ctx.fillRect(W-10,0,10,H);}
 if(d.fringe){ctx.strokeStyle=d.a;ctx.lineWidth=2;for(let x=6;x<W;x+=12){ctx.beginPath();ctx.moveTo(x,H);ctx.lineTo(x,H+0);ctx.stroke();
   ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,14);ctx.stroke();ctx.beginPath();ctx.moveTo(x,H-14);ctx.lineTo(x,H);ctx.stroke();}}}
function render(){const t=T[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("subtitle").textContent=t.sub;$("langBtn").textContent=lang==="bn"?"English":"বাংলা";$("foot").textContent=t.foot;
 $("tabs").innerHTML=t.tabs.map((x,i)=>`<button class="${i===tab?"on":""}" data-tab="${i}">${x}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;render();});
 const m=$("main");
 if(tab===0){m.innerHTML=`<h2>${t.facts}</h2><div class="grid">${FACTS.map(f=>
   `<div class="card"><div class="big">${esc(num(f.big,lang))}</div><h3>${esc(f[lang][0])}</h3><p>${esc(f[lang][1])}</p><p class="src">${esc(f.src)}</p></div>`).join("")}</div>
  <h2>${t.how}</h2><div class="card"><ol class="steps">${STEPS[lang].map(s=>`<li>${esc(s)}</li>`).join("")}</ol></div>
  <h2>${t.uses}</h2><div class="card">${USES[lang].map(u=>`<p>• ${esc(u)}</p>`).join("")}</div>`;}
 else if(tab===1){m.innerHTML=`<input id="q" type="search" placeholder="${esc(t.search)}" aria-label="search"><div class="grid" id="list"></div>`;
  const draw=q=>{$("list").innerHTML=searchStyles(q).map(s=>`<div class="card"><h3>${esc(s[lang][0])}</h3><p>${esc(s[lang][1])}</p>${s.tags.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>`).join("")||`<p>${esc(t.emptyLog)}</p>`;};
  draw("");$("q").oninput=e=>draw(e.target.value);}
 else if(tab===2){m.innerHTML=`<p>${esc(t.labNote)}</p>
  <div id="presets">${PRESETS.map((p,i)=>`<span class="preset" data-p="${i}" title="${esc(p.name[lang])}" style="background:repeating-linear-gradient(0deg,${p.a}88 0 13px,transparent 13px 26px),repeating-linear-gradient(90deg,${p.c}88 0 13px,${p.b} 13px 26px)"></span>`).join("")}</div>
  <canvas id="cloth" width="640" height="420"></canvas><p class="src" id="spec"></p>
  <div class="colors">
   <label>${t.colA}<input type="color" id="ca" value="${design.a}"></label>
   <label>${t.colB}<input type="color" id="cb" value="${design.b}"></label>
   <label>${t.colC}<input type="color" id="cc" value="${design.c}"></label>
   <label>${t.type}<select id="ctype"><option value="check" ${design.type==="check"?"selected":""}>${t.check}</option><option value="stripe" ${design.type==="stripe"?"selected":""}>${t.stripe}</option></select></label>
  </div>
  <label>${t.size}: <span id="szv">${num(design.size,lang)}</span></label>
  <input type="range" id="csize" min="8" max="64" value="${design.size}">
  <label><input type="checkbox" id="cborder" ${design.border?"checked":""} style="width:auto"> ${t.border}</label>
  <label><input type="checkbox" id="cfringe" ${design.fringe?"checked":""} style="width:auto"> ${t.fringe}</label><br>
  <button class="ghost" id="rand">${t.random}</button>
  <div class="row"><div><label>${t.designName}</label><input id="dname" value="${esc(design.name||"")}"></div>
  <div><br><button class="act" id="dsave">${t.save}</button></div></div><p class="err" id="derr"></p>
  <h2>${t.saved}</h2><div id="savedList">${designs.length?designs.map((d,i)=>`<div class="card"><h3>${esc(d.name)}</h3><p class="src">${esc(specText(d,lang))}</p><button class="ghost" data-load="${i}">${t.load}</button><button class="ghost" data-del="${i}">${t.del}</button></div>`).join(""):`<p>${esc(t.emptySaved)}</p>`}</div>`;
  const upd=()=>{drawCloth($("cloth"),design);$("spec").textContent=specText(design,lang);$("szv").textContent=num(design.size,lang);};
  upd();
  $("ca").oninput=e=>{design.a=e.target.value;upd();};$("cb").oninput=e=>{design.b=e.target.value;upd();};
  $("cc").oninput=e=>{design.c=e.target.value;upd();};$("ctype").onchange=e=>{design.type=e.target.value;upd();};
  $("csize").oninput=e=>{design.size=+e.target.value;upd();};
  $("cborder").onchange=e=>{design.border=e.target.checked;upd();};$("cfringe").onchange=e=>{design.fringe=e.target.checked;upd();};
  document.querySelectorAll("[data-p]").forEach(el=>el.onclick=()=>{design={...PRESETS[+el.dataset.p],name:PRESETS[+el.dataset.p].name[lang]};render();});
  $("rand").onclick=()=>{const rnd=()=>"#"+Math.floor(Math.random()*0xffffff).toString(16).padStart(6,"0");
    design={...design,a:rnd(),b:rnd(),c:rnd(),size:12+Math.floor(Math.random()*40)};render();};
  $("dsave").onclick=()=>{design.name=$("dname").value.trim();const v=validateDesign(design);
    if(v){$("derr").textContent=t.errName;return;}designs.push({...design});save();render();};
  document.querySelectorAll("[data-load]").forEach(el=>el.onclick=()=>{design={...designs[+el.dataset.load]};render();});
  document.querySelectorAll("[data-del]").forEach(el=>el.onclick=()=>{designs.splice(+el.dataset.del,1);save();render();});}
 else if(tab===3){const today=new Date().toISOString().slice(0,10);
  m.innerHTML=`<div class="row"><div><label>${t.place}</label><input id="lplace"></div>
   <div><label>${t.date}</label><input id="ldate" type="date" max="${today}" value="${today}"></div></div>
   <label>${t.colours}</label><input id="lcol"><label>${t.notes}</label><textarea id="lnotes" rows="2"></textarea>
   <button class="act" id="ladd">${t.add}</button><p class="err" id="lerr"></p>
   <div class="grid">${log.length?log.map((e,i)=>`<div class="card"><h3>${esc(e.place)}</h3><p>${esc(num(e.date||"",lang))} · ${esc(e.colours||"")}</p><p>${esc(e.notes||"")}</p><button class="ghost" data-ldel="${i}">${t.del}</button></div>`).join(""):`<p>${esc(t.emptyLog)}</p>`}</div>`;
  $("ladd").onclick=()=>{const e={place:$("lplace").value.trim(),date:$("ldate").value,colours:$("lcol").value.trim(),notes:$("lnotes").value.trim()};
    const v=validateLog(e,today);if(v){$("lerr").textContent=v==="place"?t.errPlace:t.errDate;return;}
    log.unshift(e);save();render();};
  document.querySelectorAll("[data-ldel]").forEach(el=>el.onclick=()=>{log.splice(+el.dataset.ldel,1);save();render();});}
 else if(tab===4){m.innerHTML=QUIZ.map((q,i)=>`<div class="card" style="margin-bottom:12px"><h3>${num(i+1,lang)}. ${esc(q.q[lang])}</h3>
   ${q.opts.map((o,j)=>`<button class="quizopt ${answers[i]>=0?(j===q.a?"right":answers[i]===j?"wrong":""):""}" data-q="${i}" data-o="${j}">${esc(o[lang])}</button>`).join("")}</div>`).join("")+
   `<p class="ok" id="qscore">${t.score}: ${num(quizScore(answers),lang)}/${num(QUIZ.length,lang)} · ${t.best}: ${num(best,lang)}/${num(QUIZ.length,lang)}</p>`;
  document.querySelectorAll(".quizopt").forEach(b=>b.onclick=()=>{answers[+b.dataset.q]=+b.dataset.o;
    if(answers.every(a=>a>=0)){best=Math.max(best,quizScore(answers));save();}render();});}
 else{m.innerHTML=`<div class="card"><button class="act" id="exp">${t.export}</button>
   <label>${t.import}<input type="file" id="imp" accept=".json,application/json"></label>
   <p class="err" id="ierr"></p><hr><p>${esc(t.eraseHint)}</p>
   <input id="eraseBox" placeholder="DELETE"><button class="ghost" id="eraseBtn">${t.erase}</button>
   <p class="ok" id="dmsg"></p></div>`;
  $("exp").onclick=()=>{const blob=new Blob([JSON.stringify({app:"gamcha-bd",designs,log,best},null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="gamcha-bd.json";a.click();URL.revokeObjectURL(a.href);};
  $("imp").onchange=async e=>{const f=e.target.files[0];if(!f)return;const parsed=parseImport(await f.text());
    if(!parsed){$("ierr").textContent=t.errImport;return;}designs=parsed.designs;log=parsed.log;best=parsed.best;save();$("dmsg").textContent=t.done;};
  $("eraseBtn").onclick=()=>{if($("eraseBox").value!=="DELETE"){$("ierr").textContent=t.errErase;return;}
    designs=[];log=[];best=0;answers=Array(QUIZ.length).fill(-1);save();$("dmsg").textContent=t.done;};}
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("gamcha-lang",lang);render();};
render();
}
