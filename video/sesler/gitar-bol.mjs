import fs from "fs";const D=process.argv[2];
function hp(x,sr){for(const Q of [.541,1.307]){const w=2*Math.PI*62/sr,al=Math.sin(w)/2/Q,c=Math.cos(w),a0=1+al,b0=(1+c)/2/a0,b1=-(1+c)/a0,a1=-2*c/a0,a2=(1-al)/a0;let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=x[i],y=b0*v+b1*x1+b0*x2-a1*y1-a2*y2;x2=x1;x1=v;y2=y1;y1=y;x[i]=y}}return x}
export function aif(f){const b=fs.readFileSync(f);let i=12,ch,n,bits,sr,o;while(i<b.length-8){const id=b.toString("latin1",i,i+4),L=b.readUInt32BE(i+4);if(id=="COMM"){ch=b.readInt16BE(i+8);n=b.readUInt32BE(i+10);bits=b.readInt16BE(i+14);const e=b.readUInt16BE(i+16)&0x7fff,h=b.readUInt32BE(i+18);sr=h*2**(e-16383-31)}if(id=="SSND")o=i+16;i+=8+L+(L&1)}const x=new Float32Array(n);const w=bits/8;for(let k=0;k<n;k++)x[k]=b.readIntBE(o+k*w*ch,w)/2**(bits-1);return {x:hp(x,sr),sr}}
const P={C:0,Db:1,D:2,Eb:3,E:4,F:5,Gb:6,G:7,Ab:8,A:9,Bb:10,B:11},M=s=>{const m=s.match(/^([A-G]b?)(\d)$/);return P[m[1]]+12*(+m[2]+1)};
export function pitch(x,s,sr,exp){let best=0,bf=0;const N=Math.round(.4*sr);for(let c=-250;c<=250;c+=5){const f=440*2**((exp-69+c/100)/12);let t=0;for(const h of [1,2,3]){let a=0,b=0,w=2*Math.PI*f*h/sr;for(let i=0;i<N;i+=2){const v=(x[s+i]||0)*(.5-.5*Math.cos(2*Math.PI*i/N));a+=v*Math.cos(w*i);b+=v*Math.sin(w*i)}t+=Math.sqrt(a*a+b*b)}if(t>best){best=t;bf=c}}return bf}
const O={"sulE":40,"sulA":45,"sulD":50,"sulG":55,"sulB":59,"sul_E":64};const out={};
for(const f of fs.readdirSync(D).filter(f=>f.endsWith(".aif"))){const {x,sr}=aif(D+"/"+f);const [st,rg]=f.split(".");const r=rg.match(/[A-G]b?\d/g).map(M),lo=r[0],hi=r[1]??r[0],need=hi-lo+1;
 const y=new Float32Array(Math.floor(x.length/4));for(let i=0;i<y.length;i++)y[i]=(x[4*i]+x[4*i+1]+x[4*i+2]+x[4*i+3])/4;const R=sr/4;
 const yin=a=>{const W=1200,T=Math.round(R/70);let run=0;const d=[0];let r=0;for(let t=1;t<T;t++){let q=0;for(let k=0;k<W;k++){const v=(y[a+k]||0)-(y[a+k+t]||0);q+=v*v}run+=q;d.push(q*t/(run+1e-12))}for(let t=20;t<T-1;t++)if(d[t]<.15){while(t+1<T&&d[t+1]<d[t])t++;const p=(d[t-1]-d[t+1])/(2*(d[t-1]-2*d[t]+d[t+1])||1);return {m:69+12*Math.log2(R/(t+p)/440),q:d[t]}}return null};
 const H=Math.round(R*.01),e=[];for(let i=0;i+H<y.length;i+=H){let q=0;for(let k=0;k<H;k++)q+=y[i+k]**2;e.push(10*Math.log10(q/H+1e-10))}
 const st5=[];for(let i=0;i+20<e.length;i+=5){const v=e[i]>Math.max(...[0])-62?yin(i*H):null;st5.push(v?Math.round(v.m+.15):null)}
 const best={};for(let n=lo;n<=hi;n++){const runs=[];let run=null;const close=()=>{if(run&&run.c>=4)runs.push(run);run=null};st5.forEach((v,k)=>{if(v===n){run??={a:k,z:k,c:0,g:0};run.z=k;run.c++;run.g=0}else if(run&&++run.g>4)close()});close();
  let B=null;for(const r of runs){const from=Math.max(0,r.a*5-15),to=Math.min(e.length-1,r.z*5);let m=from;for(let i=from;i<=to;i++)if(e[i]>e[m])m=i;let at=m;while(at>0&&m-at<25&&e[at-1]>e[m]-22)at--;
   const pre=at>=3?Math.max(e[at-2],e[at-3]):-100;const g=[.12,.2,.3,.45].map(t=>yin(at*H+Math.round(t*R))).filter(Boolean).map(v=>v.m).filter(v=>Math.abs(v-n)<.7).sort((a,b)=>a-b);if(!g.length)continue;const len=(to-at)/100,sc=e[m]+Math.min(len,3)*4;
   if(!B||sc>B.sc)B={sc,f,at:at*H*4,end:to*H*4,cents:Math.round((g[g.length>>1]-n)*100),len,j:e[m]-pre,pk:e[m]}}
  if(B)best[n]=B}
 const got=Object.keys(best).map(Number);got.forEach(n=>{const o=(out[st]??={});const v=best[n];o[n-O[st]]=v});
 const miss=[];for(let n=lo;n<=hi;n++)if(!best[n])miss.push(n-O[st]);
 console.log(f,"nota",got.length+"/"+need,"eksik perde",miss.join(",")||"-","sent",got.map(n=>best[n].cents).join(","),"süre",got.map(n=>best[n].len.toFixed(1)).join(","),"vuruş dB",got.map(n=>best[n].j.toFixed(0)).join(","),"tepe",got.map(n=>best[n].pk.toFixed(0)).join(","))}
fs.writeFileSync(D+"/../iowa.json",JSON.stringify(out));
