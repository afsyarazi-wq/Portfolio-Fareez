const demo = document.querySelector('.demo:not(.sample)')
if (demo) {
  demo.hidden = false
  const lights = [...demo.querySelectorAll('.bulbs button')]
  const delay = demo.querySelector('#delay')
  const status = demo.querySelector('[role=status]')
  const bar = demo.querySelector('progress')
  const isOn = btn => btn.getAttribute('aria-pressed') === 'true'
  let deadline = 0, interval
  function update(){
    const action = isOn(lights[0]) ? 'off' : 'on'
    delay.textContent = deadline ? 'Cancel timer' : 'Turn '+action+' light 1 in 10s'
    status.textContent = deadline ? 'Light 1 '+action+' in '+Math.ceil(Math.max(0,deadline-Date.now())/1000)+'s' : lights.filter(isOn).length+' of 4 on'
  }
  function cancel(){
    clearInterval(interval)
    deadline = 0
    bar.value = 0
    update()
  }
  function toggle(btn){
    if(btn === lights[0]) cancel()
    btn.setAttribute('aria-pressed',String(!isOn(btn)))
    btn.querySelector('b').textContent = isOn(btn) ? 'On' : 'Off'
    update()
  }
  lights.forEach(btn => btn.addEventListener('click',()=>toggle(btn)))
  delay.addEventListener('click',()=>{
    if(deadline) return cancel()
    deadline = Date.now()+10000
    update()
    interval=setInterval(()=>{
      const left = deadline-Date.now()
      if(left<=0) return toggle(lights[0])
      bar.value=10-left/1000
      if(!status.textContent.endsWith(' '+Math.ceil(left/1000)+'s')) update()
    },100)
  })
  if(location.hash==='#demo') demo.scrollIntoView()
}
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
if(motion.matches && 'IntersectionObserver' in window){
  const reveal = new IntersectionObserver(items=>{
    for (const item of items) if(item.isIntersecting){
      reveal.unobserve(item.target)
      if(motion.matches) item.target.classList.add('enter')
    }
  },{threshold:0.06})
  document.querySelectorAll('.skills>div, .split>div, .story section, footer h2, #projects h2, .demo').forEach(el=>reveal.observe(el))
}
