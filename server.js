const http=require("http"),fs=require("fs"),path=require("path");
const T={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"application/javascript; charset=utf-8",".json":"application/json",".png":"image/png",".svg":"image/svg+xml",".ico":"image/x-icon"};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split("?")[0]);if(p.endsWith("/"))p+="index.html";
let f=path.normalize(path.join(__dirname,p));
if(!f.startsWith(__dirname)||/server\.js|package\.json/.test(f)){r.writeHead(403);return r.end("Forbidden")}
fs.readFile(f,(e,d)=>{if(e){fs.readFile(path.join(__dirname,"index.html"),(e2,d2)=>{r.writeHead(e2?404:200,{"Content-Type":T[".html"]});r.end(d2||"Not found")});return}
r.writeHead(200,{"Content-Type":T[path.extname(f)]||"application/octet-stream"});r.end(d)})
}).listen(process.env.PORT||3000,"0.0.0.0");
