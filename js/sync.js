/* Supabase sync (REST, no library). The publishable key is public by design;
   all sensitive access goes through RLS / security-definer functions. */
(function(){
var URL_="https://xlbgcvoldlmvkjlnqjun.supabase.co",KEY="sb_publishable_rkM-lmkkQNwEyMMDDQ_law_2p8tGvWq";
var H={apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":"application/json"};
var dev;try{dev=localStorage.getItem("dev");if(!dev){dev=(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(36).slice(2));localStorage.setItem("dev",dev)}}catch(e){dev="anon-"+Date.now()}
function rpc(fn,body){return fetch(URL_+"/rest/v1/rpc/"+fn,{method:"POST",headers:H,body:JSON.stringify(body)}).then(function(r){return r.ok?r.json().catch(function(){return null}):null}).catch(function(){return null})}
function lock(){if(document.getElementById("susp"))return;var d=document.createElement("div");d.id="susp";
 d.style.cssText="position:absolute;inset:0;z-index:99;background:#0f1823;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:30px;text-align:center";
 d.innerHTML='<div style="font-size:54px">🚫</div><div style="font-size:22px;font-weight:700">تم إيقاف هذا الحساب</div><div style="opacity:.75;line-height:1.8">رُصد محتوى مخالف لسياسة المنصة. الحساب قيد المراجعة من الجهة المختصة.</div>';
 document.getElementById("app").appendChild(d)}
function chk(){rpc("chat_account_status",{dev:dev}).then(function(r){if(r&&r.status=="suspended")lock()})}
var t,_sv=sv;
sv=function(){_sv();clearTimeout(t);t=setTimeout(function(){rpc("chat_save_settings",{dev:dev,c:S})},600)};
var _send=send;
send=function(){var i=document.getElementById("inp"),v=i&&i.value.trim(),c=document.getElementById("chat");
 _send();
 if(v&&c)fetch(URL_+"/rest/v1/chat_messages",{method:"POST",headers:H,body:JSON.stringify({device_id:dev,chat_name:c.dataset.k,body:v.slice(0,4000),outgoing:true})})
  .then(function(r){if(r.status==401||r.status==403)lock();else setTimeout(chk,700)}).catch(function(){})};
rpc("chat_get_settings",{dev:dev}).then(function(c){if(c&&typeof c=="object"){var ch=0;for(var k in c)if(k!="pc"&&S[k]!==c[k]){S[k]=c[k];ch=1}if(ch){try{localStorage.setItem("cfg",JSON.stringify(S))}catch(e){}render()}}});
chk();
})();
