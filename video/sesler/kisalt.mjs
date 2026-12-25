// mp3 başındaki boşluk bırakılır; uygulama notanın başını kendisi bulur (chordAudio onsetOf)
// Vuruş tepesini yumuşatır: node kisalt.mjs <wav klasörü> <çıktı klasörü>
import fs from "fs";import {Mp3Encoder} from "@breezystack/lamejs";
const [,,IN,OUT]=process.argv,R=44100;
/** len: en uzun süre (sn), top: en yüksek tepe */
const K={guitar:{len:3.4,top:.33},ukulele:{len:3.4,top:.33},bass:{len:3.4,top:.33},piano:{len:3.8,top:.36}};
for(const [id,k] of Object.entries(K)){fs.mkdirSync(`${OUT}/${id}`,{recursive:true});let kb=0,mx=0;
 for(const f of fs.readdirSync(`${IN}/${id}`)){const b=fs.readFileSync(`${IN}/${id}/${f}`),i0=b.indexOf("data")+8,n=Math.min((b.length-i0)>>1,Math.round(k.len*R));const x=Float32Array.from({length:n},(_,i)=>b.readInt16LE(i0+2*i)/32768);
  // ileriye bakan kazanç: 3 ms önceden iner, 80 ms'de geri çıkar; dalgayı bükmez
  const A=Math.round(.003*R),need=new Float32Array(n);for(let i=0;i<n;i++)need[i]=Math.min(1,k.top/Math.max(1e-6,Math.abs(x[i])));
  const mn=new Float32Array(n);const q=[];for(let i=n-1;i>=0;i--){while(q.length&&need[q[q.length-1]]>=need[i])q.pop();q.push(i);while(q[0]>i+A)q.shift();mn[i]=need[q[0]]}
  let h=1;for(let i=0;i<n;i++){h=mn[i]<h?mn[i]:Math.min(mn[i],h+(1-h)/(.08*R));mn[i]=h}
  const sm=new Float32Array(n);let s=0;for(let i=0;i<n;i++){s+=mn[i]-(i>=A?mn[i-A]:mn[0]*0);if(i<A)sm[i]=s/(i+1);else sm[i]=s/A}
  const pcm=new Int16Array(n),T=Math.round(.25*R);for(let i=0;i<n;i++){const z=i>n-T?.5+.5*Math.cos(Math.PI*(i-n+T)/T):1;const v=Math.max(-k.top*1.03,Math.min(k.top*1.03,x[i]*sm[i]))*z;pcm[i]=Math.round(v*32767);mx=Math.max(mx,Math.abs(v))}
  const e=new Mp3Encoder(1,R,128),o=[];for(let i=0;i<n;i+=1152)o.push(Buffer.from(e.encodeBuffer(pcm.subarray(i,i+1152))));o.push(Buffer.from(e.flush()));const u=Buffer.concat(o);fs.writeFileSync(`${OUT}/${id}/${f.replace(".wav",".mp3")}`,u);kb+=u.length>>10}
 console.log(id,"tepe",mx.toFixed(2),kb,"KB")}
