import {useEffect,useRef} from 'react'
export default function Stars(){
  const ref=useRef()
  useEffect(()=>{
    const c=ref.current,x=c.getContext('2d');let raf,mx=0,my=0
    const P=Array.from({length:220},()=>[Math.random()*2-1,Math.random()*2-1,Math.random()])
    const size=()=>{c.width=innerWidth;c.height=innerHeight}
    const move=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}
    const draw=()=>{
      x.clearRect(0,0,c.width,c.height)
      for(const p of P){
        p[2]-=.0015;if(p[2]<=.05)p[2]=1
        const X=c.width/2+(p[0]/p[2]-mx*.3)*c.width/3,Y=c.height/2+(p[1]/p[2]-my*.3)*c.height/3
        x.fillStyle=`rgba(90,220,255,${1-p[2]})`;x.fillRect(X,Y,2.5-p[2]*2,2.5-p[2]*2)
      }
      raf=requestAnimationFrame(draw)
    }
    size();draw();addEventListener('resize',size);addEventListener('pointermove',move)
    return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',move)}
  },[])
  return <canvas ref={ref} className="stars"/>
}
