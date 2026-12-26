import {useEffect,useRef} from 'react'
export default function Photo(){
  const ref=useRef(),replay=useRef()
  useEffect(()=>{
    const c=ref.current,x=c.getContext('2d'),img=new Image()
    let raf,start,sparks=[]
    img.onload=()=>{
      const W=c.width=img.width,H=c.height=img.height
      const draw=t=>{
        start??=t
        const p=Math.min(1,(t-start)/2800),y=(H+200)*p
        x.clearRect(0,0,W,H)
        x.strokeStyle='#5adcff33';x.lineWidth=1;x.beginPath()
        for(let g=0;g<W;g+=40){x.moveTo(g,y);x.lineTo(g,H)}
        for(let g=Math.ceil(y/40)*40;g<H;g+=40){x.moveTo(0,g);x.lineTo(W,g)}
        x.stroke()
        for(let r=0;r<Math.min(y,H);r+=6){
          const near=Math.max(0,1-(y-r)/180),dx=near*near*(Math.random()-.5)*90,h=Math.min(7,H-r)
          x.drawImage(img,0,r,W,h,dx,r,W,h)
          if(near){x.fillStyle=`rgba(90,220,255,${near*.45})`;x.fillRect(dx,r,W,3)}
        }
        if(y<H){
          x.shadowColor='#5adcff';x.shadowBlur=30;x.fillStyle='#e8fbff';x.fillRect(0,y-3,W,6);x.shadowBlur=0
          for(let i=0;i<8;i++)sparks.push({x:Math.random()*W,y,vx:(Math.random()-.5)*6,vy:Math.random()*7-2,l:1})
        }
        sparks=sparks.filter(s=>(s.l-=.025)>0)
        for(const s of sparks){s.x+=s.vx;s.y+=s.vy;x.fillStyle=`rgba(150,235,255,${s.l})`;x.fillRect(s.x,s.y,4,4)}
        if(p<1||sparks.length)raf=requestAnimationFrame(draw)
        else x.drawImage(img,0,0)
      }
      replay.current=()=>{cancelAnimationFrame(raf);start=undefined;sparks=[];raf=requestAnimationFrame(draw)}
      replay.current()
    }
    img.src='./me.jpg'
    return()=>{img.onload=null;cancelAnimationFrame(raf)}
  },[])
  return <canvas ref={ref} className="photo" role="img" aria-label="Portrait of Mohamed Haarish K. Click to replay the animation" onClick={()=>replay.current?.()}/>
}
