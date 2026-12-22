/* Local test server, no installs needed:  node serve.js */
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),PORT=5173;
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2'};
http.createServer((q,r)=>{let p;try{p=path.normalize(decodeURIComponent(q.url.split('?')[0]))}catch(e){r.writeHead(400);return r.end()}
  const f=path.join(__dirname,/[\\/]$/.test(p)?p+'index.html':p);
  if(!f.startsWith(__dirname+path.sep)||/[\\/]\./.test(f.slice(__dirname.length))){r.writeHead(404);return r.end('Not found')}
  fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'Content-Type':(e?'text/plain':T[path.extname(f)]||'application/octet-stream')+'; charset=utf-8','Cache-Control':'no-store'});r.end(e?'Not found':b)})
}).listen(PORT,()=>{console.log('On this computer:  http://localhost:'+PORT);
  for(const l of Object.values(os.networkInterfaces()).flat())if(l.family==='IPv4'&&!l.internal)console.log('Phone on your Wi-Fi: http://'+l.address+':'+PORT);console.log('Press Ctrl+C to stop.')});
