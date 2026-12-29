const sample=document.querySelector('[data-example]')
if(sample){
 const get=s=>sample.querySelector(s)
 const display=get('output')
 const show=(title,detail)=>{
   const heading=document.createElement('strong')
   heading.textContent=title
   display.replaceChildren(heading,document.createTextNode(detail))
 }
 if(sample.dataset.example==='scanner'){
   const records=new Map([['IT-104','Laptop · Computer lab'],['IT-208','Projector · Lecture theatre']])
   const lookup=code=>{
     if(records.has(code)) show('Asset '+code,records.get(code))
     else show('No matching record','Try IT-104 or IT-208.')
   }
   get('#scan').onclick=()=>{
     const label=get('.label-demo')
     label.classList.remove('reading')
     void label.offsetWidth
     label.classList.add('reading')
     get('#tag').value='IT-104'
     lookup('IT-104')
   }
   get('#lookup').onsubmit=e=>{
     e.preventDefault()
     lookup(get('#tag').value.trim().toUpperCase())
   }
 }
 if(sample.dataset.example==='venues'){
   const blocked=new Set()
   const room=get('#room'), slots=[...sample.querySelectorAll('.slots button')]
   let time=slots[0].textContent
   const key=()=>room.value+' · Monday, '+time
   function refresh(){
     slots.forEach(btn=>{
       btn.setAttribute('aria-pressed',String(btn.textContent===time))
       btn.classList.toggle('blocked',blocked.has(room.value+' · Monday, '+btn.textContent))
     })
     const busy=blocked.has(key())
     get('#block').textContent=busy?'Unblock this slot':'Block this slot'
     show(key(),busy?'Unavailable · Choose a different slot.':'Available · Email preview — Your appointment is set for Monday at '+time+' in '+room.value+'.')
   }
   room.onchange=refresh
   slots.forEach(btn=>btn.onclick=()=>{time=btn.textContent;refresh()})
   get('#block').onclick=()=>{
     if(blocked.has(key()))blocked.delete(key())
     else blocked.add(key())
     refresh()
   }
   refresh()
 }
 if(sample.dataset.example==='instruments'){
   const stages=[
     ['Available','OT can request the set from inventory.','Request set'],
     ['Requested','CSSS can start sterilisation.','Start sterilisation'],
     ['Sterilising','CSSS is processing the set.','Mark ready'],
     ['Ready for collection','OT receives a collection alert.','Collect set'],
     ['Collected','OT has the set and can return it after use.','Return set'],
     ['Returned','The set is back with CSSS.','Start again']
   ]
   const ownership=get('#setType'), advance=get('#advance')
   let step=0
   function update(){
     ownership.disabled=step!==0
     const [state,info,label]=stages[step]
     show(ownership.value+' · '+state,info)
     advance.textContent=label
     sample.querySelectorAll('li').forEach((li,i)=>li.classList.toggle('reached',step>=[1,2,4,5][i]))
   }
   advance.onclick=()=>{step=(step+1)%stages.length;update()}
   get('#reset').onclick=()=>{step=0;update()}
   ownership.onchange=update
   update()
 }
 sample.hidden=false
 if(location.hash==='#demo')sample.scrollIntoView()
}
