package in.lakerun;
import java.util.Locale;
/** Turns a request path into a safe asset name. Has no Android imports, so it can be tested on a computer. */
final class AssetPath {
 private AssetPath(){}
 /** Asset name such as "models/car.glb", or null if the path is not safe. No part may start with a dot, so ".." is refused. */
 static String clean(String path){
  String part="[a-zA-Z0-9_-][a-zA-Z0-9_.-]*";
  return path!=null && path.matches("(?:/"+part+")+") ? path.substring(1) : null;
 }
 static String mime(String name){
  String file=name.substring(name.lastIndexOf('/')+1);
  switch(file.substring(file.lastIndexOf('.')+1).toLowerCase(Locale.ROOT)){
   case "html":return "text/html";
   case "js":return "application/javascript";
   case "css":return "text/css";
   case "json":return "application/json";
   case "txt":return "text/plain";
   case "png":return "image/png";
   case "jpg":case "jpeg":return "image/jpeg";
   case "webp":return "image/webp";
   case "svg":return "image/svg+xml";
   case "ktx2":return "image/ktx2";
   case "glb":return "model/gltf-binary";
   case "wasm":return "application/wasm";
   case "ogg":return "audio/ogg";
   case "mp3":return "audio/mpeg";
   default:return "application/octet-stream";
  }
 }
}
