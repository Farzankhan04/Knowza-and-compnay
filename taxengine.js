/* Tax engine for tax year 2026-27 (pure functions) */
function slab(x,b){let t=0,p=0;for(const [l,r] of b){if(x>p)t+=(Math.min(x,l)-p)*r;p=l}return t}
const NEWS=[[4e5,0],[8e5,.05],[12e5,.1],[16e5,.15],[20e5,.2],[24e5,.25],[Infinity,.3]],oldS=ex=>[[ex,0],[5e5,.05],[1e6,.2],[Infinity,.3]],COOP=[[1e4,.1],[2e4,.2],[Infinity,.3]];
const SI=n=>[[5e6,.1],[1e7,.15],[2e7,.25],[5e7,n?.25:.37]],SF=[[1e7,.12]],SD=[[1e7,.07],[1e8,.12]],SFO=[[1e7,.02],[1e8,.05]],S10=[[0,.1]];
const rate=(t,x)=>{let r=0;for(const [a,b] of t)if(x>a)r=b;return r};
function heads(P,nw){const ind=P.tp=='ind';let sal=0;
 if(ind&&P.sal>0){const hra=nw?0:Math.min(P.hraRecv,Math.max(0,P.rent-.1*P.basic),(P.metro?.5:.4)*P.basic);sal=Math.max(0,P.sal-hra-(nw?0:P.otherEx+P.pt)-Math.min(P.sal,nw?75000:50000))}
 const pers=ind||P.tp=='huf',nav=Math.max(0,P.rent2-P.mun);let hp=nav*.7-P.hpInt-(pers&&!nw?Math.min(P.selfInt,2e5):0);hp=nw?Math.max(hp,0):Math.max(hp,-2e5);
 const oth=P.intSav+P.intFD+P.div+P.othInc;return{sal,hp,biz:P.biz,stcgO:P.stcgOth,oth,gti:Math.max(0,sal+hp+P.biz+P.stcgOth+oth)}}
function dedu(P,nw,mode,gti){let d=0;const ind=P.tp=='ind';
 if((mode=='full'||mode=='nps')&&ind)d+=Math.min(P.d2,(nw?.14:.1)*P.basic);
 if(mode=='full'){d+=Math.min(P.d80c,150000);if(ind)d+=Math.min(P.d1b,50000);const sen=ind&&P.res&&P.age>=1;
  d+=Math.min(P.dself,sen?50000:25000)+Math.min(P.dpar,P.parsen?50000:25000)+P.d80e+P.d80g+P.dOth+(sen?Math.min(P.intSav+P.intFD,50000):Math.min(P.intSav,10000))}
 if(mode=='other')d+=P.dOth;return Math.min(d,gti)}
function taxOne(c){let{N,s111,l112,w}=c;const T=N+s111+l112+w;let a=s111,b=l112;
 if(c.ex!=null){let sh=Math.max(0,c.ex-N);const x=Math.min(sh,a);a-=x;sh-=x;b-=Math.min(sh,b)}
 let nt=c.ntf(N);const nt0=nt,tcg=.2*a+.125*b,tw=.3*w;let reb=0,mrl=0;
 if(c.reb=='new'){if(T<=12e5)reb=Math.min(nt,6e4);else if(N>12e5&&nt>N-12e5){mrl=nt-(N-12e5);nt=N-12e5}}
 else if(c.reb=='old'&&T<=5e5)reb=Math.min(nt+tcg,12500);
 const ntn=Math.max(0,nt-reb),tcgn=Math.max(0,tcg-Math.max(0,reb-nt)),pre=ntn+tcgn+tw,sr=rate(c.sur,T);let su=sr*ntn+Math.min(sr,.15)*tcgn+sr*tw,msr=0;
 if(c.mr!==false){const th=[...c.sur].reverse().find(x=>T>x[0]);if(th&&su>0){const ex=T-th[0];if(N>=ex){const r=taxOne({...c,N:N-ex,mr:false});const lim=r.pre+r.su+ex;if(pre+su>lim){msr=pre+su-lim;su=lim-pre}}}}
 const cess=.04*(pre+su);return{T,N,nt:nt0,reb,mrl,ntn,tcg:tcgn,tw,sr,su,msr,cess,pre,total:pre+su+cess,s111:a,l112:b}}
function scen(P){const out=[],sp={s111:P.stcg111,l112:Math.max(0,P.l112a-125000)+P.lOth,w:P.win+P.vda},tp=P.tp;
 const run=(name,nw,mode,ntf,sur,reb,ex,note)=>{const h=heads(P,nw),d=dedu(P,nw,mode,h.gti),N=Math.max(0,h.gti-d);
  const c={N,...sp,ntf:ntf(N),ntf:ntf,sur,reb,ex,mr:sur==S10?false:true};c.ntf=ntf;const r=taxOne(c);let matA=0;
  if(note=='mat'&&P.book>0){const m=.14*P.book*(1+rate(sur,r.T))*1.04;if(m>r.total){matA=m;r.total=m}}
  out.push({name,h,d,r,matA,note})};
 const ag=(b,ex)=>N=>P.agri>5000&&N>ex?slab(N+P.agri,b)-slab(P.agri+ex,b):slab(N,b),fl=x=>N=>x*N;
 const pers=tp=='ind'||tp=='huf',rs=pers&&P.res;
 if(pers||tp=='ajp'||(tp=='aop'&&!P.mmr)){
  run('New regime',true,'nps',ag(NEWS,4e5),SI(true),tp=='ind'&&P.res?'new':null,rs?4e5:null);
  const ex=tp=='ind'&&P.res?[25e4,3e5,5e5][P.age]:25e4;
  run('Old regime',false,pers?'full':'other',ag(oldS(ex),ex),SI(false),tp=='ind'&&P.res?'old':null,rs?ex:null)}
 else if(tp=='aop')run('Flat 30% (maximum marginal rate)',false,'other',fl(.3),SI(false),null,null);
 else if(tp=='firm')run('Firm / LLP at 30%',false,'other',fl(.3),SF);
 else if(tp=='loc')run('Local authority at 30%',false,'other',fl(.3),SF);
 else if(tp=='for')run('Foreign company at 35%',false,'other',fl(.35),SFO);
 else if(tp=='dom'){run('Normal rate ('+(P.turnHi?30:25)+'%) with MAT',false,'other',fl(P.turnHi?.3:.25),SD,null,null,'mat');
  run('Section 115BAA (22%)',false,'none',fl(.22),S10);if(P.bab)run('Section 115BAB (15%)',false,'none',fl(.15),S10)}
 else if(tp=='coop'){run('Normal slab rates',false,'other',N=>slab(N,COOP),SF);run('Section 115BAD (22%)',false,'none',fl(.22),S10);if(P.bae)run('Section 115BAE (15%)',false,'none',fl(.15),S10)}
 return out}
