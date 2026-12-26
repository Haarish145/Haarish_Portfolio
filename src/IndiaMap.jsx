import {useEffect,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {INDIA,TN,TRICHY} from './mapData.js'
import {TOWN} from './town.js'

// Fit the town ring into a 400x400 box, keeping its true proportions
const K=Math.cos(10.38*Math.PI/180)
const xs=TOWN.map(p=>p[0]*K),ys=TOWN.map(p=>p[1])
const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys)
const S=370/Math.max(x1-x0,y1-y0)
const SHAPE='M'+TOWN.map((p,i)=>`${(200+(xs[i]-(x0+x1)/2)*S).toFixed(1)},${(200-(ys[i]-(y0+y1)/2)*S).toFixed(1)}`).join('L')+'Z'

export default function IndiaMap({onClose}){
  const [step,set]=useState(0),btn=useRef()
  useEffect(()=>{
    btn.current.focus({preventScroll:true})
    const old=document.body.style.overflow;document.body.style.overflow='hidden'
    const t=setTimeout(()=>set(1),1400)
    return()=>{clearTimeout(t);document.body.style.overflow=old}
  },[])
  useEffect(()=>{if(step===2)btn.current.focus({preventScroll:true})},[step])
  return createPortal(<div className={'imap s'+step} role="dialog" aria-modal="true" aria-label="Map to Thuvarankurichi" onKeyDown={e=>e.key==='Escape'&&onClose()}>
    <svg className="country" viewBox="0 0 547 624">
      <g>
        <path className="in" d={INDIA}/>
        <path className="tn" d={TN}/>
        <path className="halo wide" d={TRICHY}/>
        <path className="halo" d={TRICHY}/>
        <path className="tri" d={TRICHY}/>
        {step===1&&<g className="spot" role="button" tabIndex="0" aria-label="Show Thuvarankurichi" onClick={()=>set(2)} onKeyDown={e=>(e.key==='Enter'||e.key===' ')&&(e.preventDefault(),set(2))}>
          <circle className="hit" cx="192.6" cy="542.5" r="2.6"/>
          <circle className="ring" cx="192.6" cy="542.5" r="1.3"/>
          <circle className="dot" cx="192.6" cy="542.5" r=".6"/>
          <text x="194.4" y="542.9">Thuvarankurichi</text>
        </g>}
      </g>
    </svg>
    {step===2&&<svg className="town" viewBox="0 0 400 400" role="img" aria-label="Glowing outline of Thuvarankurichi">
      <path className="area" d={SHAPE}/>
      <path className="edge" d={SHAPE} pathLength="1"/>
    </svg>}
    <p>{['India','Trichy district, Tamil Nadu','Thuvarankurichi'][step]}</p>
    <button ref={btn} onClick={onClose}>Back to Earth</button>
  </div>,document.body)
}
