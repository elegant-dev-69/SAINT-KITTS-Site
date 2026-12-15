const toggle=document.querySelector('#toggle')
const groups=[...document.querySelectorAll('.group')]
const show=(el,on)=>el.setAttribute('aria-expanded',String(on))
const open=g=>groups.forEach(item=>show(item.querySelector('.landing'),item===g))
const close=()=>{open(null);show(toggle,false)}
toggle.onclick=()=>{open(null);show(toggle,toggle.getAttribute('aria-expanded')!=='true')}
groups.forEach(group=>{
 const btn=group.querySelector('.landing')
 group.onpointerenter=e=>{if(e.pointerType==='mouse' && innerWidth>1100)open(group)}
 group.onpointerleave=()=>{if(innerWidth>1100&&!group.querySelector('.drop').contains(document.activeElement))show(btn,false)}
 btn.onkeydown=e=>{
   if(e.key==='ArrowDown'||e.key===' '){
     e.preventDefault()
     open(group)
     group.querySelector('.drop a').focus()
   }
 }
 group.onfocusout=e=>{if(!group.contains(e.relatedTarget))show(btn,false)}
})
document.addEventListener('click',e=>{if(!e.target.closest('.nav'))close()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 const btn=document.querySelector('.group .landing[aria-expanded=true]')
 if(btn){open(null);btn.focus()}else if(toggle.getAttribute('aria-expanded')==='true'){close();toggle.focus()}
 }
})
function revealDestination(){
 const destination=groups.find(g=>g.querySelector('.landing').hash===location.hash)
 if(!destination)return
 if(innerWidth<=1100)show(toggle,true)
 open(destination)
 destination.querySelector('.landing').focus({preventScroll:true})
 history.replaceState(null,'',location.pathname+location.search)
 window.scrollTo(0,0)
}
revealDestination()
window.addEventListener('hashchange',revealDestination)
document.addEventListener('focusin',e=>{if(!e.target.closest('.nav'))close()})
const frames=[...document.querySelectorAll('.frame')]
if(frames.length>1){
 const stage=document.querySelector('.stage')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let current=0
 setInterval(()=>{
   if(document.hidden || motion.matches || stage.contains(document.activeElement))return
   current=(current+1)%frames.length
   frames.forEach((frame,index)=>frame.inert=index!==current)
 },7000)
}
const form=document.querySelector('#contactForm')
if(form)form.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(form)
 location.href='mailto:marketingrealestate@elegant-fashion.org?subject='+encodeURIComponent(data.get('subject'))+'&body='+encodeURIComponent(data.get('message')+'\n\n'+data.get('name')+'\n'+data.get('email'))
}

function illustratePages(){
 const symbols={
  visas:'M21 3Q19 1 16 5L13 8 4 6 2 8 10 12 6 17 3 16 2 17 7 22 8 21 7 18 12 14 16 22 18 20 16 11 20 8Q23 5 21 3Z',
  passports:'M5 2H18Q20 2 20 4V20Q20 22 18 22H5ZM5 5H3V19H5M16 10A4 4 0 1 1 8 10A4 4 0 1 1 16 10M8 10H16M12 6Q9 10 12 14Q15 10 12 6M9 18H15',
  citizenship:'M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 11L11 14 16 9',
  notarial:'M11 4H4V21H20V13M8 16L9 12 19 2 22 5 12 15ZM16 5L19 8',
  investment:'M3 21H21M5 17V13M11 17V10M17 17V7M3 9L9 4 13 6 20 2M16 2H20V6',
  trade:'M4 16L2 10 12 7 22 10 20 16M6 8V4H18V8M12 4V2M12 7V16M2 19Q5 22 8 19Q12 22 16 19Q19 22 22 19',
  consulate:'M2 8L12 2 22 8ZM5 11V18M10 11V18M14 11V18M19 11V18M2 21H22',
  consul:'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7M4 21Q4 14 12 14Q20 14 20 21ZM10 15L12 18 14 15',
  country:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M2 12H22M12 2Q3 12 12 22Q21 12 12 2',
  highlights:'M2 20L10 4 15 13 18 9 23 20ZM7 10L10 12 13 10',
  gallery:'M3 4H21V20H3ZM3 17L9 11 14 16 17 13 21 17M17 9A1.5 1.5 0 1 1 14 9A1.5 1.5 0 1 1 17 9',
  contact:'M2 5H22V19H2ZM2 5L12 13 22 5',
  services:'M3 7H21V21H3ZM8 7V3H16V7M3 12H21M10 12V15H14V12',
  map:'M12 22Q4 14 4 9A8 8 0 1 1 20 9Q20 14 12 22ZM15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9'
 }
 function icon(target,key,position='afterbegin'){
  if(!target||!symbols[key])return
  target.insertAdjacentHTML(position,'<svg class="site-symbol" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="'+symbols[key]+'"/></svg>')
 }
 const keyOf=a=>a.pathname.split('/').pop().split('.')[0]
 document.querySelectorAll('.drop a').forEach(a=>icon(a,keyOf(a)))
 document.querySelectorAll('.service-grid article').forEach(card=>icon(card,keyOf(card.querySelector('a'))))
 document.querySelectorAll('.service-card').forEach(card=>icon(card.querySelector('img'),keyOf(card),'afterend'))
 document.querySelectorAll('section[id] .kicker').forEach(label=>icon(label,label.closest('section').id))
 const contacts={Office:'consulate',Email:'contact',Website:'country',Map:'map'}
 document.querySelectorAll('.contact-info strong').forEach(label=>icon(label,contacts[label.textContent.trim()]))
 function photo(target,source,alt,backup){
  if(!target)return
  const image=new Image()
  image.className='page-photo'
  image.alt=alt
  image.onerror=()=>{
   image.onerror=()=>image.remove()
   if(backup)image.src=backup
   else image.remove()
  }
  image.src=source
  target.prepend(image)
 }
 const page=keyOf(location)
 const guide=document.querySelector('.guide')
 if(guide){
  icon(guide.querySelector('.kicker'),page)
  icon(guide.querySelector('aside h3'),'contact')
  // The same Unsplash photographs credited in services.html.
  const photos={
   visas:'1773850498183-b9b44b2d9c6f',passports:'1655722723663-75b47de17a31',
   citizenship:'1773761575493-c4af226bc476',notarial:'1761671614144-e8c003fff544',
   investment:'1778923756305-678eee5b2148',trade:'1753856763860-4bf4cf43a10a'
  }
  if(photos[page])photo(guide.querySelector('aside'),'https://images.unsplash.com/photo-'+photos[page]+'?auto=format&fit=max&w=850&q=82','','assets/timothy-hill-small.jpg')
 }
 photo(document.querySelector('.contact-info'),'office-reception.jpg','Reception at the Dhaka consulate')
 function landscape(anchor,file,alt){
  if(!anchor)return
  const holder=document.createElement('div')
  anchor.before(holder)
  photo(holder,'assets/'+file+'.jpg',alt)
 }
 landscape(document.querySelector('#country .facts'),'timothy-hill','View over the peninsula from Timothy Hill')
 const places=document.querySelectorAll('#highlights h3')
 landscape(places[0],'brimstone-hill','Brimstone Hill Fortress')
 landscape(places[1],'nevis-peak','Nevis Peak')
}
illustratePages()
