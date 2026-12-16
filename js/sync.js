/* Supabase sync (REST, no library). Anon key is public by design. */
(function(){
var URL_="https://matmjscmabwbjzlynmxo.supabase.co",KEY="sb_publishable_d3XW2TelXjoKw_nI055zJA_SQcT4z6L";
var H={apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":"application/json"};
var dev;try{dev=localStorage.getItem("dev");if(!dev){dev=(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random());localStorage.setItem("dev",dev)}}catch(e){dev="anon"}
function req(path,opt){return fetch(URL_+"/rest/v1/"+path,opt).catch(function(){})}
var t;var _sv=sv;
sv=function(){_sv();clearTimeout(t);t=setTimeout(function(){
 req("chat_settings?on_conflict=device_id",{method:"POST",headers:Object.assign({Prefer:"resolution=merge-duplicates"},H),body:JSON.stringify({device_id:dev,cfg:S,updated_at:new Date().toISOString()})})},600)};
var _send=send;
send=function(){var i=document.getElementById("inp"),v=i&&i.value.trim(),c=document.getElementById("chat");
 _send();
 if(v&&c)req("chat_messages",{method:"POST",headers:H,body:JSON.stringify({device_id:dev,chat_name:c.dataset.k,body:v.slice(0,4000),outgoing:true})})};
req("chat_settings?select=cfg&device_id=eq."+encodeURIComponent(dev),{headers:H}).then(function(r){return r&&r.json()}).then(function(a){
 if(a&&a[0]&&a[0].cfg){var c=a[0].cfg,ch=0;for(var k in c)if(S[k]!==c[k]){S[k]=c[k];ch=1}if(ch){try{localStorage.setItem("cfg",JSON.stringify(S))}catch(e){}render()}}}).catch(function(){});
})();
