'use strict';
const A=require('node:assert/strict'), M=require('./model.js');
let count=0;const check=(v,msg)=>{count++;A.ok(v,msg)},near=(a,b,t=1e-10)=>check(Math.abs(a-b)<=t*Math.max(1,Math.abs(b)),a+' != '+b);
const p={...M.defaults};
check(M.H===6.62607015e-34);near(M.HC,1239.8419843320026,1e-12);
for(let mat of Object.keys(M.materials))for(let nm=150;nm<=750;nm+=5){let z=M.physics({...p,mat,nm});check(z.k>=0);check(z.emit===(z.photon>M.materials[mat].phi));check(Math.abs(z.freq*nm*1e-9/M.C-1)<1e-14);let q={...p,mat,nm};let prior=-1;for(let v=-7;v<=3;v+=.25){let i=M.ideal(q,v);check(i>=0&&i<=z.sat+1e-10);check(i>=prior-1e-10);prior=i}check(M.ideal({...q,power:0},1)===0);near(M.ideal({...q,power:30},1),M.ideal({...q,power:60},1)/2);if(z.emit){near(M.ideal(q,-z.k),0);near(M.physics({...q,power:10}).k,z.k)}else check(M.ideal(q,3)===0)}
let rr=M.rng(123),ss=M.rng(123);for(let i=0;i<500;i++)check(rr()===ss());
let draws=[];rr=M.rng(87);for(let i=0;i<10000;i++)draws.push(M.normal(rr));let mean=draws.reduce((a,b)=>a+b,0)/draws.length,variance=draws.reduce((a,b)=>a+(b-mean)**2,0)/draws.length;check(Math.abs(mean)<.04);check(Math.abs(variance-1)<.05);
let o=M.scan(p,M.rng(p.seed)),f=M.endpoint(o);check(o.points.length===401);check(o.points[0].v===-7&&o.points.at(-1).v===3);check(f.ok);check(Math.abs(f.stop-M.physics(p).stop)<.1);
check(!M.endpoint(M.scan({...p,power:0},M.rng(42))).ok);check(!M.endpoint(M.scan({...p,nm:750},M.rng(42))).ok);
let rows=[150,180,254,313,365].map(nm=>({...p,nm,stop:M.physics({...p,nm}).stop}));let fit=M.planck(rows);check(fit.ok);check(Math.abs(fit.h/M.H-1)<1e-12);near(fit.phi,M.materials.Na.phi,1e-12);check(!M.planck(rows.slice(0,2)).ok);check(!M.planck([rows[0],rows[0],rows[0]]).ok);check(!M.planck([...rows,{...rows[0],mat:'K'}]).ok);check(!M.planck([...rows,{...rows[0],offset:.1}]).ok);
let offRows=rows.map(x=>({...x,offset:.17,stop:x.stop+.17}));let off=M.planck(offRows);check(Math.abs(off.h/M.H-1)<1e-12);near(off.phi,M.materials.Na.phi-.17,1e-12);
let sampled=[],rng=M.rng(p.seed);for(let nm of [150,180,200,254,313,365,405]){let q={...p,nm},s=M.scan(q,rng),e=M.endpoint(s);if(e.ok)sampled.push({...q,stop:e.stop})}let est=M.planck(sampled);check(est.ok);check(Math.abs(est.h/M.H-1)<.08);
console.log(count+' assertions passed.');
console.log('Default stopping theory '+M.physics(p).stop.toFixed(6)+' V; measured fit '+f.stop.toFixed(6)+' V; tail points '+f.pts.length);
console.log('Complete seeded scan fit '+sampled.length+' wavelength records; h='+est.h.toExponential(8)+' J s; R²='+est.fit.r2.toFixed(7)+'; apparent work function='+est.phi.toFixed(5)+' eV.');
console.log('Seeded Gaussian variance '+variance.toFixed(5));
