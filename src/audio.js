const music=new Audio('./bgm.mp3')
music.preload='auto';music.volume=.7

// Try to play at once. If the browser blocks it, play on the first interaction.
export function autoBgm(){
  const events=['pointerdown','keydown','touchend']
  const off=()=>events.forEach(e=>removeEventListener(e,retry))
  const retry=()=>music.play().then(off).catch(()=>{})
  events.forEach(e=>addEventListener(e,retry))
  retry()
}

export const INTRO="Hello! I'm Mohamed Haarish, a Computer Science and Engineering graduate from Trichy. I build applications with Java, Spring Boot and Python, and I hold SAP and AWS certifications. I'm looking for an entry level SAP or Java developer role. Welcome to my portfolio."
export function speak(end){
  speechSynthesis.cancel()
  const u=new SpeechSynthesisUtterance(INTRO),v=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('en'))
  u.voice=v.find(v=>/ravi|prabhat|david|mark|guy|\bmale/i.test(v.name))||null
  u.pitch=.9;u.rate=.98
  music.volume=.15
  u.onend=u.onerror=()=>{music.volume=.7;end()}
  speechSynthesis.speak(u)
}
