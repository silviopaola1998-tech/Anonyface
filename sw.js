const CACHE='anonyface-v1';
const ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/';
const MP='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const MODEL='https://cdn.jsdelivr.net/gh/PINTO0309/yolov9-wholebody15-onnxruntime-web-test@b9da9aeb223766400fc2cec1c50ec8ad7ec10b48/yolov9_t_wholebody15_post_0145_1x3x480x640';
const PRE=[
 './','./index.html','./manifest.json','./icon-192.png','./icon-512.png',
 ORT+'ort.min.mjs',ORT+'ort.webgpu.min.mjs',
 ORT+'ort-wasm-simd-threaded.mjs',ORT+'ort-wasm-simd-threaded.wasm',
 ORT+'ort-wasm-simd-threaded.jsep.mjs',ORT+'ort-wasm-simd-threaded.jsep.wasm',
 MODEL+'.onnx',MODEL+'_webgpu.onnx',
 MP+'/vision_bundle.mjs',
 MP+'/wasm/vision_wasm_internal.js',MP+'/wasm/vision_wasm_internal.wasm',
 MP+'/wasm/vision_wasm_nosimd_internal.js',MP+'/wasm/vision_wasm_nosimd_internal.wasm',
 'https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite',
 'https://cdn.jsdelivr.net/npm/mediabunny@1.65.0/+esm',
 'https://cdn.jsdelivr.net/npm/heic-to@1.5.2/dist/iife/heic-to.js',
 'https://cdn.jsdelivr.net/npm/utif@3.1.0/+esm',
 'https://cdn.jsdelivr.net/npm/gifenc@1.0.3/+esm'
];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await Promise.allSettled(PRE.map(async u=>{const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r);}));
 await self.skipWaiting();
})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})());});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET')return;
 if(e.request.mode==='navigate'){
  e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(CACHE).then(c=>c.put('./index.html',x));return r;}).catch(()=>caches.match('./index.html')));
  return;
 }
 const cacheable=u.origin===location.origin||u.hostname==='cdn.jsdelivr.net'||u.hostname==='storage.googleapis.com';
 if(!cacheable)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:false}).then(hit=>hit||fetch(e.request).then(r=>{
   if(r.ok){const x=r.clone();caches.open(CACHE).then(c=>c.put(e.request,x));}
   return r;
 })));
});
