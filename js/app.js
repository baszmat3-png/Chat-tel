var DEF={sa:"friends",name:"اسمك هنا",bio:"النبذة التعريفية هنا",user:"username",avc:3,theme:"dark",zoom:100,lang:"ar",enter:1,tm:1,bgc:0,seen:"الجميع",msgf:"all",pc:"",lock:0,ntm:1,ntg:1,ntc:1,nsd:"افتراضي",npv:1,dph:1,dvd:0,dfl:0,dsv:0,sv:0,svl:15,prem:0,stars:0,acc:0,bz:0,bzr:"",gh:0,gk:"🎁"};
var S=(function(){var o={};try{o=JSON.parse(localStorage.getItem("cfg")||"{}")}catch(e){}for(var k in DEF)if(!(k in o))o[k]=DEF[k];return o})();
function sv(){try{localStorage.setItem("cfg",JSON.stringify(S))}catch(e){}}
var extra=[],cache=312,csort=0,mp=null,DV=[["هذا الجهاز","Android • نشط الآن"],["Windows • Chrome","آخر نشاط منذ ساعتين"],["iPhone 14","آخر نشاط أمس"]];
var P={chat:"M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z",user:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 13.200a8 8 0 0 1-6-2.800c0-2 4-3.100 6-3.100s6 1.100 6 3.100a8 8 0 0 1-6 2.800z",gear:"M19.140 12.940c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.030-1.580a.49.49 0 0 0 .12-.61l-1.920-3.320a.49.49 0 0 0-.59-.22l-2.390.96c-.5-.38-1.030-.7-1.620-.94l-.36-2.540a.48.48 0 0 0-.48-.41h-3.840c-.24 0-.43.17-.47.41l-.36 2.540c-.59.24-1.130.57-1.620.94l-2.390-.96a.48.48 0 0 0-.59.22L2.740 8.870a.48.48 0 0 0 .12.61l2.030 1.580c-.05.3-.09.63-.09.94s.02.64.07.94l-2.030 1.580a.49.49 0 0 0-.12.61l1.920 3.320c.12.22.37.29.59.22l2.390-.96c.5.38 1.030.7 1.620.94l.36 2.540c.05.24.24.41.48.41h3.840c.24 0 .44-.17.47-.41l.36-2.540c.59-.24 1.130-.56 1.620-.94l2.390.96c.22.08.47 0 .59-.22l1.920-3.320c.12-.22.07-.47-.12-.61l-2.010-1.580zM12 15.600a3.600 3.600 0 1 1 0-7.200 3.600 3.600 0 0 1 0 7.200z",search:"M15.500 14h-.79l-.28-.27A6.500 6.500 0 1 0 14 15.500l.27.28v.79l5 4.990L20.490 19l-4.990-5zm-6 0a4.500 4.500 0 1 1 0-9 4.500 4.500 0 0 1 0 9z",more:"M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",qr:"M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm8-2h3v3h-3zm5 0h3v3h-3zm-5 5h3v3h-3zm5 0h3v3h-3z",pin:"M16 9V4h1V2H7v2h1v5l-2 2v2h5.200v7h1.600v-7H18v-2z",mute:"M16.500 12A4.500 4.500 0 0 0 14 8v2.200l2.500 2.500zM4.300 3 3 4.300 7.700 9H3v6h4l5 5v-6.700l4.300 4.300c-.7.500-1.400.9-2.300 1.100v2.100a9 9 0 0 0 3.500-1.800l2 2 1.300-1.300L4.300 3zM12 4l-2.100 2.100L12 8.200V4z",phone:"M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.300.2 2.500.6 3.600a1 1 0 0 1-.25 1z",padd:"M15 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.700 0-8 1.300-8 4v2h16v-2c0-2.700-5.300-4-8-4z",cam:"M12 15.200a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400zM9 2 7.200 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3.200L15 2H9z",edit:"M3 17.250V21h3.750L17.810 9.940l-3.750-3.750L3 17.250zM20.710 7.040a1 1 0 0 0 0-1.410l-2.340-2.340a1 1 0 0 0-1.410 0l-1.830 1.830 3.750 3.750 1.830-1.830z",eye:"M12 4.500C7 4.500 2.700 7.600 1 12c1.700 4.400 6 7.500 11 7.500s9.300-3.100 11-7.500c-1.700-4.400-6-7.500-11-7.500zM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",play:"M8 5v14l11-7z",key:"M12.650 10A6 6 0 1 0 12.650 14H17v4h4v-4h2v-4H12.650zM7 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4z",vol:"M3 9v6h4l5 5V4L7 9H3zm13.500 3A4.500 4.500 0 0 0 14 8v8a4.500 4.500 0 0 0 2.500-4z",pie:"M11 2v20c-5.100-.5-9-4.800-9-10s3.900-9.500 9-10zm2 0v9h9c-.5-4.700-4.300-8.500-9-9zm0 11v9c4.700-.5 8.500-4.300 9-9h-9z",fold:"M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2z",lap:"M20 18c1.100 0 2-.9 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.100.9 2 2 2H0v2h24v-2h-4z",bat:"M16 6H3a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-2h2v-4h-2V8a2 2 0 0 0-2-2z",globe:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3c3.500 3.500 3.500 14.500 0 18M12 3c-3.500 3.500-3.500 14.500 0 18" fill="none" stroke="currentColor" stroke-width="2"/>',star:"M12 17.300 18.200 21l-1.600-7L22 9.200l-7.200-.6L12 2 9.200 8.600 2 9.200 7.400 14 5.800 21z",store:"M4 4h16v2l1 5v2h-1v7H4v-7H3v-2l1-5V4zm2 11v3h5v-3H6z",gift:"M20 6h-2.200c.1-.3.2-.6.2-1a3 3 0 0 0-3-3c-1.100 0-2 .6-2.500 1.400L12 4l-.5-.6C11 2.600 10.100 2 9 2a3 3 0 0 0-3 3c0 .4.100.7.200 1H4a2 2 0 0 0-2 2v3h20V8a2 2 0 0 0-2-2zM3 20a2 2 0 0 0 2 2h6v-9H3v7zm10 2h6a2 2 0 0 0 2-2v-7h-8v9z",help:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 17h-2v-2h2v2zm2.100-7.800-.9.900c-.7.700-1.200 1.300-1.200 2.900h-2v-.5c0-1.100.5-2.100 1.200-2.800l1.200-1.300c.4-.3.600-.8.600-1.300a2 2 0 0 0-4 0H8a4 4 0 0 1 8 0c0 .9-.4 1.700-.9 2.100z",bulb:"M9 21c0 .6.4 1 1 1h4c.6 0 1-.4 1-1v-1H9v1zm3-19a7 7 0 0 0-4 12.700V17c0 .6.4 1 1 1h6c.6 0 1-.4 1-1v-2.300A7 7 0 0 0 12 2z",shield:"M12 1 3 5v6c0 5.500 3.800 10.700 9 12 5.200-1.300 9-6.500 9-12V5l-9-4zm-2 16-4-4 1.400-1.400L10 14.200l6.600-6.600L18 9l-8 8z",sort:"M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z",chev:"M15.400 7.400 14 6l-6 6 6 6 1.400-1.400L10.800 12z",tick:"M18 7l-1.400-1.400-6.300 6.300 1.400 1.400L18 7zm4.200-1.400L11.600 16.200 7.400 12 6 13.400l5.600 5.600L23.600 7 22.200 5.600zM.4 13.400 6 19l1.400-1.400L1.800 12 .4 13.400z",send:"M2 21l21-9L2 3v7l15 2-15 2z",up:"M1 12 12 3l11 9-1.400 1.600L12 5.800 2.400 13.600z",thumb:"M1 21h4V9H1v12zm22-11a2 2 0 0 0-2-2h-6.300l1-4.600v-.3c0-.4-.2-.8-.4-1.100L14.200 1 7.600 7.600C7.200 8 7 8.500 7 9v10a2 2 0 0 0 2 2h9c.8 0 1.500-.5 1.800-1.200l3-7c.1-.2.200-.5.200-.8v-2z"};
function I(n,s,st){var p=P[n];return '<svg viewBox="0 0 24 24" width="'+(s||24)+'" height="'+(s||24)+'" fill="currentColor"'+(st?' style="'+st+'"':'')+'>'+(p.charAt(0)=="<"?p:'<path d="'+p+'"/>')+'</svg>'}
var G=["#e17076,#a14b52","#7bc862,#3f8a38","#e5ca77,#9c7d2c","#65aadd,#2d6fa3","#a695e7,#6657b3","#ee7aae,#a8467a","#6ec9cb,#2d8c8f","#faa774,#b8622c"];
function bg(i){return 'background:linear-gradient(135deg,'+G[i%8]+')'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]})}
function ar(n){return String(n).replace(/\d/g,function(d){return"٠١٢٣٤٥٦٧٨٩"[d]})}
var chats=[
 {n:"أخبار الجامعات",s:"وزير التعليم لطلبة الجامعات: منا ولمدة…",t:"21 أكتوبر",p:1,m:1,k:1,th:1},
 {n:"تبليغات المسائي",s:"التواصل وياي بأسر…",t:"الاثنين",p:1,th:1,fr:"غيث حسن"},
 {n:"مقالات وأبحاث طبية",s:"ترجمة باطنية نظري م 9",t:"22 مايو",p:1,m:1,fr:"DANIA:"},
 {n:"محاضرات علمية",s:"الرسالة الأخيرة…",t:"06 يونيو",p:1,m:1},
 {n:"توقعات كرة القدم",s:"صورة",t:"2:50 ص",u:1666,m:1,th:1,bl:1},
 {n:"بوت تحميل المواقع",s:"اختر جودة الفيديو المطلوبة:",t:"2:46 ص",m:1,th:1},
 {n:"حسابات ومسلسلات",s:"مسلسلات قوية هاذ التحديث…",t:"1:08 ص",u:12,m:1},
 {n:"وظائف العراق",s:"فرص عمل جديدة اليوم",t:"12:40 ص",u:3,m:1},
 {n:"سعد الحسناوي",s:"تمام نتواصل بعدين",t:"أمس"}];
var contacts=[["حسين ٥","2:55"],["الصيدلاني محمد","2:37"],["Sattar Albadri","2:36"],["مالك حش","2:35"],["بكر رجل البرية","2:34"],["دورة وصيانة حاسبات","2:34"],["الحصيني","2:28"],["ضابط ك","2:28"],["Abu Ommer","2:11"]];
var stories=[{n:"أحمد",a:"friends",t:"صباح الخير يا أصدقاء ☀️",h:"قبل ساعة"},{n:"الاصطورة",a:"public",t:"عروض جديدة اليوم 🔥 تفضلوا بالزيارة",h:"أمس 11:02 م"},{n:"مكتبة",a:"public",t:"وصلت إصدارات جديدة من الكتب 📚",h:"أمس 9:15 م"},{n:"سارة",a:"friends",t:"يوم جميل ✨",h:"أمس 6:40 م"},{n:"شركة",a:"public",t:"نعلن عن وظائف شاغرة، راسلونا في الخاص",h:"أمس 2:10 م"}],sfl="all",tab=0,flt=0,ms={},conn=1,FL=[["الكل",479],["استثمار",8],["بوتات",2],["تسجيل",1],["مجموعات",4]];
var SA=[["الحساب","الرقم، اسم المستخدم، النبذة","user","#2a8fe8"],["إعدادات المحادثات","خلفية الشاشة، الوضع الليلي، المؤثرات الحركية","chat","#f59a2c"],["الخصوصية والأمان","آخر ظهور، الأجهزة، مفاتيح المرور","key","#3cb54a"],["الإشعارات","الأصوات، المكالمات، الشارات","vol","#ef4f5f"],["البيانات والتخزين","إعدادات تنزيل الوسائط","pie","#5a6ff0"],["مجلدات المحادثات","فرز المحادثات في مجلدات","fold","#2a8fe8"],["الأجهزة","إدارة الأجهزة المتصلة","lap","#2bb5b8"],["توفير الطاقة","تقليل استهلاك الطاقة عند انخفاض الشحن","bat","#f07b22"],["اللغة","العربية","globe","#9a5cf0"]];
var SB=[["العضوية المميزة","","star","#7a6cf0"],["النجوم","","star","#f59a2c"],["الأعمال","","store","#ef4f5f"],["إرسال هدية","","gift","#f07b22"]];
var SC=[["اسأل سؤالاً","","chat","#f59a2c"],["الأسئلة الشائعة","","help","#2a8fe8"],["الميزات","","bulb","#9a5cf0"],["سياسة الخصوصية","","shield","#3cb54a"]];
function blk(a,h){return '<div class="cd">'+(h?'<h4>'+h+'</h4>':'')+a.map(function(x){return '<div class="st" data-s="'+x[0]+'"><div class="ic" style="background:'+x[3]+'">'+I(x[2],24)+'</div><div><div class="a">'+x[0]+'</div>'+(x[1]?'<div class="b">'+x[1]+'</div>':'')+'</div></div>'}).join("")+'</div>'}
function hdr(){
 var q='<div class="cb" data-act="qr">'+I("qr",24)+'</div>',mo='<div class="cb" data-act="menu">'+I("more",24)+'</div>';
 if(tab==0)return '<div class="hd"><div class="ti" style="text-align:start">'+(conn?"يتم الاتصال…":"المحادثات")+'</div><div class="cp"><span data-act="search">'+I("search")+'</span><span data-act="menu">'+I("more")+'</span></div></div>';
 if(tab==1)return '<div class="hd"><div style="width:46px"></div><div class="ti">جهات الاتصال</div><div class="cp"><span data-act="search">'+I("search")+'</span><span data-act="sort">'+I("sort")+'</span></div></div>';
 if(tab==2)return '<div class="hd">'+q+'<div class="ti">الإعدادات</div><div class="cp"><span data-act="search">'+I("search")+'</span><span data-act="menu">'+I("more")+'</span></div></div>';
 return '<div class="hd">'+q+'<div class="ti"></div>'+mo+'</div>';
}
function body(){
 var h="";
 if(tab==0){
  var mine=stories.filter(function(x){return x.me})[0];h+='<div class="sr"><div class="sj" data-act="'+(mine?'vstory':'addstory')+'" data-x="'+(mine?stories.indexOf(mine):'')+'"><div class="sa my" style="'+bg(2)+'"><b>'+esc((S.name||"ق").trim()[0])+'</b><i data-act="addstory">+</i></div><span>قصتي</span></div>'+stories.filter(function(x){return !x.me&&(sfl=="all"||x.a==sfl)}).map(function(x,i){return '<div class="sj" data-act="vstory" data-x="'+stories.indexOf(x)+'"><div class="sa '+x.a+(x.seen?' seen':'')+'" style="'+bg(i+4)+'"><b>'+esc(x.n.trim()[0])+'</b></div><span>'+esc(x.n)+'</span></div>'}).join("")+'</div><div class="bar sf">'+[["all","الكل"],["friends","الأصدقاء"],["public","العامة"]].map(function(f){return '<div class="'+(sfl==f[0]?'on':'')+'" data-act="sfl" data-x="'+f[0]+'">'+f[1]+'</div>'}).join("")+'</div>';
  h+='<div class="bar">'+FL.map(function(f,i){return '<div class="'+(i==flt?'on':'')+'" data-f="'+i+'">'+f[0]+'<span class="n">'+ar(f[1])+'</span></div>'}).join("")+'</div>';
  chats.forEach(function(c,i){
   if(flt==2&&!c.th)return;if(flt==1&&i%2)return;if(flt==3&&i>1)return;if(flt==4&&(i+1)%3)return;
   h+='<div class="r" data-c="'+i+'"><div class="av" style="'+bg(i)+'">'+esc(c.n.trim()[0])+'</div><div class="mi"><div class="tt">'+(c.m?'<span style="color:var(--mu)">'+I("mute",16)+'</span>':'')+esc(c.n)+'</div><div class="pv">'+(c.th?'<i></i>':'')+(c.fr?esc(c.fr)+' ':'')+(c.bl?'<span style="color:var(--bl)">'+esc(c.s)+'</span>':esc(c.s))+'</div></div><div class="me"><span class="dt">'+(c.p?I("pin",14):'')+c.t+'</span>'+(c.u?'<span class="n'+(c.m?'':' b')+'" style="'+(c.m?'background:#4a5568;color:#fff':'')+'">'+ar(c.u)+'</span>':'')+'</div></div>';
  });
 }
 if(tab==1){
  h+='<div class="cd"><div class="st" data-act="invite"><div class="ic" style="background:#2a8fe8;border-radius:14px">'+I("padd")+'</div><div class="a">دعوة الأصدقاء</div></div><div class="st" data-act="calls"><div class="ic" style="background:#2fb34a;border-radius:14px">'+I("phone")+'</div><div class="a">Recent calls</div></div></div>';
  h+='<div class="cd"><h4>مرتبة حسب تاريخ آخر ظهور</h4>'+contacts.map(function(c,i){return '<div class="r" data-ct="'+i+'"><div class="av" style="width:54px;height:54px;'+bg(i+3)+'">'+esc(c[0].trim()[0])+'</div><div class="mi"><div class="tt">'+esc(c[0])+'</div><div class="pv">آخر ظهور الساعة '+c[1]+' ص</div></div></div>'}).join("")+'</div>';
 }
 if(tab==2){
  h+='<div class="pr"><div class="av big" style="'+bg(S.avc)+';width:96px;height:96px;font-size:38px">م</div><h2>'+esc(S.name)+'</h2><p>+964 000 000 0000 • @'+S.user+'</p></div><div style="height:14px"></div>';
  h+='<div class="cd" style="padding:16px"><div style="font-size:20px;font-weight:700;text-align:center">هل لا يزال رقمك؟</div><div style="color:var(--mu);text-align:center;margin-top:8px;font-size:16px;line-height:1.7">يرجى إبقاء رقم هاتفك محدّثاً لضمان قدرتك على تسجيل الدخول. <span style="color:var(--bl)">معرفة المزيد</span></div><div class="yn"><div data-ok="1">نعم '+I("thumb",22)+'</div><div data-ok="1">لا</div></div></div>';
  h+='<div class="cd"><h4>الحسابات</h4>'+["الحساب الأول|433","الحساب الثاني|561","حساب العمل|256"].map(function(x,i){x=x.split("|");return '<div class="r" data-acc="'+i+'"><div class="av" style="width:46px;height:46px;font-size:18px;'+bg(i+1)+'">'+x[0][6]+'</div><div class="mi"><div class="tt">'+x[0]+'</div></div><span class="n b">'+ar(x[1])+'</span><span style="color:var(--mu)">'+I("chev")+'</span></div>'}).join("")+'</div>';
  h+=blk(SA)+blk(SB)+blk(SC,"مساعدة")+'<p style="text-align:center;color:var(--mu);font-size:15px;line-height:1.6">النسخة التجريبية 1.0<br>store bundled arm64-v8a</p>';
 }
 if(tab==3){
  h+='<div class="pr"><div class="av big" style="'+bg(S.avc)+'">م</div><h2>'+esc(S.name)+'</h2><p>متصل</p></div>';
  h+='<div class="bt"><div data-act="photo">'+I("cam",28)+'Set Photo</div><div data-s="الحساب">'+I("edit",28)+'تعديل البيانات</div><div data-go="2">'+I("gear",28)+'الإعدادات</div></div>';
  h+='<div class="mu" data-act="music">'+I("play",16)+'audio_track.mp3 '+I("chev",16)+'</div>';
  h+='<div class="cd"><div class="r" style="padding:12px 0"><div class="av" style="width:62px;height:62px;background:#0b1a2e;border:2px solid #2d4a6f">N</div><div class="mi"><div class="tt"><span style="color:var(--bl)">القناة</span><span class="n" style="background:#2a8fe833;color:var(--bl)">٨٢٨ مشتركاً</span></div><div class="pv" style="font-size:19px;color:var(--tx);margin-top:6px">اسم القناة هنا…</div></div></div></div>';
  h+='<div class="cd inf"><div>+964 000 000 0000<small>جوال</small></div><div>'+esc(S.bio)+'<small>النبذة</small></div><div>'+'@'+S.user+'<small>اسم المستخدم</small></div><div>15 مايو، 1990 (٣٦ سنة)<small>تاريخ الميلاد</small></div></div>';
  h+='<div class="bar"><div class="on" style="flex:1;justify-content:center">المنشورات</div><div style="flex:1;justify-content:center">المنشورات المؤرشفة</div></div><div class="mo">نوفمبر 2023</div><div class="gr">'+extra.map(function(t){return '<div style="background:#2a3f5c;padding:14px;font-size:17px;line-height:1.5">'+esc(t)+'</div>'}).join("")+[["0:20",268,1],["",360,1],["",112],["0:41",87],["0:34",113],["",140],["0:12",95],["",77]].map(function(x,i){return '<div style="'+bg(i+2)+'">'+(x[2]?'<span class="pn">'+I("pin",22)+'</span>':'')+(x[0]?'<span class="d">'+I("play",14)+x[0]+'</span>':'')+'<span class="v">'+I("eye",16)+x[1]+'</span></div>'}).join("")+'</div>';
 }
 return h;
}
function nav(){
 var T=[["الملف الشخصي",3,'<div class="pa"></div>'],["الإعدادات",2,I("gear",26)],["جهات الاتصال",1,I("user",26)],["المحادثات",0,I("chat",26),"٤٧٩"]];
 return T.map(function(t){return '<div class="'+(tab==t[1]?'on':'')+'" data-t="'+t[1]+'">'+t[2]+t[0]+(t[3]?'<span class="nb">'+t[3]+'</span>':'')+'</div>'}).join("");
}
function render(){
 var a=document.getElementById("app");
 if(!a.firstChild){a.innerHTML='<div id="H"></div><div class="view" id="V"></div><button class="fab" id="F"></button><div class="add" id="A">'+I("cam",24)+'إضافة منشور</div><nav id="N"></nav><div id="chat"><div class="tp"><div data-back="1" style="padding:6px;cursor:pointer;transform:scaleX(-1)">'+I("chev",26,"transform:scaleX(-1)")+'</div><div class="av" id="ca" style="width:42px;height:42px;font-size:18px"></div><b id="cn"></b></div><div id="ms"></div><div class="cm"><input id="inp" placeholder="اكتب رسالة" autocomplete="off"><button id="sd">'+I("send",22,"transform:scaleX(-1)")+'</button></div></div>'}
 document.getElementById("H").innerHTML=hdr();
 var v=document.getElementById("V");v.innerHTML=body();
 var f=document.getElementById("F");f.style.display=tab<2?"grid":"none";f.innerHTML=tab==0?I("chat",28):I("padd",28);
 document.getElementById("A").style.display=tab==3?"flex":"none";
 document.getElementById("N").innerHTML=nav();
}
function open_(n,i){var c=document.getElementById("chat");c.classList.add("show");c.dataset.k=n;document.getElementById("cn").textContent=n;var a=document.getElementById("ca");a.style.cssText="width:42px;height:42px;font-size:18px;"+bg(i);a.textContent=n.trim()[0];if(!ms[n])ms[n]=[{t:"مرحباً 👋",o:0,h:"2:50 ص"}];draw()}
function draw(){var k=document.getElementById("chat").dataset.k,e=document.getElementById("ms");e.innerHTML=ms[k].map(function(m){return '<div class="m'+(m.o?' o':'')+'">'+esc(m.t)+'<small>'+m.h+'</small></div>'}).join("");e.scrollTop=e.scrollHeight}
function nw(){var d=new Date(),h=d.getHours();return(h%12||12)+":"+String(d.getMinutes()).padStart(2,"0")+(h<12?" ص":" م")}
function send(){var i=document.getElementById("inp"),v=i.value.trim();if(!v)return;var k=document.getElementById("chat").dataset.k;ms[k].push({t:v,o:1,h:nw()});i.value="";draw();chats.forEach(function(c){if(c.n==k){c.s=v;c.t=nw()}});setTimeout(function(){ms[k].push({t:"تم الاستلام ✅",o:0,h:nw()});if(S.ntm&&S.ias)beep(S.nsd=="ريح"?440:S.nsd=="نغمة"?880:660);draw()},800)}
document.addEventListener("click",function(e){
 var t=e.target.closest("[data-t],[data-c],[data-ct],[data-f],[data-go],[data-back],#sd,#F");if(!t)return;
 var d=t.dataset;
 if(d.t){tab=+d.t;render()}else if(d.go){tab=+d.go;render()}else if(d.f){flt=+d.f;render()}
 else if(d.c){chats[+d.c].u=0;open_(chats[+d.c].n,+d.c)}else if(d.ct){open_(contacts[+d.ct][0],+d.ct+3)}
 else if(d.back){document.getElementById("chat").classList.remove("show");render()}else if(t.id=="sd")send();
});
document.addEventListener("keydown",function(e){if(e.key=="Enter"&&e.target.id=="inp"&&S.enter)send()});
render();setTimeout(function(){conn=0;render()},1800);
var AC;function beep(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f||660;g.gain.value=.08;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.18)}catch(e){}}
function toast(m){var o=document.getElementById("ts");if(o)o.remove();var d=document.createElement("div");d.id="ts";d.className="ts";d.textContent=m;document.getElementById("app").appendChild(d);setTimeout(function(){d.remove()},2200)}
var EN={"المحادثات":"Chats","جهات الاتصال":"Contacts","الإعدادات":"Settings","الملف الشخصي":"Profile","الحساب":"Account","الرقم، اسم المستخدم، النبذة":"Number, username, bio","إعدادات المحادثات":"Chat Settings","خلفية الشاشة، الوضع الليلي، المؤثرات الحركية":"Wallpaper, night mode, animations","الخصوصية والأمان":"Privacy and Security","آخر ظهور، الأجهزة، مفاتيح المرور":"Last seen, devices, passkeys","الإشعارات":"Notifications","الأصوات، المكالمات، الشارات":"Sounds, calls, badges","البيانات والتخزين":"Data and Storage","إعدادات تنزيل الوسائط":"Media download settings","مجلدات المحادثات":"Chat Folders","فرز المحادثات في مجلدات":"Sort chats into folders","الأجهزة":"Devices","إدارة الأجهزة المتصلة":"Manage connected devices","توفير الطاقة":"Power Saving","تقليل استهلاك الطاقة عند انخفاض الشحن":"Reduce power use on low battery","اللغة":"Language","العضوية المميزة":"Premium","النجوم":"Stars","الأعمال":"Business","إرسال هدية":"Send a Gift","اسأل سؤالاً":"Ask a Question","الأسئلة الشائعة":"FAQ","الميزات":"Features","سياسة الخصوصية":"Privacy Policy","مساعدة":"Help","الحسابات":"Accounts","دعوة الأصدقاء":"Invite Friends","المنشورات":"Posts","المنشورات المؤرشفة":"Archived Posts","إضافة منشور":"Add Post","متصل":"online","جوال":"Mobile","النبذة":"Bio","اسم المستخدم":"Username","تاريخ الميلاد":"Birthday","تعديل البيانات":"Edit","القناة":"Channel","الكل":"All","هل لا يزال رقمك؟":"Is this still your number?","نعم":"Yes","لا":"No","مرتبة حسب تاريخ آخر ظهور":"Sorted by last seen","المظهر":"Appearance","داكن":"Dark","فاتح":"Light","تلقائي":"Auto"};
function tr(root){if(S.lang!="en")return;var w=document.createTreeWalker(root,4),n,a=[];while(n=w.nextNode())a.push(n);a.forEach(function(n){var t=n.nodeValue.trim();if(EN[t])n.nodeValue=n.nodeValue.replace(t,EN[t])})}
var BG=[null,"#1d3a2c","#3a2a52","#4d3d24"];
function apply(){var r=document.documentElement,th=S.theme=="auto"?(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"):S.theme;r.setAttribute("data-theme",th);r.dir=S.lang=="ar"?"rtl":"ltr";r.lang=S.lang;document.getElementById("app").style.zoom=S.zoom/100;document.body.classList.toggle("sv",!!S.sv);document.body.classList.toggle("nt",!S.tm);var m=document.getElementById("ms");if(m)m.style.background=BG[S.bgc]||""}
var _r=render;render=function(){_r();var a=document.getElementById("app");if(!document.getElementById("sp"))a.insertAdjacentHTML("beforeend",'<div id="sp"></div>');apply();tr(a)};
function pg(n){var s=document.getElementById("sp");s.classList.add("show");s.dataset.p=n;drawPg()}
function drawPg(){var s=document.getElementById("sp"),n=s.dataset.p;s.innerHTML='<div class="hd"><div class="cb" data-act="back">'+I("chev",24)+'</div><div class="ti">'+(typeof TT!="undefined"&&TT[n]!=null?TT[n]:n)+'</div><div style="width:46px"></div></div><div class="view" style="padding-bottom:30px">'+build(n)+'</div>';tr(s)}
function tgl(k,l,s){return '<div class="st" data-tg="'+k+'"><div style="flex:1"><div class="a">'+l+'</div>'+(s?'<div class="b" style="display:block">'+s+'</div>':'')+'</div><div class="sw'+(S[k]?' on':'')+'"></div></div>'}
function chs(k,o){return o.map(function(x){return '<div class="st" data-ch="'+k+'" data-v="'+x[0]+'"><div class="rd'+(S[k]==x[0]?' on':'')+'"></div><div class="a">'+x[1]+'</div></div>'}).join("")}
function cdd(x,t){return '<div class="cd">'+(t?'<h4>'+t+'</h4>':'')+x+'</div>'}
function bn(l,a,x,g){return '<div class="bn'+(g?' g':'')+'" data-act="'+a+'" data-x="'+(x==null?'':x)+'">'+l+'</div>'}
function row(a,b,r){return '<div class="st"><div style="flex:1"><div class="a">'+a+'</div>'+(b?'<div class="b" style="display:block">'+b+'</div>':'')+'</div>'+(r||'')+'</div>'}
function qr(){var s=S.user,h=0,i,j,r,c="";for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;r=h||7;for(i=0;i<25;i++)for(j=0;j<25;j++){var f=(i<8&&j<8)||(i<8&&j>16)||(i>16&&j<8),on;if(f){var a=i<8?i:i-17,b=j<8?j:j-17;on=a<7&&b<7&&(a==0||a==6||b==0||b==6||(a>=2&&a<=4&&b>=2&&b<=4))}else{r=(r*1103515245+12345)>>>0;on=(r>>16)&1}if(on)c+='<rect x="'+j+'" y="'+i+'" width="1" height="1"/>'}return '<div style="background:#fff;border-radius:22px;padding:16px;width:max-content;margin:20px auto"><svg viewBox="0 0 25 25" width="240" height="240" fill="#000">'+c+'</svg></div>'}
function build(n){var h="";switch(n){
case "الحساب":h=cdd('<input class="fi" data-in="name" value="'+esc(S.name)+'" placeholder="الاسم"><input class="fi" data-in="bio" value="'+esc(S.bio)+'" placeholder="النبذة"><input class="fi" data-in="user" value="'+esc(S.user)+'" placeholder="اسم المستخدم">')+cdd(row("+964 000 000 0000","رقم الهاتف"))+bn("إعادة ضبط كل البيانات","reset",0,1);break;
case "إعدادات المحادثات":h=cdd(chs("theme",[["dark","داكن"],["light","فاتح"],["auto","تلقائي"]]),"المظهر")+cdd('<div class="a" style="padding:10px 0">حجم النص <span id="zv">'+S.zoom+'%</span></div><input type="range" data-rg="zoom" min="80" max="130" step="5" value="'+S.zoom+'" style="width:100%">',"حجم الخط")+cdd(BG.map(function(c,i){return '<span class="sq'+(S.bgc==i?' on':'')+'" data-act="bgc" data-x="'+i+'" style="background:'+(c||"var(--bg)")+'"></span>'}).join(""),"خلفية الدردشة")+cdd(tgl("enter","الإرسال بزر Enter")+tgl("tm","إظهار وقت الرسالة"));break;
case "الخصوصية والأمان":h=cdd(chs("seen",[["الجميع","الجميع"],["جهات اتصالي","جهات اتصالي"],["لا أحد","لا أحد"]]),"آخر ظهور")+cdd(chs("msgf",[["all","الجميع"],["contacts","جهات الاتصال فقط"]]),"من يمكنه مراسلتي")+cdd(S.lock?row("القفل مفعّل","رمز من 4 أرقام")+bn("إيقاف القفل","clrpc",0,1):'<input class="fi" id="pci" type="password" inputmode="numeric" maxlength="4" placeholder="رمز من 4 أرقام">'+bn("تفعيل قفل التطبيق","setpc"),"رمز المرور");break;
case "الإشعارات":h=cdd(tgl("ntm","الرسائل")+tgl("ntg","المجموعات")+tgl("ntc","القنوات")+tgl("npv","معاينة الرسالة"),"التنبيهات")+cdd(chs("nsd",[["افتراضي","افتراضي"],["ريح","ريح"],["نغمة","نغمة"]]),"الصوت")+bn("إعادة تعيين الإشعارات","rstn",0,1);break;
case "البيانات والتخزين":h=cdd(tgl("dph","الصور")+tgl("dvd","الفيديو")+tgl("dfl","الملفات"),"التنزيل التلقائي")+cdd(tgl("dsv","توفير البيانات"))+cdd(row("الذاكرة المؤقتة",cache+" ميغابايت"))+bn("مسح الذاكرة المؤقتة","clearc",0,1);break;
case "مجلدات المحادثات":h=cdd(FL.map(function(f,i){return row(f[0],"",i?'<span data-act="delf" data-x="'+i+'" style="color:#ef4f5f">حذف</span>':'')}).join(""),"المجلدات")+cdd('<input class="fi" id="fn" placeholder="اسم مجلد جديد">'+bn("إضافة مجلد","addf"));break;
case "الأجهزة":h=cdd(DV.map(function(d,i){return row(d[0],d[1],i?'<span data-act="enddev" data-x="'+i+'" style="color:#ef4f5f">إنهاء</span>':'')}).join(""),"الجلسات النشطة")+(DV.length>1?bn("إنهاء كل الجلسات الأخرى","endall",0,1):"");break;
case "توفير الطاقة":h=cdd(tgl("sv","تفعيل توفير الطاقة","تعطيل الظلال والتمويه"))+cdd(chs("svl",[["5","5%"],["10","10%"],["15","15%"],["20","20%"],["25","25%"]]),"التفعيل عند الشحن");break;
case "اللغة":h=cdd(chs("lang",[["ar","العربية"],["en","English"]]));break;
case "العضوية المميزة":h=cdd(row("⭐ حالتك",S.prem?"مشترك":"غير مشترك")+["حدود أعلى للتنزيل","ملصقات حصرية","بدون إعلانات","ترجمة فورية"].map(function(x){return row("✓ "+x)}).join(""))+bn(S.prem?"إلغاء الاشتراك":"اشترك (تجريبي)","prem");break;
case "النجوم":h=cdd(row("الرصيد","⭐ "+S.stars))+[50,100,500].map(function(x){return bn("شراء "+x+" نجمة","star",x,1)}).join("");break;
case "الأعمال":h=cdd(tgl("bz","تفعيل حساب الأعمال")+(S.bz?'<input class="fi" data-in="bzr" value="'+esc(S.bzr)+'" placeholder="رسالة الرد التلقائي">':""));break;
case "إرسال هدية":h=cdd(chs("gh",contacts.map(function(c,i){return [i,esc(c[0])]})),"المستلم")+cdd(chs("gk",[["🎁","🎁 هدية"],["🌹","🌹 وردة"],["☕","☕ قهوة"],["🎂","🎂 كعكة"]]),"الهدية")+bn("إرسال","gift");break;
case "اسأل سؤالاً":h=cdd('<textarea class="fi" id="aq" rows="5" placeholder="اكتب سؤالك"></textarea>')+bn("إرسال","ask");break;
case "الأسئلة الشائعة":h=cdd([["كيف أغيّر اسمي؟","من الإعدادات ثم الحساب."],["كيف أفعّل القفل؟","الخصوصية والأمان ثم رمز المرور."],["كيف أنشئ مجلداً؟","مجلدات المحادثات ثم إضافة مجلد."],["كيف أغيّر اللغة؟","الإعدادات ثم اللغة."]].map(function(q){return '<div class="st" data-fq="1" style="display:block"><div class="a">'+q[0]+'</div><div class="b">'+q[1]+'</div></div>'}).join(""));break;
case "الميزات":h=cdd(["محادثات فورية","قنوات ومجموعات","مجلدات مخصصة","وضع فاتح وداكن","قفل بالرمز"].map(function(x){return row("✓ "+x)}).join(""));break;
case "سياسة الخصوصية":h=cdd('<p style="line-height:1.9;padding:10px 0">هذه نسخة تجريبية. تُحفظ إعداداتك في متصفحك فقط ولا تُرسل إلى أي خادم.</p>');break;
case "رمز QR":h=qr()+'<p style="text-align:center;color:var(--mu)">@'+esc(S.user)+'</p>';break;
case "دعوة الأصدقاء":h=cdd(row("رابط الدعوة",location.href.split("#")[0]))+bn("نسخ الرابط","copy");break;
case "المكالمات الأخيرة":h=cdd(contacts.slice(0,6).map(function(c,i){return '<div class="r" data-act="call" data-x="'+i+'"><div class="av" style="'+bg(i+3)+'">'+esc(c[0].trim()[0])+'</div><div class="mi"><div class="tt">'+esc(c[0])+'</div><div class="pv">'+(i%2?"صادرة":"واردة")+' • '+c[1]+' ص</div></div><span style="color:var(--bl)">'+I("phone")+'</span></div>'}).join(""));break;
case "قصة جديدة":h=cdd(chs("sa",[["friends","الأصدقاء فقط"],["public","العامة"]]),"من يشاهد قصتك؟")+cdd('<textarea class="fi" id="ns" rows="4" placeholder="اكتب قصتك"></textarea>')+bn("نشر القصة","pubstory");break;
case "منشور جديد":h=cdd('<textarea class="fi" id="np" rows="5" placeholder="اكتب منشوراً"></textarea>')+bn("نشر","pub");break;
case "جهة اتصال جديدة":h=cdd('<input class="fi" id="nc" placeholder="اسم جهة الاتصال">')+bn("إضافة","addc");break;
case "رسالة جديدة":h=cdd(contacts.map(function(c,i){return '<div class="r" data-act="nchat" data-x="'+i+'"><div class="av" style="'+bg(i+3)+'">'+esc(c[0].trim()[0])+'</div><div class="mi"><div class="tt">'+esc(c[0])+'</div></div></div>'}).join(""));break;
}return h}
function filt(q){document.querySelectorAll("#V .r,#V .st").forEach(function(e){e.style.display=e.textContent.indexOf(q)>-1?"":"none"})}
function act(a,x,t){var sp=document.getElementById("sp");switch(a){
case "back":sp.classList.remove("show");render();break;
case "photo":S.avc=(S.avc+1)%8;sv();toast("تم تغيير الصورة");render();break;
case "music":if(mp){clearInterval(mp);mp=null;toast("تم الإيقاف")}else{var i=0;mp=setInterval(function(){beep([523,659,784,659][i++%4])},450);toast("جارٍ التشغيل")}break;
case "search":var H=document.getElementById("H");if(document.getElementById("sb")){document.getElementById("sb").remove();filt("")}else{H.insertAdjacentHTML("beforeend",'<div id="sb" style="padding:0 12px 6px"><input class="fi" id="si" placeholder="بحث" style="margin:0"></div>');document.getElementById("si").focus()}break;
case "menu":document.getElementById("app").insertAdjacentHTML("beforeend",'<div class="mn" id="mn"><div data-act="themeT">تبديل الوضع الليلي</div><div data-act="goset">الإعدادات</div><div data-act="reset">إعادة ضبط البيانات</div></div>');break;
case "themeT":S.theme=document.documentElement.getAttribute("data-theme")=="light"?"dark":"light";sv();apply();break;
case "goset":tab=2;render();break;
case "reset":try{localStorage.removeItem("cfg")}catch(e){}for(var k in DEF)S[k]=DEF[k];extra=[];sv();toast("تمت إعادة الضبط");sp.classList.remove("show");render();break;
case "sort":csort=!csort;contacts.sort(function(p,q){return csort?p[0].localeCompare(q[0],"ar"):q[1].localeCompare(p[1])});toast(csort?"ترتيب أبجدي":"حسب آخر ظهور");render();break;
case "qr":pg("رمز QR");break;case "invite":pg("دعوة الأصدقاء");break;case "calls":pg("المكالمات الأخيرة");break;
case "copy":try{navigator.clipboard.writeText(location.href)}catch(e){}toast("تم النسخ");break;
case "call":toast("جارٍ الاتصال بـ "+contacts[+x][0]+"…");break;
case "bgc":S.bgc=+x;sv();apply();drawPg();break;
case "setpc":var v=document.getElementById("pci").value;if(!/^\d{4}$/.test(v)){toast("أدخل 4 أرقام");break}S.pc=v;S.lock=1;sv();drawPg();toast("تم تفعيل القفل");break;
case "clrpc":S.lock=0;S.pc="";sv();drawPg();break;
case "rstn":S.ntm=S.ntg=S.ntc=S.npv=1;S.nsd="افتراضي";sv();drawPg();toast("تمت إعادة التعيين");break;
case "clearc":cache=0;drawPg();toast("تم مسح الذاكرة المؤقتة");break;
case "addf":var f=document.getElementById("fn").value.trim();if(f){FL.push([f,0]);drawPg();toast("تمت إضافة المجلد")}break;
case "delf":FL.splice(+x,1);flt=0;drawPg();break;
case "enddev":DV.splice(+x,1);drawPg();toast("تم إنهاء الجلسة");break;
case "endall":DV.length=1;drawPg();toast("تم إنهاء الجلسات");break;
case "prem":S.prem=S.prem?0:1;sv();drawPg();break;
case "star":S.stars+=+x;sv();drawPg();toast("تمت إضافة "+x+" نجمة");break;
case "gift":var nm=contacts[S.gh][0];ms[nm]=ms[nm]||[];ms[nm].push({t:S.gk+" هدية",o:1,h:nw()});toast("تم إرسال "+S.gk+" إلى "+nm);break;
case "ask":var q=document.getElementById("aq").value.trim();if(!q)break;var sn="فريق الدعم";if(!chats.some(function(c){return c.n==sn}))chats.unshift({n:sn,s:q,t:nw()});ms[sn]=ms[sn]||[];ms[sn].push({t:q,o:1,h:nw()});setTimeout(function(){ms[sn].push({t:"شكراً لتواصلك، سنرد عليك قريباً.",o:0,h:nw()});if(document.getElementById("chat").dataset.k==sn)draw()},1000);sp.classList.remove("show");tab=0;render();open_(sn,5);break;
case "addstory":pg("قصة جديدة");break;
case "pubstory":var q2=document.getElementById("ns").value.trim();if(q2){stories.unshift({n:S.name,a:S.sa,t:q2,h:nw(),me:1});sp.classList.remove("show");render();toast(S.sa=="public"?"نُشرت القصة للعامة":"نُشرت القصة للأصدقاء")}break;
case "vstory":stv(+x);break;
case "sfl":sfl=x;render();break;
case "pub":var p=document.getElementById("np").value.trim();if(p){extra.unshift(p);sp.classList.remove("show");render();toast("تم النشر")}break;
case "addc":var c=document.getElementById("nc").value.trim();if(c){contacts.unshift([c,nw().replace(/ .*/,"")]);sp.classList.remove("show");render();toast("تمت الإضافة")}break;
case "nchat":sp.classList.remove("show");open_(contacts[+x][0],+x+3);break;
}}
document.addEventListener("click",function(e){
 var m=document.getElementById("mn");if(m&&!e.target.closest("[data-act=menu]")){m.remove()}
 var t=e.target.closest("[data-s],[data-act],[data-tg],[data-ch],[data-fq],[data-acc],[data-ok],#F,#A");if(!t)return;var d=t.dataset;
 if(d.s){pg(d.s)}else if(t.id=="F"){pg(tab==0?"رسالة جديدة":"جهة اتصال جديدة")}else if(t.id=="A"){pg("منشور جديد")}
 else if(d.ok){var cd=t.closest(".cd");if(cd)cd.remove();toast("شكراً")}
 else if(d.tg){S[d.tg]=S[d.tg]?0:1;sv();apply();drawPg()}
 else if(d.ch){var v=d.v;S[d.ch]=isNaN(v)?v:+v;if(d.ch=="nsd")beep({"افتراضي":660,"ريح":440,"نغمة":880}[v]);sv();apply();drawPg()}
 else if(d.fq){var a=t.querySelector(".b");a.style.display=a.style.display=="block"?"none":"block"}
 else if(d.acc!=null){S.acc=+d.acc;S.name=["الحساب الأول","الحساب الثاني","حساب العمل"][+d.acc];sv();toast("تم التبديل إلى "+S.name);render()}
 else if(d.act)act(d.act,d.x,t);
});
document.addEventListener("input",function(e){var t=e.target,d=t.dataset;
 if(d.in){var v=t.value;S[d.in]=d.in=="user"?v.replace(/[^\w]/g,""):v;sv()}
 else if(d.rg){S[d.rg]=+t.value;sv();apply();var z=document.getElementById("zv");if(z)z.textContent=t.value+"%"}
 else if(t.id=="si")filt(t.value);
});
if(S.lock){var lk=document.createElement("div");lk.id="lk";lk.innerHTML='<div style="font-size:21px;font-weight:700">أدخل رمز المرور</div><input class="fi" id="lki" type="password" inputmode="numeric" maxlength="4" style="width:190px;text-align:center;font-size:26px">';document.getElementById("app").appendChild(lk);document.getElementById("lki").oninput=function(){if(this.value==S.pc)lk.remove()}}
render();

var stT,stI=0;
function stv(i){var x=stories[i];if(!x)return;stI=i;x.seen=1;var o=document.getElementById("stv");if(o)o.remove();clearTimeout(stT);
 var d=document.createElement("div");d.id="stv";d.className="stv";
 d.innerHTML='<div class="stp"><i></i></div><div class="sth"><div class="av" style="width:42px;height:42px;'+bg(i+4)+'">'+esc(x.n.trim()[0])+'</div><div style="flex:1"><div class="a">'+esc(x.n)+'</div><div class="b">'+esc(x.h||"")+' • '+(x.a=="public"?"عامة":"الأصدقاء")+'</div></div><span class="sx" data-sx="x">✕</span></div><div class="stb" data-sx="nav"><div class="stt">'+esc(x.t)+'</div></div><div class="stf">'+(x.me?'<div class="sin" style="opacity:.7">قصتك ('+(x.a=="public"?"عامة":"للأصدقاء")+')</div>':'<input class="sin" id="sri" placeholder="الرد في الخاص..." autocomplete="off"><span class="sx" data-sx="send">➤</span><span class="sx'+(x.l?' lk':'')+'" data-sx="like">'+(x.l?'♥':'♡')+'</span>')+'</div>';
 document.getElementById("app").appendChild(d);
 var bar=d.querySelector(".stp i");bar.style.transition="width 5s linear";setTimeout(function(){bar.style.width="100%"},30);
 stT=setTimeout(function(){stN(1)},5100);
 var ip=document.getElementById("sri");if(ip){ip.onfocus=function(){clearTimeout(stT);bar.style.transition="none"};ip.onkeydown=function(e){if(e.key=="Enter")stR()}}}
function stN(k){var n=stI+k;var o=document.getElementById("stv");if(n<0||n>=stories.length){clearTimeout(stT);if(o)o.remove();render();return}stv(n)}
function stR(){var ip=document.getElementById("sri"),v=ip&&ip.value.trim();if(!v)return;var x=stories[stI];if(!chats.some(function(c){return c.n==x.n}))chats.unshift({n:x.n,s:v,t:nw()});ms[x.n]=ms[x.n]||[];ms[x.n].push({t:"↩️ رداً على القصة: "+v,o:1,h:nw()});chats.forEach(function(c){if(c.n==x.n){c.s=v;c.t=nw()}});ip.value="";toast("تم إرسال الرد");stN(1)}
document.addEventListener("click",function(e){var t=e.target.closest("[data-sx]");if(!t)return;var k=t.dataset.sx,x=stories[stI];
 if(k=="x"){clearTimeout(stT);document.getElementById("stv").remove();render()}
 else if(k=="like"){x.l=!x.l;t.textContent=x.l?"♥":"♡";t.classList.toggle("lk",!!x.l);if(x.l)toast("أعجبتك القصة")}
 else if(k=="send")stR();
 else if(k=="nav"){var r=t.getBoundingClientRect();stN(e.clientX<r.left+r.width/2?1:-1)}});
