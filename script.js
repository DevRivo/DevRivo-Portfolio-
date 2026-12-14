(() => {
const nav=document.getElementById('navLinks'), menu=document.getElementById('menuBtn');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
let lang='en';const switcher=document.getElementById('langSwitch');
switcher.addEventListener('click',()=>{
 lang=lang==='en'?'ar':'en';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-en][data-ar]').forEach(el=>el.innerHTML=el.dataset[lang]);
 switcher.textContent=lang==='en'?'EN | AR':'AR | EN';
});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.section,.hero-copy,.scene').forEach(el=>observer.observe(el));
const toast=document.getElementById('toast');document.getElementById('copyEmail').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText('devrivo360@gmail.com');toast.textContent=lang==='en'?'Email copied':'تم نسخ البريد';}
 catch{toast.textContent='devrivo360@gmail.com';}toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2000);
});
document.getElementById('year').textContent=new Date().getFullYear();
})();