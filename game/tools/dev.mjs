// Play and develop in a desktop browser. The page reloads when the source or the assets change.
//   npm run dev                 this computer only
//   npm run dev -- --lan        also phones on the same Wi-Fi
import http from 'node:http'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import esbuild from 'esbuild'

const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),assets=path.join(root,'app/src/main/assets')
const lan=process.argv.includes('--lan'),port=Number(process.env.PORT)||5173
const types={'.html':'text/html','.js':'application/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.css':'text/css','.txt':'text/plain','.glb':'model/gltf-binary','.wasm':'application/wasm','.ogg':'audio/ogg','.mp3':'audio/mpeg','.ktx2':'image/ktx2'}
const reload="<script>new EventSource('/dev-reload').onmessage=()=>location.reload()</script>"
const pages=new Set()
let bundle=null,timer
function refresh(){clearTimeout(timer);timer=setTimeout(()=>{for(const p of pages)p.write('data: 1\n\n')},120)}

const context=await esbuild.context({
 absWorkingDir:root,entryPoints:['src/main.js'],outfile:'run.js',bundle:true,target:'chrome74',sourcemap:'inline',write:false,logLevel:'info',
 plugins:[{name:'reload',setup(b){b.onEnd(r=>{if(!r.errors.length){bundle=r.outputFiles[0].contents;refresh()}})}}]
})
await context.watch()
// run.js is written by "npm run build"; the dev bundle stays in memory.
fs.watch(assets,{recursive:true},(_,file)=>{if(file!=='run.js')refresh()})

const server=http.createServer((req,res)=>{
 let name
 try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html'}catch{res.writeHead(400).end();return}
 if(name==='dev-reload'){
  res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store'});res.write('\n')
  pages.add(res);req.on('close',()=>pages.delete(res));return
 }
 const send=(type,body)=>{res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});res.end(body)}
 if(name==='run.js')return bundle?send(types['.js'],bundle):res.writeHead(503).end('The first build failed. See the terminal.')
 // Same rule as AssetPath.java, so a name that fails on the phone also fails here.
 if(!/^[\w-][\w.-]*(\/[\w-][\w.-]*)*$/.test(name))return res.writeHead(404).end()
 fs.readFile(path.join(assets,name),(error,data)=>{
  if(error)return res.writeHead(404).end()
  send(types[path.extname(name).toLowerCase()]||'application/octet-stream',name==='index.html'?data+reload:data)
 })
})
server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port '+port+' is busy. Set PORT to another number.':e.message);process.exit(1)})
server.listen(port,lan?'0.0.0.0':'127.0.0.1',()=>{
 console.log('Play at http://localhost:'+port)
 if(lan)for(const list of Object.values(os.networkInterfaces()))for(const a of list)if(a.family==='IPv4'&&!a.internal)console.log('On your phone: http://'+a.address+':'+port)
})
