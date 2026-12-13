const WHATSAPP_NUMBER = "967715770274"; // عدّل الرقم هنا عند الحاجة
const nav=document.getElementById('nav');
document.getElementById('menuBtn').addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelectorAll('.service').forEach(btn=>btn.addEventListener('click',()=>{
 document.getElementById('serviceSelect').value=btn.dataset.service;
 document.getElementById('request').scrollIntoView({behavior:'smooth'});
}));
document.getElementById('generateBtn').addEventListener('click',()=>{
 const prompt=document.getElementById('prompt').value.trim();
 const style=document.getElementById('style').value;
 const size=document.getElementById('size').value;
 const out=document.getElementById('studioResult');
 if(!prompt){out.textContent='اكتب وصف فكرتك أولاً.';return;}
 out.textContent=`وصف التصميم المقترح: ${prompt}. النمط: ${style}. المقاس: ${size}. هوية التنفيذ: احترافية، توزيع متوازن، نصوص عربية واضحة، تفاصيل دقيقة. هذه صياغة مساعدة وليست صورة مولّدة.`;
});
document.getElementById('requestForm').addEventListener('submit',e=>{
 e.preventDefault();
 const v=id=>document.getElementById(id).value.trim();
 const msg=`طلب تصميم جديد - المصمم محمدعبدالله%0Aالاسم: ${encodeURIComponent(v('customer'))}%0Aرقم التواصل: ${encodeURIComponent(v('phone'))}%0Aالخدمة: ${encodeURIComponent(v('serviceSelect'))}%0Aالتفاصيل: ${encodeURIComponent(v('details'))}%0Aالميزانية: ${encodeURIComponent(v('budget')||'غير محددة')}%0Aموعد التسليم: ${encodeURIComponent(v('deadline'))}`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,'_blank','noopener');
});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
