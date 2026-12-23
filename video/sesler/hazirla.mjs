// Minory çalgı sesleri: ham kayıt -> kırp, döngüyle uzat, ısıt, hafif oda, düzeyle, mp3
import {createRequire} from "module";const S=process.argv[2];const pp=createRequire(S+"/pp/x.js")("puppeteer-core");import fs from "fs";import {Mp3Encoder} from "@breezystack/lamejs";
const NY="nylon/SpanishClassicalGuitar-SFZ+FLAC-20190618/samples/";
const loop={40:[195045,205834],43:[87350,88707],46:[189797,197779],49:[112559,117999],52:[156481,162399],55:[99264,102200],58:[144130,152704],61:[120078,129365],64:[83831,88689],68:[72904,76859],71:[52884,56928],74:[39036,41608],77:[65441,68681],80:[49119,52169]};
const J=[...Object.keys(loop).map(m=>({f:`martin/${m}.wav`,o:`guitar/${m}`,loop:loop[m],sec:4.6,shelf:-6,body:3,lp:6000})),
 ...[[56,"G#3"],[59,"B3"],[62,"D4"],[65,"F4"],[67,"G4"],[70,"A#4"],[73,"C#5"],[76,"E5"],[79,"G5"],[82,"A#5"]].map(([m,n])=>({f:NY+n+".flac",o:`ukulele/${m}`,sec:3.2,shelf:-3,body:2,lp:6500})),
 ...Array.from({length:21},(_,i)=>36+i*3).map(m=>({f:`sal/${m}.flac`,o:`piano/${m}`,sec:m<60?4:m<80?3:2.2,shelf:-3,body:2,lp:6000}))];
const only=process.argv[3];const cents=fs.existsSync("cents.json")?JSON.parse(fs.readFileSync("cents.json")):{};
const b=await pp.launch({executablePath:"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"});const p=await b.newPage();
await p.evaluate(()=>{window.isle=async(b64,j)=>{const R=44100;const o=new OfflineAudioContext(1,1,R);const buf=await o.decodeAudioData(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer);const d=buf.getChannelData(0);let mx=0;for(const v of d)mx=Math.max(mx,Math.abs(v));let s=d.findIndex(v=>Math.abs(v)>mx*.04);s=Math.max(0,s-90);
 const N=Math.round(j.sec*R),x=new Float32Array(N);
 const rms=(t,w=4410)=>{let q=0;for(let i=t;i<t+w;i++)q+=(d[i]||0)**2;return Math.sqrt(q/w)};
 if(j.loop){const [a,e]=j.loop,len=e-a;const t1=s+Math.round(.35*R),t2=a-4410;const k=Math.max(1.2,Math.log(rms(t1)/Math.max(rms(t2),1e-6))/((t2-t1)/R));for(let i=0;i<N;i++){let q=s+i,g=1;if(q>=e){const n=q-a;g=Math.exp(-k*(q-e)/R);q=a+n%len}x[i]=d[q]*g}}
 else for(let i=0;i<N;i++)x[i]=d[s+i]||0;
 const ac=new OfflineAudioContext(1,N,R),B=ac.createBuffer(1,N,R);B.copyToChannel(x,0);const src=ac.createBufferSource();src.buffer=B;src.playbackRate.value=Math.pow(2,-j.cents/1200);
 const hp=ac.createBiquadFilter();hp.type="highpass";hp.frequency.value=60;const bd=ac.createBiquadFilter();bd.type="peaking";bd.frequency.value=260;bd.Q.value=.7;bd.gain.value=j.body;const sh=ac.createBiquadFilter();sh.type="highshelf";sh.frequency.value=2600;sh.gain.value=j.shelf;const lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=j.lp;lp.Q.value=-3;
 // küçük, sıcak oda (sabit tohum: her notada aynı)
 const L=Math.round(.4*R),ir=ac.createBuffer(1,L,R),h=ir.getChannelData(0);let z=7,y=0;for(let i=0;i<L;i++){z=(z*16807)%2147483647;const r=(z/2147483647)*2-1;y+=.32*(r-y);h[i]=i<300?0:y*Math.exp(-i/R/.075)}
 let e2=0;for(const v of h)e2+=v*v;for(let i=0;i<L;i++)h[i]/=Math.sqrt(e2);const cv=ac.createConvolver();cv.normalize=false;cv.buffer=ir;const wet=ac.createGain();wet.gain.value=.17;
 src.connect(hp).connect(bd).connect(sh).connect(lp).connect(ac.destination);lp.connect(cv).connect(wet).connect(ac.destination);src.start();
 const y2=(await ac.startRendering()).getChannelData(0);let q=0,pk=0;for(let i=0;i<R;i++)q+=y2[i]**2;for(const v of y2)pk=Math.max(pk,Math.abs(v));const g0=.1/Math.sqrt(q/R);{let e=0;const la=60,gs=new Float32Array(N);for(let i=0;i<N;i++){const a=Math.abs(y2[Math.min(N-1,i+la)])*g0;e=a>e?e+(a-e)*.06:e*.9995;gs[i]=e>.3?Math.pow(.3/e,.65):1}for(let i=0;i<N;i++)y2[i]*=gs[i]}q=0;pk=0;for(let i=0;i<R;i++)q+=y2[i]**2;for(const v of y2)pk=Math.max(pk,Math.abs(v));const g=Math.min(.1/Math.sqrt(q/R),.62/pk);const F=Math.round(1.1*R),out=new Int16Array(N);for(let i=0;i<N;i++){const f=i<40?i/40:i>N-F?.5+.5*Math.cos(Math.PI*(i-N+F)/F):1;out[i]=Math.round(y2[i]*g*f*32767)}
 let u=new Uint8Array(out.buffer),t="";for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode(...u.subarray(i,i+8192));return {pcm:btoa(t),pk:(pk*g).toFixed(2),r:(Math.sqrt(q/R)*g).toFixed(3)}}});
for(const j of J){if(only&&!j.o.startsWith(only))continue;j.cents=cents[j.o]||0;const r=await p.evaluate((a,j)=>isle(a,j),fs.readFileSync(j.f).toString("base64"),j);const raw=Buffer.from(r.pcm,"base64"),pcm=new Int16Array(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length));const e=new Mp3Encoder(1,44100,96),o=[];for(let i=0;i<pcm.length;i+=1152)o.push(Buffer.from(e.encodeBuffer(pcm.subarray(i,i+1152))));o.push(Buffer.from(e.flush()));{const u=Buffer.concat(o);const L=Math.floor(144*96000/44100)+((u[2]>>1)&1);fs.writeFileSync("out/"+j.o+".mp3",u.subarray(L))};console.log(j.o,"tepe",r.pk,"düzey",r.r)}
process.exit(0)
