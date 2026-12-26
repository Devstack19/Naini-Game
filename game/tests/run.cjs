// Runs every automatic check. Used by "npm test".
const {spawnSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path')
const root=path.join(__dirname,'..')
function run(cmd,args){
 const r=spawnSync(cmd,args,{cwd:root,stdio:'inherit'})
 if(r.error)throw r.error
 if(r.status){console.error('FAILED: '+path.basename(cmd)+' '+args.join(' '));process.exit(1)}
}
/** Finds a Java compiler: JAVA_HOME, then the PATH, then the one inside Android Studio. */
function findJdk(){
 const exe=process.platform==='win32'?'.exe':''
 const homes=[process.env.JAVA_HOME,'C:\\Program Files\\Android\\Android Studio\\jbr'].filter(Boolean)
 for(const h of homes)if(fs.existsSync(path.join(h,'bin','javac'+exe)))return path.join(h,'bin')+path.sep
 return spawnSync('javac',['-version']).status===0?'':null
}
run(process.execPath,['tools/check.cjs'])
const jdk=findJdk()
if(jdk===null)console.warn('SKIPPED: asset path test, no Java compiler found (set JAVA_HOME)')
else{
 const out=fs.mkdtempSync(path.join(os.tmpdir(),'naini-'))
 try{
  run(jdk+'javac',['-encoding','UTF-8','-d',out,'app/src/main/java/in/lakerun/AssetPath.java','tests/java/in/lakerun/AssetPathTest.java'])
  run(jdk+'java',['-cp',out,'in.lakerun.AssetPathTest'])
 }finally{fs.rmSync(out,{recursive:true,force:true})}
}
console.log('All checks passed')
