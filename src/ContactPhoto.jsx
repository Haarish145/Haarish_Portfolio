import {useEffect,useRef,useState} from 'react'
export default function ContactPhoto(){
  const ref=useRef(),[on,set]=useState(false),[run,setRun]=useState(0)
  useEffect(()=>{const o=new IntersectionObserver(([e])=>set(e.isIntersecting),{threshold:.4});o.observe(ref.current);return()=>o.disconnect()},[])
  return <div ref={ref} className="cp" role="img" aria-label="Portrait of Mohamed Haarish K. Click to replay the animation" onClick={()=>setRun(run+1)}>
    {on&&<div key={run}>
      <i className="portal"/><i className="portal two"/>
      <div className="frame">{Array.from({length:10},(_,i)=><img key={i} src="./contact.jpg" alt="" style={{'--i':i}}/>)}<i className="flash"/></div>
    </div>}
  </div>
}
