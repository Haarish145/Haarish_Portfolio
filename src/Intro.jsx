import {useState,useEffect} from 'react'
const T=[1600,2200]
export default function Intro({done}){
  const [s,set]=useState(0)
  useEffect(()=>{const t=setTimeout(()=>s<1?set(s+1):done(),T[s]);return()=>clearTimeout(t)},[s])
  return <div className={'intro s'+(s===1?3:s)}>
    {s===0&&<div className="stage"><div className="beams">{Array.from({length:30},(_,i)=><b key={i} style={{'--i':i}}/>)}</div><h1 className="mono">H</h1></div>}
    {s===1&&<div className="stage"><div className="arc"/><h1 className="shine">Mohamed Haarish K</h1><p>Portfolio</p></div>}
  </div>
}
