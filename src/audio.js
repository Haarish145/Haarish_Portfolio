const music=new Audio('./bgm.mp3')
music.preload='auto';music.volume=.7

export function autoBgm(){
  const events=['pointerdown','keydown','touchend']
  const off=()=>events.forEach(e=>removeEventListener(e,retry))
  const retry=()=>music.play().then(off).catch(()=>{})
  events.forEach(e=>addEventListener(e,retry))
  retry()
}

const intro=new Audio('./intro.mp3')
export function stop(){
  intro.pause()
  intro.currentTime=0
  music.volume=.7
}
export function speak(end){
  const done=()=>{music.volume=.7;end()}
  intro.onended=done
  music.volume=.15
  intro.play().catch(err=>{console.error('Intro audio:',err);done()})
}