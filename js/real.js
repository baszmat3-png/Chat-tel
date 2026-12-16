/* Real accounts, chats and media over the chat_api() database function.
   Loaded last: it replaces the demo data and handlers from app.js / pages.js. */
(function(){
var API="https://xlbgcvoldlmvkjlnqjun.supabase.co/rest/v1/rpc/chat_api",KEY="sb_publishable_rkM-lmkkQNwEyMMDDQ_law_2p8tGvWq";
var NOTICE="تنبيه: الرسائل والملفات غير مشفّرة من طرف إلى طرف، وتخضع للرصد الآلي للكلمات المحظورة، ويمكن لإدارة المنصة الاطلاع عليها.";
var ERR={bad_username:"اسم المستخدم: من ٣ إلى ٢٤ حرفاً إنكليزياً أو رقماً أو _",weak_password:"كلمة المرور ٨ أحرف على الأقل",must_accept:"يجب الموافقة على التنبيه",taken:"اسم المستخدم محجوز",bad_login:"اسم المستخدم أو كلمة المرور غير صحيحة",locked:"محاولات كثيرة، انتظر ١٥ دقيقة",no_user:"لا يوجد مستخدم بهذا الاسم",too_big:"الحد الأقصى للملف ٥ ميغابايت",quota:"تجاوزت حد الرفع اليومي",full:"امتلأت مساحة ملفات المنصة",read_only:"النشر للمشرفين فقط",forbidden:"غير مسموح",missing:"أكمل الحقول",net:"تعذّر الاتصال"};
document.head.insertAdjacentHTML("beforeend","<style>#A,[data-act=qr]{display:none!important}.ts{z-index:120!important}</style>");
var TK="",ME=null,CONV=null,M=[],URLS={},last="",rec=null;
try{TK=localStorage.getItem("tk")||""}catch(e){}

function api(op,args){return fetch(API,{method:"POST",headers:{apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":"application/json"},body:JSON.stringify({tk:TK,op:op,args:args||{}})})
 .then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){return{error:"net"}}).then(function(j){
  if(j.error){if(j.error=="unauthorized"){signOut()}else if(j.error=="suspended"){lock()}else toast(ERR[j.error]||j.error);throw new Error(j.error)}return j})}
function $(i){return document.getElementById(i)}
function signOut(){try{localStorage.removeItem("tk")}catch(e){}location.reload()}
function cover(id,html){var d=$(id);if(!d){d=document.createElement("div");d.id=id;d.style.cssText="position:fixed;inset:0;z-index:99;background:var(--bg);color:var(--tx);overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center";document.body.appendChild(d)}d.innerHTML=html;return d}
function lock(){cover("susp",'<div style="font-size:54px">🚫</div><div style="font-size:22px;font-weight:700">تم إيقاف هذا الحساب</div><div style="color:var(--mu)">رُصد محتوى مخالف لسياسة المنصة. الحساب قيد المراجعة.</div><div class="bn" id="lo">تسجيل الخروج</div>');$("lo").onclick=function(){api("logout").catch(function(){});signOut()}}
function auth(reg){var w='style="max-width:340px"';
 var d=cover("auth",'<h2>'+(reg?"إنشاء حساب":"تسجيل الدخول")+'</h2><form id="af" '+w+'><input class="fi" name="u" placeholder="اسم المستخدم" autocomplete="username" autocapitalize="off" dir="ltr">'+(reg?'<input class="fi" name="n" placeholder="الاسم الظاهر" maxlength="60">':'')+'<input class="fi" name="p" type="password" placeholder="كلمة المرور" autocomplete="'+(reg?"new-password":"current-password")+'" dir="ltr">'+(reg?'<label style="display:flex;gap:8px;text-align:start;line-height:1.7;margin:10px 0"><input type="checkbox" name="a"><span>'+NOTICE+' أوافق على ذلك.</span></label>':'')+'<button class="bn" style="width:100%;border:0;font:inherit;cursor:pointer">'+(reg?"إنشاء الحساب":"دخول")+'</button></form><div id="sw" style="color:var(--bl);cursor:pointer">'+(reg?"لدي حساب":"إنشاء حساب جديد")+'</div>');
 $("sw").onclick=function(){auth(!reg)};
 $("af").onsubmit=function(e){e.preventDefault();var f=e.target;
  api(reg?"register":"login",{username:f.u.value,password:f.p.value,name:reg?f.n.value:"",accepted:reg&&f.a.checked}).then(function(j){TK=j.token;try{localStorage.setItem("tk",TK)}catch(x){}d.remove();start(j.me)}).catch(function(){})}}

function hm(s){var d=new Date(s),h=d.getHours();return(h%12||12)+":"+String(d.getMinutes()).padStart(2,"0")+(h<12?" ص":" م")}
function day(s){var d=new Date(s);return d.toDateString()==new Date().toDateString()?hm(s):d.toLocaleDateString("ar-IQ",{day:"numeric",month:"short"})}
function loadList(){return api("convs").then(function(j){var k=JSON.stringify(j.rows);if(k==last)return;last=k;
 chats=j.rows.map(function(r){return{n:r.title||"محادثة",id:r.id,kind:r.kind,role:r.role,user:r.username,online:r.online,s:r.last_body||r.last_file||"",t:day(r.sort),u:r.unread}});render()}).catch(function(){})}
function item(c,i){return '<div class="r" data-c="'+i+'"><div class="av" style="'+bg(c.id)+'">'+esc(c.n.trim()[0])+'</div><div class="mi"><div class="tt">'+(c.kind=="channel"?"📢 ":c.kind=="group"?"👥 ":"")+esc(c.n)+'</div><div class="pv">'+esc(c.s)+'</div></div><div class="me"><span class="dt">'+c.t+'</span>'+(c.u?'<span class="n b">'+ar(c.u)+'</span>':'')+'</div></div>'}
function list(f,empty){var h=chats.map(function(c,i){return f(c)?item(c,i):""}).join("");return h||'<p style="text-align:center;color:var(--mu);padding:40px 20px">'+empty+'</p>'}
var FT=[["الكل"],["مجموعات","group"],["قنوات","channel"]];
var SET=[["الحساب","الاسم والنبذة","user","#2a8fe8"],["إعدادات المحادثات","المظهر وحجم الخط","chat","#f59a2c"],["سياسة الخصوصية","","shield","#3cb54a"]];
function head(){return '<div class="pr"><div class="av big" style="'+bg(2)+';width:96px;height:96px;font-size:38px">'+esc(ME.name.trim()[0])+'</div><h2>'+esc(ME.name)+'</h2><p>@'+ME.username+'</p></div>'}
body=function(){
 if(tab==0)return '<div class="bar">'+FT.map(function(f,i){return '<div class="'+(i==flt?'on':'')+'" data-f="'+i+'">'+f[0]+'</div>'}).join("")+'</div>'+list(function(c){return !FT[flt][1]||c.kind==FT[flt][1]},"لا توجد محادثات. اضغط الزر أدناه لبدء محادثة.");
 if(tab==1)return list(function(c){return c.kind=="dm"},"لا توجد جهات اتصال بعد. ابحث باسم المستخدم من الزر أدناه.");
 if(tab==2)return head()+blk(SET);
 return head()+'<div class="cd inf"><div>'+esc(ME.bio||"—")+'<small>النبذة</small></div><div>@'+ME.username+'<small>اسم المستخدم</small></div></div>'+cdd(bn("تعديل البيانات","edit")+bn("تسجيل الخروج","logout",0,1))};
var _nav=nav;nav=function(){var n=chats.reduce(function(a,c){return a+c.u},0);return _nav().replace(/<span class="nb">.*?<\/span>/,n?'<span class="nb">'+ar(n)+'</span>':'')};

open_=function(n,i){CONV=chats[i];M=[];var c=$("chat");c.classList.add("show");$("cn").textContent=CONV.n;
 var a=$("ca");a.style.cssText="width:44px;height:44px;font-size:18px;"+bg(CONV.id);a.textContent=CONV.n.trim()[0];
 $("cs").textContent=CONV.kind=="dm"?(CONV.online?"متصل":"غير متصل"):CONV.kind=="group"?"مجموعة":"قناة";
 c.querySelector(".pin").style.display="none";
 c.querySelector(".cm2").style.display=CONV.kind=="channel"&&CONV.role=="member"?"none":"";
 draw();pull()};
function pull(){var id=CONV&&CONV.id;if(!id)return Promise.resolve();
 return api("msgs",{conv:id,after:M.length?M[M.length-1].id:0}).then(function(j){if(!CONV||CONV.id!=id)return;
  var add=j.rows.filter(function(r){return !M.some(function(x){return x.id==r.id})});if(!add.length)return;
  if(M.length&&!S.silent&&add.some(function(r){return !r.mine}))beep();M=M.concat(add);draw()}).catch(function(){})}
function media(id){return URLS[id]||(URLS[id]=api("media",{id:id}).then(function(j){return fetch("data:application/octet-stream;base64,"+j.data).then(function(r){return r.blob()}).then(function(b){
  var ok=/^(image|audio|video)\//.test(j.mime)&&!/svg/.test(j.mime);return URL.createObjectURL(new Blob([b],{type:ok?j.mime:"application/octet-stream"}))})}))}
function part(m){if(!m.media_id)return"";var t=m.meta.mime||"",k=/svg/.test(t)?"":t.split("/")[0],st='style="max-width:100%;max-height:320px;border-radius:12px;display:block"';
 if(k=="image")return '<img data-mid="'+m.media_id+'" '+st+'>';
 if(k=="audio")return '<audio data-mid="'+m.media_id+'" controls style="max-width:100%"></audio>';
 if(k=="video")return '<video data-mid="'+m.media_id+'" controls playsinline '+st+'></video>';
 return '<div data-dl="'+m.media_id+'" data-name="'+esc(m.meta.name)+'" style="cursor:pointer">📄 '+esc(m.meta.name)+' • '+Math.ceil(m.meta.size/1024)+' KB ⬇</div>'}
draw=function(){var e=$("ms");e.innerHTML=M.map(function(m){return '<div class="m'+(m.mine?' o':'')+'">'+(!m.mine&&CONV.kind=="group"?'<b style="color:var(--bl);display:block">'+esc(m.name)+'</b>':'')+part(m)+esc(m.body)+'<small>'+hm(m.created_at)+'</small></div>'}).join("");
 e.querySelectorAll("[data-mid]").forEach(function(x){media(x.dataset.mid).then(function(u){x.onload=x.onloadedmetadata=function(){e.scrollTop=e.scrollHeight};x.src=u}).catch(function(){})});e.scrollTop=e.scrollHeight};
function post(body,mid){return api("send",{conv:CONV.id,body:body,media:mid}).then(function(){return pull()})}
send=function(){var i=$("inp"),v=i.value.trim();if(!v||!CONV)return;i.value="";i.dispatchEvent(new Event("input",{bubbles:true}));post(v).catch(function(){i.value=v})};
function upload(file,name){if(!CONV)return;if(file.size>5*1048576){toast(ERR.too_big);return}var id=CONV.id,r=new FileReader();toast("جارٍ الإرسال…");
 r.onload=function(){api("upload",{name:name,mime:file.type,data:r.result.split(",")[1]||""}).then(function(j){if(CONV&&CONV.id==id)return post("",j.id)}).catch(function(){})};r.readAsDataURL(file)}
function pick(accept){var f=document.createElement("input");f.type="file";if(accept)f.accept=accept;f.onchange=function(){if(f.files[0])upload(f.files[0],f.files[0].name)};f.click()}
function record(video){
 if(!navigator.mediaDevices||!window.MediaRecorder){toast("التسجيل غير مدعوم في هذا المتصفح");return}
 navigator.mediaDevices.getUserMedia({audio:true,video:video?{width:480,facingMode:"user"}:false}).then(function(st){
  var parts=[],ok=false,mr=new MediaRecorder(st,{videoBitsPerSecond:500000,audioBitsPerSecond:32000});
  var d=cover("rec",(video?'<video id="pv" autoplay muted playsinline style="max-width:100%;max-height:55vh;border-radius:18px"></video>':'<div style="font-size:54px">🎙️</div>')+'<div>جارٍ التسجيل… (دقيقة كحد أقصى)</div><div class="bn" id="rs">إيقاف وإرسال</div><div class="bn g" id="rx">إلغاء</div>');
  if(video)$("pv").srcObject=st;
  mr.ondataavailable=function(e){parts.push(e.data)};
  mr.onstop=function(){clearTimeout(rec);st.getTracks().forEach(function(t){t.stop()});d.remove();if(!ok)return;
   var type=(video?"video/":"audio/")+(/mp4/.test(mr.mimeType)?"mp4":"webm");upload(new Blob(parts,{type:type}),(video?"video.":"voice.")+type.split("/")[1])};
  function stop(s){ok=s;if(mr.state!="inactive")mr.stop()}
  $("rs").onclick=function(){stop(true)};$("rx").onclick=function(){stop(false)};rec=setTimeout(function(){stop(true)},60000);mr.start()
 }).catch(function(){toast("اسمح بالوصول إلى المايكروفون والكاميرا")})}
document.addEventListener("click",function(e){
 var sd=e.target.closest("#sd");
 if(sd&&!$("inp").value){e.stopPropagation();cover("ch",'<div class="bn" data-r="0">🎙️ تسجيل صوتي</div><div class="bn" data-r="1">🎥 تسجيل فيديو</div><div class="bn g" data-r="">إلغاء</div>').onclick=function(ev){var b=ev.target.closest("[data-r]");if(!b)return;$("ch").remove();if(b.dataset.r)record(+b.dataset.r)};return}
 var dl=e.target.closest("[data-dl]");if(dl)media(dl.dataset.dl).then(function(u){var a=document.createElement("a");a.href=u;a.download=dl.dataset.name;a.click()}).catch(function(){});
 if(e.target.closest("[data-back]"))CONV=null},true);

function goto_(id){last="";HS=[];$("sp").classList.remove("show");tab=0;flt=0;return loadList().then(function(){for(var i=0;i<chats.length;i++)if(chats[i].id==id)open_(chats[i].n,i)})}
function newChat(){return cdd('<input class="fi" id="q" placeholder="ابحث باسم المستخدم أو اسم القناة" autocomplete="off">'+bn("بحث","find")+'<div id="res"></div>',"محادثة جديدة")+cdd('<input class="fi" id="gt" placeholder="اسم المجموعة أو القناة" maxlength="60"><input class="fi" id="gm" placeholder="أسماء المستخدمين، تفصل بينها فاصلة" dir="ltr">'+bn("إنشاء مجموعة","mk","group")+bn("إنشاء قناة عامة","mk","channel",1),"مجموعة أو قناة")}
PX["رسالة جديدة"]=PX["جهة اتصال جديدة"]=newChat;
PX["الحساب"]=function(){return cdd('<input class="fi" id="en" value="'+esc(ME.name)+'" maxlength="60" placeholder="الاسم"><input class="fi" id="eb" value="'+esc(ME.bio)+'" maxlength="140" placeholder="النبذة">'+bn("حفظ","save"),"@"+ME.username)};
PX["سياسة الخصوصية"]=function(){return cdd('<p style="line-height:1.9;padding:10px 0">'+NOTICE+'</p>')};
PX["ملف جهة الاتصال"]=function(){var c=CONV;if(!c)return"";return '<div class="pr"><div class="av big" style="'+bg(c.id)+'">'+esc(c.n.trim()[0])+'</div><h2>'+esc(c.n)+'</h2><p>'+(c.user?"@"+esc(c.user):c.kind=="group"?"مجموعة":"قناة")+'</p></div>'+(c.kind!="dm"&&c.role!="member"?cdd('<input class="fi" id="am" placeholder="اسم المستخدم" dir="ltr">'+bn("إضافة عضو","addm")):'')+(c.kind!="dm"&&c.role!="owner"?cdd(bn("مغادرة","leave",0,1)):'')};
var _act=act;act=function(a,x,t){switch(a){
 case "attach":pick();break;
 case "na":if(t&&t.classList.contains("gf"))pick("image/gif");else toast("غير متوفر بعد");break;
 case "bell":S.silent=!S.silent;sv();$("bll").innerHTML=bellI();toast(S.silent?"تم كتم صوت التنبيه":"تم تشغيل صوت التنبيه");break;
 case "menu":document.getElementById("app").insertAdjacentHTML("beforeend",'<div class="mn" id="mn"><div data-act="themeT">تبديل الوضع الليلي</div><div data-act="goset">الإعدادات</div></div>');break;
 case "edit":pg("الحساب");break;
 case "logout":api("logout").then(signOut,signOut);break;
 case "save":api("profile",{name:$("en").value,bio:$("eb").value}).then(function(){return api("me")}).then(function(j){ME=j.me;toast("تم الحفظ");render()}).catch(function(){});break;
 case "find":api("search",{q:$("q").value}).then(function(j){$("res").innerHTML=j.users.map(function(u){return '<div class="st" data-act="dm" data-x="'+u.username+'"><div class="a">'+esc(u.name)+' <span style="color:var(--mu)">@'+u.username+'</span></div></div>'}).concat(j.channels.map(function(c){return '<div class="st" data-act="join" data-x="'+c.id+'"><div class="a">📢 '+esc(c.title)+'</div></div>'})).join("")||'<p class="fn">لا توجد نتائج</p>'}).catch(function(){});break;
 case "dm":api("dm",{username:x}).then(function(j){return goto_(j.id)}).catch(function(){});break;
 case "join":api("join",{conv:+x}).then(function(j){return goto_(j.id)}).catch(function(){});break;
 case "mk":api("create",{kind:x,title:$("gt").value,members:$("gm").value.split(/[,،\s]+/).filter(Boolean).map(function(s){return s.replace(/^@/,"")})}).then(function(j){return goto_(j.id)}).catch(function(){});break;
 case "addm":api("add_member",{conv:CONV.id,username:$("am").value.replace(/^@/,"")}).then(function(){toast("تمت الإضافة");$("am").value=""}).catch(function(){});break;
 case "leave":api("leave",{conv:CONV.id}).then(function(){CONV=null;$("chat").classList.remove("show");return goto_(0)}).catch(function(){});break;
 default:_act(a,x,t)}};

function start(me){ME=me;S.name=me.name;S.user=me.username;S.bio=me.bio;sv();chats=[];stories=[];contacts=[];ms={};last="";flt=0;tab=0;$("chat").classList.remove("show");render();loadList();
 var n=0;setInterval(function(){if(document.hidden||$("susp"))return;pull();if(++n%3==0&&!$("sb"))loadList()},3000)}
chats=[];stories=[];contacts=[];
if(TK)api("me").then(function(j){start(j.me)}).catch(function(e){if(e.message=="net")setTimeout(function(){location.reload()},4000)});else auth(false);
})();
