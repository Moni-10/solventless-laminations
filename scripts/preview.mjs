/* Shows the finished website (the out folder) at http://localhost:4000, compressed like the real server. Measure speed here, not on npm run dev. */
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import zlib from 'node:zlib';
const R='out',P=4000,T={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',webp:'image/webp',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml',woff2:'font/woff2',mp4:'video/mp4',webm:'video/webm',ico:'image/x-icon',xml:'text/xml',txt:'text/plain'};const Z=new Map();
http.createServer((q,s)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(R,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end()}
const e=path.extname(f).slice(1),h={'content-type':T[e]||'application/octet-stream','cache-control':e==='html'?'no-cache':'public,max-age=31536000'};const n=fs.statSync(f).size;
if(/html|css|js|svg|xml|txt/.test(e)){const k=f+fs.statSync(f).mtimeMs;if(!Z.has(k))Z.set(k,zlib.gzipSync(fs.readFileSync(f)));h['content-encoding']='gzip';s.writeHead(200,h);return s.end(Z.get(k))}
const r=/bytes=(\d+)-(\d*)/.exec(q.headers.range||'');h['accept-ranges']='bytes';if(r){const a=+r[1],b=r[2]?+r[2]:n-1;h['content-range']=`bytes ${a}-${b}/${n}`;h['content-length']=b-a+1;s.writeHead(206,h);return fs.createReadStream(f,{start:a,end:b}).pipe(s)}h['content-length']=n;s.writeHead(200,h);fs.createReadStream(f).pipe(s)}).listen(P,'127.0.0.1');
console.log('http://localhost:4000');
