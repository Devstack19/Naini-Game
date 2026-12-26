package in.lakerun;
/** Plain Java test, so it runs without an Android SDK. Started by tests/run.cjs. */
public final class AssetPathTest {
 private static int failures=0;
 private static void same(String what,String want,String got){
  if(want==null?got!=null:!want.equals(got)){failures++;System.err.println("FAIL "+what+": wanted "+want+", got "+got);}
 }
 public static void main(String[] args){
  // Files the game already loads.
  for(String p:new String[]{"index.html","run.js","asphalt-nor_gl.jpg","CDLA-Permissive-2.0.txt"})same(p,p,AssetPath.clean("/"+p));
  // Subfolders.
  same("folder","models/car.glb",AssetPath.clean("/models/car.glb"));
  same("deep folder","data/missions/m01_wapsi.json",AssetPath.clean("/data/missions/m01_wapsi.json"));
  // Everything unsafe or malformed.
  for(String p:new String[]{null,"","/","//","run.js","/..","/../x","/a/../x","/a/..","/./x","/a/./x","/a//b","//a","/a/","/.hidden","/a/.hidden","/a\\b","/a/..\\b","/%2e%2e/x","/a b","/a\n","/a\u0000b","/a:b","/\u0905"})
   same("reject "+p,null,AssetPath.clean(p));
  String[][] types={{"index.html","text/html"},{"run.js","application/javascript"},{"a.css","text/css"},{"a.json","application/json"},{"a.txt","text/plain"},
   {"a.png","image/png"},{"a.jpg","image/jpeg"},{"a.webp","image/webp"},{"a.svg","image/svg+xml"},{"a.ktx2","image/ktx2"},
   {"stand.glb","model/gltf-binary"},{"a.wasm","application/wasm"},{"a.ogg","audio/ogg"},{"a.mp3","audio/mpeg"},
   {"dir.js/file.JSON","application/json"},{"dir.js/file","application/octet-stream"},{"a.xyz","application/octet-stream"}};
  for(String[] t:types)same("type of "+t[0],t[1],AssetPath.mime(t[0]));
  if(failures>0)System.exit(1);
  System.out.println("Asset paths and MIME types OK");
 }
}
