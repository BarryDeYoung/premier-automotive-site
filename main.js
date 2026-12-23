import '@fontsource/barlow-condensed/latin-700.css'
import '@fontsource/barlow-condensed/latin-800-italic.css'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import {createIcons,MapPin,ChevronDown,Phone,ArrowDown,ArrowDownRight,Search,ArrowUpRight} from 'lucide'
import wheel from './wheel'
import services from './services.json'
const $=selector=>document.querySelector(selector)
const groups=[
 ['Tires & Custom Wheels','Explore off-road and street wheels, tire services, alignment and tire pressure monitoring.','Wheel & tire',[15,16,19]],
 ['Brakes & Suspension','If you feel vibration when braking or notice a change in handling, ask about brake, steering and suspension repair.','Brake rotor',[2,14]],
 ['Diesel & Diagnostics','Start with engine diagnostics for a warning light or a change in performance. Explore diesel, electrical and cooling system repair.','Diagnostics',[3,4,5,7,8,9,13]],
 ['4WD & Preventive Maintenance','Plan an oil change or vehicle inspection, or find service for your four-wheel drive system and drivetrain.','4WD & maintenance',[0,1,6,10,11,12,17,18]]
]
$('.assembly').innerHTML=wheel
const input=$('input')
function filter(){
 const query=input.value.toLowerCase().trim()
 const matches=services.filter(s=>s.toLowerCase().includes(query))
 $('#results').replaceChildren(...matches.map(s=>Object.assign(document.createElement('div'),{textContent:s})))
 $('[role=status]').textContent=matches.length?'':'No matching services. Try a different term or clear the search.'
}
input.oninput=filter
filter()
groups.forEach(([name,copy,,ids])=>{
 const article=document.createElement('article')
 article.innerHTML=`<h3>${name}</h3><p>${copy}</p><details><summary>Included services</summary><ul>${ids.map(i=>'<li>'+services[i]+'</li>').join('')}</ul></details>`
 $('#groups').append(article)
})
for(const [city,address,phone,email] of [
 ['Greenville','8798 Peck Rd, Greenville, MI 48838','(616) 225-9506','premierautonorth@gmail.com'],
 ['Belding','9510 Belding Rd, Belding, MI 48809','(616) 794-5480','premier3505@yahoo.com']
]){
 $('#shops').insertAdjacentHTML('beforeend',`<section tabindex="-1" id="${city.toLowerCase()}"><h3>${city}</h3>Premier Automotive${city==='Greenville'?' North':''}
 <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}">${address}<i data-lucide="arrow-up-right"></i></a>
 <a href="mailto:${email}">${email}</a><p>[Hours — confirm before launch]</p>
 <a class="cta" href="tel:+1${phone.replace(/\D/g,'')}"><i data-lucide="phone"></i>${phone}</a></section>`)
}
createIcons({icons:{MapPin,ChevronDown,Phone,ArrowDown,ArrowDownRight,Search,ArrowUpRight}})
const button=$('button'),menu=$('#choices')
function openMenu(open){
 menu.hidden=!open
 button.setAttribute('aria-expanded',String(open))
}
document.addEventListener('click',e=>openMenu(button.contains(e.target)&&menu.hidden))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!menu.hidden){openMenu(false);button.focus()}
})
document.addEventListener('focusin',e=>{if(!$('.selector').contains(e.target))openMenu(false)})
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
for(const a of document.querySelectorAll('.cta')){
 a.onpointermove=e=>{
  if(!motion.matches||e.pointerType!=='mouse')return
  const box=a.getBoundingClientRect()
  a.style.transform=`translate(${(e.clientX-box.left-box.width/2)*.055}px,${(e.clientY-box.top-box.height/2)*.12}px)`
 }
 a.onpointerleave=()=>a.style.transform=''
}
const cards=[...document.querySelectorAll('article')]
function scrub(){
 $('#progress').style.transform='scaleX('+scrollY/(document.documentElement.scrollHeight-innerHeight)+')'
 const y=innerHeight/2-$('.show').getBoundingClientRect().top
 let index=0
 cards.forEach((card,i)=>{if(card.getBoundingClientRect().top<innerHeight*.52)index=i})
 cards.forEach((card,i)=>card.classList.toggle('current',i===index))
 const angle=motion.matches?y*.22:0
 $('.assembly').style.transform='translateY('+Math.sin(angle/45)*9+'px)'
 for(const id of ['#rim','#rotor'])$(id).style.transform='rotate('+angle+'deg)'
 $('.bay').dataset.stage=index
 $('#component').textContent=groups[index][2]
}
for(const event of ['scroll','resize','load'])addEventListener(event,scrub)
motion.onchange=scrub
new ResizeObserver(scrub).observe($('#groups'))
scrub()
