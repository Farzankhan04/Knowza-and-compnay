const SV=[["GST Registration & Returns","New registration, monthly and quarterly returns, notices and amendments.","Businesses of every size"],
["Income Tax Returns & Refunds","Filing for salaried, business and professional income, plus refund follow-up.","Individuals, firms, companies"],
["Digital Signature Class-3 & Combo","Class-3 DSC for tenders, MCA and GST, with combo token options.","Directors, tenderers"],
["Private Ltd Company Incorporation","Name approval, DSC, incorporation and PAN/TAN, start to finish.","Founders, start-ups"],
["Partnership & LLP Registration","Deed drafting, registration and LLP filings.","Partners, professionals"],
["Society / Trust / NGO Registrations","Formation of societies, trusts and non-profits with the right documents.","Non-profit groups"],
["MSME-Udyam / BRN Registration","Udyam certificate and BRN so you can access MSME benefits.","Small businesses"],
["Project & CMA Report","Bank-ready project reports and CMA data for loan applications.","Loan seekers"],
["NGO Darpan & CSR Registration","NGO Darpan ID and CSR-1 registration for funding eligibility.","NGOs seeking funding"],
["Start-up India Registration","DPIIT recognition to unlock start-up benefits.","Early-stage ventures"],
["Import Export License (IEC Code)","IEC code for importing and exporting goods or services.","Traders, exporters"],
["Shop & Establishment Registration","State registration for shops, offices and commercial units.","Shops and offices"],
["PF / ESI Registration & Filing","Employer registration and regular monthly filing.","Employers"],
["FSSAI Registration & Annual Return","Food licence, renewal and annual return filing.","Food businesses"],
["Proprietorship Firm Registration","Quick set-up of a proprietorship with the right registrations.","Solo owners"],
["Accounting & Bookkeeping Services","Regular books, reconciliations and reports you can rely on.","Growing businesses"]];
const P=location.pathname.split('/').pop()||'index.html',L=[["index.html","Home"],["services.html","Services"],["about.html","About"],["contact.html","Contact"]];
const WA="https://wa.me/919220848705?text=";
document.body.insertAdjacentHTML('afterbegin',`<header><div class="w nav"><a class="brand" href="index.html"><img src="assets/logo.png" alt=""><span>Knowza<small>and Company</small></span></a><button class="bg" aria-label="Menu">&#9776;</button><nav>${L.map(l=>`<a href="${l[0]}" class="${P==l[0]?'on':''}">${l[1]}</a>`).join('')}<a class="btn" href="${WA}Hello%20Knowza%20and%20Company">WhatsApp us</a></nav></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<a class="wa" href="${WA}Hello" aria-label="WhatsApp"><svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.200-1.800 1.200-.5.1-1 .2-3.300-.7-2.800-1.200-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.8 2c.1.200.1.3 0 .5l-.4.600c-.1.200-.3.300-.1.600.2.300.8 1.3 1.700 2.100 1.200 1 2.100 1.3 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.400-.2.700-.1l1.900.9c.3.100.5.200.5.300.1.200.1.800-.1 1.400z"/></svg></a>
<footer><div class="w"><div class="fg"><div><a class="brand" href="index.html"><img src="assets/logo.png" alt="" style="height:52px"><span>Knowza<small>and Company</small></span></a><p style="color:#8ea3bb;margin-top:1.2rem;max-width:32ch;font-size:.95rem">Tax, registration and compliance work for individuals, start-ups and growing businesses, led by Imran Khan.</p></div>
<div><h4>Explore</h4><ul>${L.map(l=>`<li><a href="${l[0]}">${l[1]}</a></li>`).join('')}</ul></div>
<div><h4>Popular services</h4><ul>${[0,1,3,6,13].map(i=>`<li><a href="services.html">${SV[i][0]}</a></li>`).join('')}</ul></div>
<div><h4>Reach us</h4><ul><li><a href="https://wa.me/919220848705">+91 92208 48705</a></li><li><a href="mailto:contactadvocateimran@gmail.com">contactadvocateimran@gmail.com</a></li><li><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=65A+Lane+7+Pratap+Nagar+Mayur+Vihar+Phase+1+Delhi+110091">65A, Lane no. 7, Pratap Nagar, Mayur Vihar, Phase-1, Delhi - 110091</a></li></ul></div></div>
<div class="big" aria-hidden="true">Knowza</div><div class="fb"><span>&copy; ${new Date().getFullYear()} Knowza and Company. All rights reserved.</span><span>Imran Khan, Tax Consultant</span></div></div></footer>`);
const h=document.querySelector('header'),n=document.querySelector('nav');
onscroll=()=>h.classList.toggle('s',scrollY>30);onscroll();
document.querySelector('.bg').onclick=()=>n.classList.toggle('o');
const card=s=>`<div class="sc rv"><h3>${s[0]}</h3><p>${s[1]}</p><b>For: ${s[2]}</b></div>`;
document.querySelectorAll('[data-sv]').forEach(e=>{e.innerHTML=(e.dataset.sv=='all'?SV:[0,1,3,6,9,15].map(i=>SV[i])).map(card).join('')});
document.querySelectorAll('[data-mq]').forEach(e=>{const t=SV.map(s=>s[0]).join('   \u2022   ');e.innerHTML=`<div><span>${t}</span><span>${t}</span></div>`});
document.querySelectorAll('.sc').forEach(c=>c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach((e,i)=>{e.style.transitionDelay=(i%3)*.1+'s';io.observe(e)});
document.querySelectorAll('.sc').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}});
const f=document.querySelector('form');if(f){const sel=f.querySelector('select');SV.forEach(s=>sel.add(new Option(s[0])));
f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);open(WA+encodeURIComponent(`Hello Knowza and Company,\nName: ${d.get('n')}\nPhone: ${d.get('p')}\nService: ${d.get('s')}\n${d.get('m')}`),'_blank')}}
