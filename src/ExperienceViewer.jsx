import {useEffect,useState} from 'react'
import {experience} from './data.js'
import {EXP} from './ProjectViewer.jsx'
const FOLDER='Prodigy Infotech'
const lock={draggable:false,onContextMenu:e=>e.preventDefault()}
function Popup({title,back,top,children}){
  return <div className="modal" style={{zIndex:top}} onClick={back}>
    <div className="box pbox" role="dialog" aria-modal="true" aria-label={title} onClick={e=>e.stopPropagation()}>
      <div className="mh"><b>{title}</b><button autoFocus onClick={back}>Close ✕</button></div>
      {children}
    </div>
  </div>
}
export default function ExperienceViewer(){
  const [open,setOpen]=useState(false),[folder,setFolder]=useState(false),[zoom,setZoom]=useState(null),[pics,setPics]=useState([])
  useEffect(()=>{
    const show=e=>{if(e.detail===EXP){setFolder(false);setZoom(null);setOpen(true)}}
    addEventListener('project',show);return()=>removeEventListener('project',show)
  },[])
  useEffect(()=>{
    Promise.all([1,2,3,4,5,6].map(n=>new Promise(done=>{const m=new Image(),src=`./experience/experience${n}.jpg`;m.onload=()=>done(src);m.onerror=()=>done(null);m.src=src})))
      .then(a=>setPics(a.filter(Boolean)))
  },[])
  useEffect(()=>{
    const key=e=>{if(e.key!=='Escape')return;zoom?setZoom(null):folder?setFolder(false):setOpen(false)}
    addEventListener('keydown',key);return()=>removeEventListener('keydown',key)
  },[folder,zoom])
  if(!open)return null
  return <>
    <Popup title="Experience" top={10} back={()=>setOpen(false)}>
      <p>{experience[0]}</p>
      <ul>{experience.slice(1).map(t=><li key={t}>{t}</li>)}</ul>
      <button className="folder" onClick={()=>setFolder(true)}><em>📁</em>{FOLDER}</button>
    </Popup>
    {folder&&<Popup title={FOLDER} top={11} back={()=>setFolder(false)}>
      {pics.length?<div className="thumbs">{pics.map((s,n)=><button key={s} onClick={()=>setZoom(s)}><img src={s} alt={`${FOLDER} image ${n+1}`} {...lock}/></button>)}</div>
      :<p className="note">No images yet: add public/experience/experience1.jpg</p>}
    </Popup>}
    {zoom&&<Popup title={FOLDER} top={12} back={()=>setZoom(null)}>
      <img src={zoom} alt={FOLDER+' certificate'} {...lock}/>
    </Popup>}
  </>
}