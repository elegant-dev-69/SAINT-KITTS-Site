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
 btn.onclick=e=>{
   if(innerWidth>1100||e.ctrlKey||e.metaKey||e.shiftKey)return
   e.preventDefault()
   open(btn.getAttribute('aria-expanded')==='true'?null:group)
 }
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
 let paused=motion.matches
 const controls=document.createElement('div')
 controls.className='slide-tools'
 controls.setAttribute('role','group')
 controls.setAttribute('aria-label','Slideshow controls')
 const play=document.createElement('button')
 function setPaused(value){
  paused=value
  play.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
  play.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="'+(paused?'M3 1L15 8 3 15Z':'M3 2H6V14H3ZM10 2H13V14H10Z')+'"/></svg>'
 }
 const dots=frames.map((frame,index)=>{
  const button=document.createElement('button')
  button.setAttribute('aria-label','Show '+frame.querySelector('h1,h2').textContent)
  button.innerHTML='<i></i>'
  button.onclick=()=>{setPaused(true);selectSlide(index)}
  controls.append(button)
  return button
 })
 function selectSlide(index){
  current=index
  frames.forEach((frame,i)=>{
   frame.inert=i!==index
   dots[i].setAttribute('aria-current',String(i===index))
  })
 }
 play.onclick=()=>setPaused(!paused)
 controls.append(play)
 stage.append(controls)
 setPaused(paused)
 selectSlide(0)
 motion.addEventListener('change',()=>setPaused(motion.matches))
 setInterval(()=>{
  if(paused||document.hidden||stage.querySelector('.frame:focus-within'))return
  selectSlide((current+1)%frames.length)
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
 document.querySelectorAll('section[id] .kicker').forEach(label=>icon(label,label.dataset.symbol || label.closest('section').id))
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

function buildContactBar(){
 const bar=document.querySelector('.top')
 if(!bar)return
 const profiles={
  Facebook:'https://www.facebook.com/profile.php?id=61596628113023',
  YouTube:'https://www.youtube.com/@elegantpropertiess',
  LinkedIn:'https://www.linkedin.com/company/144142616',
  Instagram:''
 }
 const marks={
 Facebook:'M14 22V13H17L17.5 9.5H14V7.3Q14 5.5 16 5.5H18V2.3Q16 2 14.5 2Q10 2 10 7V9.5H7V13H10V22Z',
 YouTube:'M12 4C2 4 1 4 1 12S2 20 12 20 23 20 23 12 22 4 12 4ZM10 8.5V15.5L16 12Z',
 LinkedIn:'M2 8H6V22H2ZM6.3 4A2.3 2.3 0 1 1 1.7 4A2.3 2.3 0 1 1 6.3 4M9 8H13V10Q14 7.6 17 7.6Q22 7.6 22 14V22H18V14Q18 11.4 15.7 11.4Q13 11.4 13 15V22H9Z',
 Instagram:'M8 2H16Q22 2 22 8V16Q22 22 16 22H8Q2 22 2 16V8Q2 2 8 2ZM8 4Q4 4 4 8V16Q4 20 8 20H16Q20 20 20 16V8Q20 4 16 4ZM17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12M18.6 6.6A1.2 1.2 0 1 1 16.2 6.6A1.2 1.2 0 1 1 18.6 6.6'
 }
 const place=document.createElement('span')
 place.className='top-place'
 place.textContent=bar.textContent.trim()
 bar.replaceChildren(place)
 const tools=document.createElement('div')
 tools.className='top-tools'
 bar.append(tools)
 function contact(href,text,path){
  const link=document.createElement('a')
  link.href=href
  link.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+path+'"/></svg>'
  link.append(text)
  tools.append(link)
 }
 const email='info@stkittsnevisconsulatebd.com'
 contact('mailto:'+email,email,'M2 5H22V19H2ZM2 5L12 13 22 5')
 contact('tel:+880258814750','+880 2 5881 4750','M4 3H8L10 8 7.5 10.5Q9 14 13.5 16.5L16 14 21 16V20Q21 22 18 21Q5 18 3 6Q2.5 3 4 3Z')
 const social=document.createElement('div')
 social.className='top-social'
 tools.append(social)
 for(const [name,url] of Object.entries(profiles)){
  const item=document.createElement(url?'a':'span')
  if(url){item.href=url;item.rel='noopener';item.target='_blank'}
  else item.setAttribute('role','img')
  item.setAttribute('aria-label',url ? name+' (opens in a new tab)' : name)
  item.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"><path d="'+marks[name]+'"/></svg>'
  social.append(item)
 }
}
buildContactBar()

const siteHeader = document.querySelector('.site-header')
function measureSiteHeader() {
  const height = siteHeader.getBoundingClientRect().height
  document.documentElement.style.setProperty('--site-header-height', height + 'px')
}
measureSiteHeader()
if ('ResizeObserver' in window) new ResizeObserver(measureSiteHeader).observe(siteHeader)

const galleryPreview = document.querySelector('.gallery-preview-carousel')
if (galleryPreview && 'IntersectionObserver' in window) {
  const previewWindow = galleryPreview.querySelector('.gallery-preview-window')
  const track = galleryPreview.querySelector('.gallery-preview-track')
  const slides = [...track.querySelectorAll('.gallery-preview-slide')]
  const video = track.querySelector('video')
  const controls = galleryPreview.querySelector('.gallery-preview-controls')
  const [previous, next] = controls.querySelectorAll('button')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let active = 0
  let inView = false
  let visitorPausedVideo = false
  let automaticVideoPause = false
  let advanceTimer
  let slideAnimations = []

  function syncPreview() {
    clearTimeout(advanceTimer)
    const visible = inView && !document.hidden
    const interacting = previewWindow.matches(':focus-within') || controls.querySelector(':focus-visible')
    if (visible && !motion.matches && !interacting) {
      advanceTimer = setTimeout(() => movePreview(1), 5000)
    }

    if (!visible || active !== 1) {
      if (!video.paused) {
        automaticVideoPause = true
        video.pause()
      }
    } else if (!motion.matches && !visitorPausedVideo && video.paused) {
      video.play().catch(() => {})
    }
  }

  function movePreview(direction) {
    const outgoing = slides[active]
    active = (active + direction + slides.length) % slides.length
    const incoming = slides[active]
    slideAnimations.forEach(animation => animation.cancel())
    slideAnimations = []
    outgoing.inert = true
    outgoing.setAttribute('aria-hidden', 'true')
    incoming.inert = false
    incoming.setAttribute('aria-hidden', 'false')

    if (!motion.matches && incoming.animate) {
      const distance = direction * 100
      const timing = { duration: 450, easing: 'ease-in-out' }
      slideAnimations = [
        outgoing.animate([
          { transform: 'translateX(0)', visibility: 'visible' },
          { transform: 'translateX(' + distance + '%)', visibility: 'visible' }
        ], timing),
        incoming.animate([
          { transform: 'translateX(' + -distance + '%)' },
          { transform: 'translateX(0)' }
        ], timing)
      ]
    }
    syncPreview()
  }

  previous.onclick = () => movePreview(-1)
  next.onclick = () => movePreview(1)
  galleryPreview.addEventListener('focusin', syncPreview)
  galleryPreview.addEventListener('focusout', () => requestAnimationFrame(syncPreview))
  video.addEventListener('play', () => { visitorPausedVideo = false })
  video.addEventListener('pause', () => {
    if (!automaticVideoPause) visitorPausedVideo = true
    automaticVideoPause = false
  })
  document.addEventListener('visibilitychange', syncPreview)
  motion.addEventListener('change', syncPreview)
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.5
    syncPreview()
  }, { threshold: 0.5 }).observe(previewWindow)

  controls.hidden = false
}
