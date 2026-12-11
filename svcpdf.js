/* Documents checklist PDF for each service page */
(function(){const K=window.KZ;if(!K||typeof SV==='undefined')return;
const REL={'gst-registration-returns':['accounting-bookkeeping-services','msme-udyam-registration','income-tax-returns-refunds','proprietorship-firm-registration'],
'income-tax-returns-refunds':['accounting-bookkeeping-services','gst-registration-returns','digital-signature-class-3-combo'],
'digital-signature-class-3-combo':['private-ltd-company-incorporation','gst-registration-returns','import-export-license-iec-code','start-up-india-registration'],
'private-ltd-company-incorporation':['digital-signature-class-3-combo','gst-registration-returns','start-up-india-registration','msme-udyam-registration','accounting-bookkeeping-services'],
'partnership-llp-registration':['gst-registration-returns','msme-udyam-registration','accounting-bookkeeping-services','digital-signature-class-3-combo'],
'society-trust-ngo-registrations':['ngo-darpan-csr-registration','accounting-bookkeeping-services','income-tax-returns-refunds'],
'msme-udyam-registration':['gst-registration-returns','proprietorship-firm-registration','iso-9001-2026-certification','import-export-license-iec-code'],
'iso-9001-2026-certification':['msme-udyam-registration','digital-signature-class-3-combo','gst-registration-returns'],
'ngo-darpan-csr-registration':['society-trust-ngo-registrations','accounting-bookkeeping-services','income-tax-returns-refunds'],
'start-up-india-registration':['private-ltd-company-incorporation','msme-udyam-registration','digital-signature-class-3-combo','gst-registration-returns'],
'import-export-license-iec-code':['gst-registration-returns','digital-signature-class-3-combo','msme-udyam-registration'],
'shop-establishment-registration':['gst-registration-returns','msme-udyam-registration','pf-esi-registration-filing','proprietorship-firm-registration'],
'pf-esi-registration-filing':['shop-establishment-registration','accounting-bookkeeping-services','gst-registration-returns'],
'fssai-registration-annual-return':['msme-udyam-registration','gst-registration-returns','shop-establishment-registration','accounting-bookkeeping-services'],
'proprietorship-firm-registration':['msme-udyam-registration','gst-registration-returns','shop-establishment-registration','accounting-bookkeeping-services'],
'accounting-bookkeeping-services':['gst-registration-returns','income-tax-returns-refunds','pf-esi-registration-filing','msme-udyam-registration']};
const by={};SV.forEach(s=>by[sl(s[0])]=s);const page=P.replace('.html','');
const T=e=>e?e.textContent.trim().replace(/\s+/g,' '):'',Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
function spec(){const title=T(Q('.ph h1')),intro=T(Q('.ph .lead'));
 const docs=QA('#docs .tk li').map(l=>['[    ]',T(l)]),steps=QA('#process .stp li').map((l,i)=>(i+1)+'. '+T(l.querySelector('b'))+': '+T(l.querySelector('span')));
 const info={};QA('#info>div').forEach(d=>info[T(d.querySelector('h3'))]=T(d.querySelector('p')));
 const faq=QA('.paper details').map(d=>'Q. '+T(d.querySelector('summary'))+'\nA. '+T(d.querySelector('p'))).join('\n');
 const rl=(REL[page]||[]).map(k=>by[k]).filter(Boolean).map(s=>'- '+s[0]+': '+s[1]).join('\n');
 return{no:'',brand:true,title:'DOCUMENTS CHECKLIST',meta:[['Date',K.long()]],blocks:[{h:'Service',lines:[title,intro]}],
  table:{cols:[{h:'Done',w:50},{h:'Documents required',w:445}],rows:docs},
  sections:[{h:'How we do it',t:steps.join('\n')},{h:'Who it is for',t:info['Who it is for']},{h:'Typical timeline',t:info['Typical timeline']},{h:'Good to know',t:info['Good to know']},{h:'Common questions',t:faq},{h:'You may also need',t:rl},{h:'Get a quote',t:'Message us on WhatsApp at +91 92208 48705 for a quote. We will confirm the exact documents for your case.'}],
  footer:['Knowza and Company | 65A, Lane no. 7, Pratap Nagar, Mayur Vihar, Phase-1, Delhi - 110091','+91 92208 48705 | contactadvocateimran@gmail.com | General checklist. Requirements can vary with your case.']}}
const name=()=>'Documents-checklist-'+page+'.pdf';
QA('[data-pdf]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{await K.save(await K.build(spec()),name())}catch(e){alert('Could not create the PDF. Please try again.')}b.disabled=false});
QA('[data-share]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{if(!(await K.save(await K.build(spec()),name(),true)))alert('Sharing files is not supported here. Please use Download.')}catch(e){}b.disabled=false});
})();
