const R=n=>'\u20b9'+Math.round(n).toLocaleString('en-IN'),$=s=>document.querySelector(s),V=id=>+document.getElementById(id).value||0;
document.querySelectorAll('.tabs>.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tabs>.tab,.pnl').forEach(x=>{x.classList.remove('on');x.removeAttribute&&x.setAttribute('aria-selected','false')});t.classList.add('on');t.setAttribute('aria-selected','true');document.getElementById(t.dataset.p).classList.add('on');history.replaceState(null,'','#'+t.dataset.p)});
if(location.hash){const t=document.querySelector('.tab[data-p="'+location.hash.slice(1)+'"]');t&&t.click()}
const wl=m=>WA+encodeURIComponent(m);
/* INCOME TAX UI */
const TPN={ind:'Individual',huf:'HUF',aop:'AOP / BOI',ajp:'Artificial juridical person',firm:'Firm / LLP',dom:'Domestic company','for':'Foreign company',coop:'Co-operative society',loc:'Local authority'};let SEL=-1;
function gv(id){const e=document.getElementById(id);return e&&!e.closest('.hide')?(+e.value||0):0}
function gc(id){const e=document.getElementById(id);return !!(e&&!e.closest('.hide')&&e.checked)}
function readP(){const tp=$('#tp').value,P={tp};['sal','basic','hraRecv','rent','otherEx','pt','rent2','mun','hpInt','selfInt','biz','stcg111','l112a','lOth','stcgOth','intSav','intFD','div','othInc','win','vda','agri','d80c','d1b','d2','dself','dpar','d80e','d80g','dOth'].forEach(k=>P[k]=gv(k));
 P.res=$('#res').value=='r';P.age=+$('#age').value;P.metro=$('#metro').value=='m';P.parsen=gc('parsen');P.mmr=tp=='aop'&&($('#ashare').value=='i'||$('#amem').value=='y');P.turnHi=$('#dturn').value=='hi';P.bab=gc('dbab');P.bae=gc('cbae');P.book=gv('dbook');P.paid=gv('paid');return P}
function vis(){const tp=$('#tp').value;document.querySelectorAll('#incometax [data-for]').forEach(e=>e.classList.toggle('hide',!e.dataset.for.split(',').includes(tp)))}
function rows(a){return a.filter(x=>x).map(x=>`<div class="rw"><span>${x[0]}</span><b style="font-weight:${x[2]?600:400}">${(x[1]||0)<0?'- '+R(-x[1]):R(x[1]||0)}</b></div>`).join('')}
function taxCalc(){vis();const P=readP(),out=$('#tres');
 const inc=Math.abs(P.sal)+Math.abs(P.rent2)+Math.abs(P.biz)+P.stcg111+P.l112a+P.lOth+P.stcgOth+P.intSav+P.intFD+P.div+P.othInc+P.win+P.vda;
 if(!inc){out.innerHTML='<h3>Your result</h3><p style="margin-top:1rem;color:#8ea3bb">Enter your income to see the tax, regime comparison and a full breakdown.</p>';return}
 const sc=scen(P);let best=0;sc.forEach((s,i)=>{if(s.r.total<sc[best].r.total)best=i});const sel=SEL>=0&&SEL<sc.length?SEL:best,s=sc[sel],r=s.r,mx=Math.max(...sc.map(x=>x.r.total),1);
 const diff=sc.length>1?Math.abs(sc[0].r.total-sc[1].r.total):0,paid=P.paid,bal=s.r.total-paid;
 const cards=sc.map((x,i)=>`<button type="button" class="sc2 ${i==sel?'on':''}" data-i="${i}"><span>${x.name}${i==best&&sc.length>1?'<span class="win">Lowest</span>':''}</span><b>${R(x.r.total)}</b><div class="bar"><i style="width:${x.r.total/mx*100}%"></i></div></button>`).join('');
 const spec=r.s111+r.l112,sp0=P.stcg111+Math.max(0,P.l112a-125000)+P.lOth;
 const bd=rows([['Salary (after exemptions and standard deduction)',s.h.sal],['House property',s.h.hp],['Business / profession',s.h.biz],['Short-term gains (slab rate)',s.h.stcgO],['Other sources',s.h.oth],['Gross total income',s.h.gti,1],['Less: deductions',-s.d],['Taxable income (slab / normal rate)',r.N,1],sp0?['Capital gains at special rates',sp0]:0,(P.win+P.vda)?['Winnings and virtual digital assets',P.win+P.vda]:0,['Total income',r.T,1],
  ['Tax on normal income',r.nt],r.tcg?['Tax on capital gains',r.tcg]:0,r.tw?['Tax on winnings / VDA',r.tw]:0,r.reb?['Less: rebate under 87A',-r.reb]:0,r.mrl?['Less: marginal relief on rebate',-r.mrl]:0,r.su+r.msr?['Surcharge (after marginal relief)',r.su]:0,['Health and education cess (4%)',r.cess],s.matA?['MAT applies: 14% of book profit is higher',s.matA-0]:0,['Total tax',r.total,1],paid?['Taxes already paid',-paid]:0,[bal>=0?'Tax payable':'Refund due',Math.abs(bal),1]]);
 out.innerHTML=`<h3>${TPN[P.tp]}, tax year 2026-27</h3><div class="big2" style="margin:.8rem 0">${R(Math.min(...sc.map(x=>x.r.total)))}</div><p style="color:#a9bbd0;margin-bottom:1.2rem">${sc.length>1&&diff>=1?`<b style="color:#fff">${sc[best].name}</b> is lower by ${R(diff)}.`:'Estimated total tax including surcharge and cess.'} Effective rate ${(Math.min(...sc.map(x=>x.r.total))/Math.max(1,r.T)*100).toFixed(1)}% of total income.</p>${cards}<h3 style="margin:1.4rem 0 .4rem;font-size:1.05rem">Breakdown: ${s.name}</h3>${bd}<a class="btn" style="margin-top:1.4rem" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, I used the tax calculator for a '+TPN[P.tp]+' (estimated tax '+R(r.total)+') and need help with filing.')}">Get this filed by Knowza</a>`;
 out.querySelectorAll('.sc2').forEach(b=>b.onclick=()=>{SEL=+b.dataset.i;taxCalc()})}
const ic=document.getElementById('incometax');['input','change'].forEach(ev=>ic.addEventListener(ev,e=>{if(e.target.id=='tp')SEL=-1;taxCalc()}));
$('#jr').onclick=()=>$('#tres').scrollIntoView({behavior:'smooth',block:'start'});taxCalc();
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

/* GST LATE FEE AND INTEREST */
(function(){const q=id=>document.getElementById(id),N=id=>+q(id).value||0,pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
 const ms=s=>{if(!s)return NaN;const a=s.split('-').map(Number);return Date.UTC(a[0],a[1]-1,a[2])},RR=n=>'\u20b9'+Math.round(n).toLocaleString('en-IN');
 q('lt_p').value=iso(new Date());
 function calc(){const r=q('lt_r').value,out=q('lt_res'),d=ms(q('lt_d').value),p=ms(q('lt_p').value);q('lt_tx').style.display=r=='3b'?'block':'none';
  if(isNaN(d)||isNaN(p)){out.innerHTML='<h3>Your result</h3><p style="margin-top:1rem;color:#8ea3bb">Enter the due date and the date of filing or payment to see the late fee and interest.</p>';return}
  const days=Math.round((p-d)/864e5);
  if(days<=0){out.innerHTML='<h3>No delay</h3><p style="margin-top:1rem;color:#a9bbd0">The return and payment are on or before the due date, so no late fee or interest applies.</p>';return}
  const nil=q('lt_n').checked,rate=nil?20:50,cap=nil?500:+q('lt_a').value,raw=days*rate,fee=Math.min(raw,cap),capped=raw>cap;
  let intr=0,rows='';
  if(r=='3b'){const nl=q('lt_n').checked,t=nl?0:N('lt_t'),b=nl?0:N('lt_b'),base=Math.max(0,t-b),i1=base*.18*days/365,i2=nl?0:N('lt_i')*.24*days/365;intr=Math.round(i1)+Math.round(i2);
   rows+=`<div class="rw"><span>Interest at 18% on ${RR(base)}</span><b style="font-weight:400">${RR(i1)}</b></div>`;if(i2)rows+=`<div class="rw"><span>Interest at 24% on ITC ${RR(N('lt_i'))}</span><b style="font-weight:400">${RR(i2)}</b></div>`}
  const total=fee+intr;
  out.innerHTML=`<h3>Estimated amount payable</h3><div class="big2" style="margin:.8rem 0">${RR(total)}</div><p style="color:#a9bbd0;margin-bottom:1.2rem">${days} day${days>1?'s':''} of delay.${capped?' Late fee has reached the maximum for this slab.':''}</p>
  <div class="rw"><span>Late fee (${RR(rate)} a day${capped?', capped':''})</span><b style="font-weight:600">${RR(fee)}</b></div><div class="rw"><span>&nbsp;&nbsp;CGST</span><b style="font-weight:400">${RR(fee/2)}</b></div><div class="rw"><span>&nbsp;&nbsp;SGST / UTGST</span><b style="font-weight:400">${RR(fee/2)}</b></div>
  ${r=='3b'?`<div class="rw" style="margin-top:.6rem"><span>Interest (rounded)</span><b style="font-weight:600">${RR(intr)}</b></div>${rows}`:'<div class="rw"><span>Interest</span><b style="font-weight:400">None for GSTR-1</b></div>'}
  <div class="rw"><span>Total</span><b>${RR(total)}</b></div><a class="btn" style="margin-top:1.4rem" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, I have a delayed GST return and need help filing it. The calculator shows about '+RR(total)+'.')}">Get help with late GST filing</a>`}
 q('lt_f').onclick=()=>{const m=q('lt_m').value;if(!m)return;const a=m.split('-').map(Number),day=q('lt_r').value=='3b'?20:11;q('lt_d').value=iso(new Date(a[0],a[1],day));calc()};
 const nl=()=>{const on=q('lt_n').checked;['lt_t','lt_b','lt_i'].forEach(id=>{const e=q(id);if(on){e.dataset.keep=e.value;e.value='0';e.disabled=true}else{e.disabled=false;e.value=e.dataset.keep!==undefined?e.dataset.keep:e.value;delete e.dataset.keep}})};
 q('lt_n').addEventListener('change',()=>{nl();calc()});
 document.getElementById('gstlate').addEventListener('input',calc);document.getElementById('gstlate').addEventListener('change',calc);calc();
 window.__ltcalc=calc})();
