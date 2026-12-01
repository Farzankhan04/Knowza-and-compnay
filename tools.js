const R=n=>'\u20b9'+Math.round(n).toLocaleString('en-IN'),$=s=>document.querySelector(s),V=id=>+document.getElementById(id).value||0;
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab,.pnl').forEach(x=>x.classList.remove('on'));t.classList.add('on');document.getElementById(t.dataset.p).classList.add('on');history.replaceState(null,'','#'+t.dataset.p)});
if(location.hash){const t=document.querySelector('.tab[data-p="'+location.hash.slice(1)+'"]');t&&t.click()}
const wl=m=>WA+encodeURIComponent(m);
/* INCOME TAX (FY 2026-27, resident individual) */
function slab(x,b){let t=0,p=0;for(const [l,r] of b){if(x>p)t+=(Math.min(x,l)-p)*r;p=l}return t}
const NEW=[[4e5,0],[8e5,.05],[12e5,.1],[16e5,.15],[20e5,.2],[24e5,.25],[Infinity,.3]];
function taxCalc(){const g=V('ti'),out=$('#tres');
 if(!g){out.innerHTML='<h3>Your result</h3><p style="margin-top:1rem;color:#8ea3bb">Enter your annual income to compare the old and new regimes.</p>';return}
 const sal=$('#sal').checked,age=+$('#age').value;
 const tn=Math.max(0,g-(sal?75000:0));let t1=slab(tn,NEW);t1=tn<=12e5?0:Math.min(t1,tn-12e5);
 const ded=Math.min(V('d80c'),150000)+Math.min(V('d80d'),100000)+V('hra')+Math.min(V('hl'),200000)+Math.min(V('nps'),50000)+V('oth');
 const to=Math.max(0,g-(sal?50000:0)-ded),ex=[250000,300000,500000][age];
 let t2=slab(to,[[ex,0],[5e5,.05],[1e6,.2],[Infinity,.3]]);if(to<=5e5)t2=0;
 const n=t1*1.04,o=t2*1.04,mx=Math.max(n,o,1),best=n<=o?'New':'Old',save=Math.abs(n-o);
 const card=(nm,v,tx)=>`<div class="rw" style="border:0;padding-bottom:0"><span>${nm} regime${best==nm?'<span class="win">Better</span>':''}</span><b style="font-weight:500">${R(v)}</b></div><div class="bar"><i style="width:${v/mx*100}%"></i></div><small style="color:#8ea3bb">Taxable income ${R(tx)}</small><div style="height:1rem"></div>`;
 out.innerHTML=`<h3>Estimated tax (incl. 4% cess)</h3><div class="big2" style="margin:.8rem 0">${R(Math.min(n,o))}</div><p style="color:#a9bbd0;margin-bottom:1.4rem">${save<1?'Both regimes give the same tax.':`<b style="color:#fff">${best} regime</b> saves you ${R(save)}.`} Effective rate ${(Math.min(n,o)/g*100).toFixed(1)}%.</p>${card('New',n,tn)}${card('Old',o,to)}<a class="btn" style="margin-top:.6rem" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, I used the tax calculator (income '+R(g)+') and would like help with my ITR.')}">Get my ITR filed by Knowza</a>`}
document.querySelectorAll('#incometax input,#incometax select').forEach(e=>e.addEventListener('input',taxCalc));taxCalc();
/* GST */
function gstCalc(){const a=V('ga'),c=$('#gr').value=='c';$('#gcw').style.display=c?'block':'none';const r=c?V('gc'):+$('#gr').value,inc=$('#gm').value=='rm',ig=$('#gs').value=='ig';
 let b,t;if(inc){b=a/(1+r/100);t=a-b}else{b=a;t=a*r/100}
 const d=x=>'\u20b9'+x.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2}),row=(k,v,s)=>`<div class="rw"><span>${k}</span><b style="font-weight:${s?600:400}">${v}</b></div>`;
 $('#gres').innerHTML=`<h3>GST breakup</h3><div class="big2" style="margin:.8rem 0">${d(b+t)}</div>${row('Taxable value',d(b))}${ig?row('IGST @ '+r+'%',d(t)):row('CGST @ '+r/2+'%',d(t/2))+row('SGST @ '+r/2+'%',d(t/2))}${row('Total GST',d(t),1)}${row('Final amount',d(b+t),1)}<a class="btn" style="margin-top:1.4rem" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, I need help with GST registration / returns.')}">Need help with GST?</a>`}
document.querySelectorAll('#gst input,#gst select').forEach(e=>e.addEventListener('input',gstCalc));gstCalc();
/* COMPANY FINDER */
const Q=[["How many people will own the business?",["Just me","2 or 3 partners","More than 3 owners or investors"]],["How important is protecting your personal assets (limited liability)?",["Not a big concern","Very important"]],["Do you plan to raise outside funding?",["No","Yes, or maybe later"]],["How do you feel about yearly compliance?",["Keep it as minimal as possible","Fine with proper compliance"]]];let A=[];
function fq(){const i=A.length;if(i==Q.length)return fr();
 $('#fq').innerHTML=`<div class="dots">${Q.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div><h3 style="margin-top:1.4rem">${Q[i][0]}</h3><div class="qo">${Q[i][1].map((o,k)=>`<button data-k="${k}">${o}</button>`).join('')}</div>`;
 document.querySelectorAll('#fq button').forEach(b=>b.onclick=()=>{A.push(+b.dataset.k);fq()})}
function fr(){const [o,l,f,c]=A;let t,w,s;
 if(f==1||o==2){t='Private Limited Company';s='Private Ltd Company Incorporation';w='Investors and larger teams usually need the share structure, credibility and limited liability of a private limited company.'}
 else if(o==0){if(l==1){t='Private Limited Company';s='Private Ltd Company Incorporation';w='You want to protect personal assets and build a brand. A private limited company (or a One Person Company) separates you from the business.'}else{t='Proprietorship Firm';s='Proprietorship Firm Registration';w='For a solo owner who wants a quick start and minimal compliance, a proprietorship is the simplest route.'}}
 else if(l==1||c==1){t='LLP (Limited Liability Partnership)';s='Partnership & LLP Registration';w='Partners get limited liability with lighter compliance than a private limited company.'}
 else{t='Partnership Firm';s='Partnership & LLP Registration';w='A partnership deed and registration is the quickest way for 2 or 3 partners to start together with low compliance.'}
 $('#fq').innerHTML=`<div class="dots"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></div><p style="margin-top:1.4rem;color:#6a7d94">Our suggestion</p><h2 style="margin:.3rem 0 1rem">${t}</h2><p style="color:#41546b">${w}</p><div class="cta" style="margin-top:1.8rem"><a class="btn" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, the company finder suggested '+t+'. I would like to discuss '+s+'.')}">Talk to Imran about this</a><button class="btn o" style="color:#0c1626;box-shadow:inset 0 0 0 1px #3b78bd" id="rs">Start over</button></div><p class="nt">This is general guidance only. The best structure depends on your full situation, so confirm with a consultation.</p>`;
 $('#rs').onclick=()=>{A=[];fq()}}
fq();

/* DUE DATES */
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'],MS=MN.map(m=>m.slice(0,3));
const MR=[[7,'TDS / TCS payment','TDS'],[10,'GSTR-7 and GSTR-8 (GST TDS / TCS returns)','GST'],[11,'GSTR-1 (monthly filers)','GST'],[13,'GSTR-1 IFF and GSTR-5 / 6 (QRMP and ISD)','GST'],[15,'PF and ESI payment and returns','PF'],[20,'GSTR-3B (monthly filers)','GST'],[25,'GST PMT-06 payment (QRMP filers)','GST']];
const ADV={5:'1st instalment, 15%',8:'2nd instalment, 45%',11:'3rd instalment, 75%',2:'Final instalment, 100%'},TQ={0:'Q3 (Oct to Dec)',4:'Q4 (Jan to Mar)',6:'Q1 (Apr to Jun)',9:'Q2 (Jul to Sep)'};
const ONE=[['2026-12-31','Last date for belated / revised ITR, AY 2026-27','IT'],['2026-12-31','GSTR-9 / 9C annual return for FY 2025-26','GST'],['2027-03-31','Last day for tax-saving investments (old regime)','IT']];
const CL={GST:'GST',TDS:'TDS / TCS',IT:'Income Tax',PF:'PF / ESI'};let DF='all';
function events(){const n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate()),end=new Date(t0);end.setDate(end.getDate()+90);const ev=[];
 for(let k=0;k<5;k++){const d=new Date(n.getFullYear(),n.getMonth()+k,1),y=d.getFullYear(),m=d.getMonth(),pm=(m+11)%12,py=m?y:y-1;
  MR.forEach(r=>ev.push({d:new Date(y,m,r[0]),t:r[1]+' for '+MN[pm]+' '+py,c:r[2]}));
  if(ADV[m])ev.push({d:new Date(y,m,15),t:'Advance tax, '+ADV[m],c:'IT'});
  if(TQ[m]!==undefined)ev.push({d:new Date(y,m,m==4||m==6||m==9||m==0?31:30),t:'TDS / TCS quarterly return, '+TQ[m],c:'TDS'})}
 ONE.forEach(o=>ev.push({d:new Date(o[0]+'T00:00:00'),t:o[1],c:o[2]}));
 return ev.filter(e=>e.d>=t0&&e.d<=end).sort((a,b)=>a.d-b.d||a.t.localeCompare(b.t))}
function ics(e){const p=x=>String(x).padStart(2,'0'),f=d=>d.getFullYear()+p(d.getMonth()+1)+p(d.getDate()),n=new Date(e.d);n.setDate(n.getDate()+1);
 const b=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Knowza//Due dates//EN','BEGIN:VEVENT','UID:'+f(e.d)+Math.random().toString(36).slice(2)+'@knowza','DTSTAMP:'+f(new Date())+'T000000Z','DTSTART;VALUE=DATE:'+f(e.d),'DTEND;VALUE=DATE:'+f(n),'SUMMARY:'+e.t,'DESCRIPTION:Reminder from Knowza and Company. Confirm the date on the official portal.','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Due tomorrow','TRIGGER:-PT15H','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([b],{type:'text/calendar'}));a.download='due-date-reminder.ics';document.body.appendChild(a);a.click();a.remove()}
function dd(){const ev=events().filter(e=>DF=='all'||e.c==DF),t0=new Date();t0.setHours(0,0,0,0);let last='';
 $('#dfl').innerHTML=['all','GST','TDS','IT','PF'].map(k=>`<button class="tab ${DF==k?'on':''}" data-f="${k}">${k=='all'?'All':CL[k]}</button>`).join('');
 $('#dlist').innerHTML=ev.length?ev.map((e,i)=>{const h=e.d.getFullYear()+e.d.getMonth(),mh=MN[e.d.getMonth()]+' '+e.d.getFullYear(),df=Math.round((e.d-t0)/864e5),w=df==0?'Today':df==1?'Tomorrow':'In '+df+' days';
  const r=(mh!=last?`<div class="mh">${mh}</div>`:'')+`<div class="ev"><div class="dt"><b>${e.d.getDate()}</b><small>${MS[e.d.getMonth()]}</small></div><div><div>${e.t}</div><span class="cp">${CL[e.c]}</span> <small style="color:#6a7d94">${w}</small></div><button class="tab rm" data-i="${i}">Remind me</button></div>`;last=mh;return r}).join(''):'<p style="padding:1rem 0">No dates in this filter for the next 90 days.</p>';
 document.querySelectorAll('#dfl .tab').forEach(b=>b.onclick=()=>{DF=b.dataset.f;dd()});
 document.querySelectorAll('#dlist .rm').forEach(b=>b.onclick=()=>ics(ev[+b.dataset.i]))}
dd();
