/* Original teaching model; all generated observations are synthetic. SI constants exact. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PhotoModel=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const H=6.62607015e-34,E=1.602176634e-19,C=299792458, HC=H*C/E*1e9;
const materials={Cs:{name:'Cesium',phi:2.10,qe:.075},K:{name:'Potassium',phi:2.30,qe:.06},Na:{name:'Sodium',phi:2.75,qe:.05},Zn:{name:'Zinc',phi:4.30,qe:.035},Cu:{name:'Copper',phi:4.70,qe:.025},X:{name:'Unknown cathode',phi:3.15,qe:.045}};
const defaults={mat:'Na',nm:254,power:60,v:0,noise:.04,dark:.08,offset:0,seed:20261225,averages:5};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const freq=nm=>C/(nm*1e-9);
function physics(p){const m=materials[p.mat],photon=HC/p.nm,k=Math.max(0,photon-m.phi),emit=photon>m.phi,threshold=HC/m.phi;const photons=(p.power/100)*1e-6/(photon*E);const sat=emit?photons*m.qe*E*1e9:0;return{photon,k,emit,threshold,freq:freq(p.nm),thresholdFreq:m.phi*E/H,sat,phi:m.phi,stop:emit?k+p.offset:null,photonRate:photons}}
/* V is collector minus cathode indicated voltage; effective V=indicated+offset.
   Synthetic axial energy distribution p(u)=2(1-u), 0<=u<=1; 70% geometrical collection at zero effective bias; positive voltage recovers remaining electrons. */
function fraction(k,v){if(k<=0)return 0;if(v<0)return .7*Math.pow(clamp(1+v/k,0,1),2);return 1-.3*Math.exp(-v/.65)}
function ideal(p,v=p.v){let z=physics(p);return z.sat*fraction(z.k,v+p.offset)}
function rng(seed){let s=Number(seed)>>>0;return function(){s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function normal(r){return Math.sqrt(-2*Math.log(Math.max(1e-15,r())))*Math.cos(2*Math.PI*r())}
function read(p,v,r,n=p.averages,off=false){let sum=0;for(let i=0;i<n;i++){let q=(off?0:ideal(p,v))+p.dark+p.noise*normal(r);sum+=Math.round(q*100)/100}return sum/n}
function scan(p,r){let points=[];const dark=read(p,0,r,20,true);for(let i=0;i<=400;i++){let v=+(-7+i*.025).toFixed(3);points.push({v,i:read(p,v,r),net:0});points.at(-1).net=points.at(-1).i-dark}return{points,dark,p:{...p},sigma:Math.hypot(p.noise,0.01/Math.sqrt(12))*Math.hypot(1/Math.sqrt(p.averages),1/Math.sqrt(20))}}
function regression(points){let n=points.length;if(n<3)return null;let mx=points.reduce((s,p)=>s+p.x,0)/n,my=points.reduce((s,p)=>s+p.y,0)/n;let xx=0,xy=0,yy=0;for(const {x,y} of points){xx+=(x-mx)**2;xy+=(x-mx)*(y-my);yy+=(y-my)**2}if(xx<1e-15)return null;let slope=xy/xx,intercept=my-slope*mx,res=points.map(p=>p.y-(slope*p.x+intercept)),sse=res.reduce((s,x)=>s+x*x,0),variance=sse/(n-2);return{n,slope,intercept,res,mx,my,xx,sse,r2:yy>0?1-sse/yy:null,seSlope:Math.sqrt(variance/xx),seIntercept:Math.sqrt(variance*(1/n+mx*mx/xx)),cov:-mx*variance/xx}}
/* Estimate endpoint from measured sqrt(net I), not theoretical K; use a predeclared retarding region and noise floor.
   Cutoffs reject weak/short scans rather than returning artificial results. */
function endpoint(s){let neg=s.points.filter(x=>x.v<=Math.min(0,-s.p.offset)-.05),peak=Math.max(...neg.map(x=>x.net));if(peak<Math.max(8*s.sigma,.15))return{ok:false,note:'Signal too weak in retarding region. Try shorter wavelength or higher power.'};let pts=neg.filter(x=>x.net>=Math.max(4*s.sigma,.06*peak)&&x.net<=.85*peak).map(x=>({x:x.v,y:Math.sqrt(x.net)}));if(pts.length<4)return{ok:false,note:'Too few reliable retarding points. Increase photon energy or power.'};let f=regression(pts);if(!f||f.slope<=0||f.r2<.9)return{ok:false,note:'Retarding-tail fit is unstable; inspect the scan and repeat.'};let stop=f.intercept/f.slope; // intercept/m = positive stopping magnitude, root=-stop
let variance=(f.seIntercept/f.slope)**2+(f.intercept*f.seSlope/f.slope**2)**2-2*f.intercept*f.cov/f.slope**3;
if(!(stop>0&&stop<=7))return{ok:false,note:'Inferred endpoint is outside the scanned range.'};
return{ok:true,stop,se:Math.max(.01,Math.sqrt(Math.max(0,variance))),fit:f,pts}}
function planck(rows){if(rows.length<3)return{ok:false,note:'Record at least three stopping measurements at distinct frequencies.'};let mat=rows[0].mat;if(rows.some(r=>r.mat!==mat))return{ok:false,note:'Fit one cathode at a time; different work functions have different intercepts.'};if(rows.some(r=>r.offset!==rows[0].offset))return{ok:false,note:'Use one contact-potential setting for a fit.'};if(new Set(rows.map(r=>r.nm)).size<3)return{ok:false,note:'Use at least three distinct wavelengths.'};let pts=rows.map(r=>({x:freq(r.nm)/1e14,y:r.stop}));let f=regression(pts);if(!f||f.slope<=0)return{ok:false,note:'Nonpositive/undefined slope. Revisit measurements.'};let h=f.slope*E/1e14,hSE=f.seSlope*E/1e14;return{ok:true,fit:f,pts,h,hSE,phi:-f.intercept,phiSE:f.seIntercept,threshold:-f.intercept/f.slope*1e14}}
return{H,E,C,HC,materials,defaults,clamp,freq,physics,fraction,ideal,rng,normal,read,scan,regression,endpoint,planck};
});
