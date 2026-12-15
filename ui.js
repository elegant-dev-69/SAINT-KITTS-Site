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
