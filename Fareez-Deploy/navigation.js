const entries = [...document.querySelectorAll('.entry')]
function select(entry) {
  if (entry) entries.forEach(el=>el.classList.toggle('active',el===entry))
}
function restore(){
  select(entries.find(el=>el.id===location.hash.slice(1)) || entries.find(el=>el.id===history.state?.project))
}
restore()
addEventListener('pageshow',restore)
addEventListener('hashchange',restore)
for(const entry of entries){
  entry.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')select(entry)})
  entry.addEventListener('focus',()=>select(entry))
  entry.addEventListener('click',()=>{
    select(entry)
    history.replaceState({project:entry.id},'', '#'+entry.id)
  })
}

