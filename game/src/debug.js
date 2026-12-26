/**
 * Collects frame numbers and gives a summary of the last 10 seconds.
 * Draw calls are averaged, because the lake reflection is only drawn every third frame.
 */
export function meter(){
 const parts=[]
 let now={n:0,ms:0,worst:0,calls:0,most:0,tris:0}
 return {
  /** Adds one frame. Returns true every half second, when the summary is worth showing again. */
  add(ms,calls,tris){
   now.n++;now.ms+=ms;now.worst=Math.max(now.worst,ms);now.calls+=calls;now.most=Math.max(now.most,calls);now.tris+=tris
   if(now.ms<500)return false
   parts.push(now);if(parts.length>20)parts.shift()
   now={n:0,ms:0,worst:0,calls:0,most:0,tris:0}
   return true
  },
  read(){
   const last=parts[parts.length-1],sum=key=>parts.reduce((a,p)=>a+p[key],0),n=sum('n')
   return {fps:last.n*1000/last.ms,avg:n*1000/sum('ms'),worst:Math.max(...parts.map(p=>p.worst)),calls:sum('calls')/n,most:Math.max(...parts.map(p=>p.most)),tris:sum('tris')/n}
  }
 }
}

/**
 * On-screen debug panel. It is hidden until it is switched on from the pause menu or with F3.
 * @param {object} o renderer, the panel element, the menu button, and where() which returns a line about the player
 * @returns {(ms:number)=>void} call this once after each drawn frame, with the time since the frame before
 */
export function debugPanel({renderer,panel,button,mode,where}){
 // Count shadows and reflections too. Three.js would otherwise reset the numbers in the middle of a frame.
 renderer.info.autoReset=false
 const gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info')
 const gpu=String(gl.getParameter(info?info.UNMASKED_RENDERER_WEBGL:gl.RENDERER))
 let on=localStorage.debug==='1',stats=meter(),start=0
 function show(){panel.hidden=!on;button.textContent=on?'Debug · On':'Debug · Off'}
 function toggle(){on=!on;localStorage.debug=on?'1':'0';stats=meter();panel.textContent='Measuring…';show()}
 button.onclick=toggle
 addEventListener('keydown',e=>{if(e.code==='F3'&&!e.repeat){e.preventDefault();toggle()}})
 show()
 return ms=>{
  if(!start){start=performance.now();return}
  // Longer gaps are the app coming back from the background, not a slow frame.
  if(!on||ms>2000)return
  const {render,memory}=renderer.info
  if(!stats.add(ms,render.calls,render.triangles))return
  const s=stats.read(),heap=performance.memory,c=renderer.domElement
  panel.textContent=[
   'fps '+s.fps.toFixed(0)+' · 10 s avg '+s.avg.toFixed(1)+' · worst '+s.worst.toFixed(0)+' ms',
   'draw calls '+s.calls.toFixed(0)+' avg · '+s.most+' max',
   'triangles '+(s.tris/1000).toFixed(0)+'k',
   'memory '+(heap?(heap.usedJSHeapSize/1048576).toFixed(0)+' MB JS · ':'')+memory.geometries+' geo · '+memory.textures+' tex',
   where(),
   mode+' '+c.width+'×'+c.height+' · first frame after '+(start/1000).toFixed(1)+' s',
   gpu
  ].join('\n')
 }
}
