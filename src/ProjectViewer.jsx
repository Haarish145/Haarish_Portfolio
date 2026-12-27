import {useEffect,useState} from 'react'
import ProjectVideo from './ProjectVideo.jsx'
import {projects,links,experience,activityDetails} from './data.js'
export const EXP=projects.length
const items=[...projects,['Experience',experience[0],'HTML, CSS, JavaScript front-end tasks'],...activityDetails.map(a=>[a.title,a.text,''])]
const info=[...links,{key:'experience',folder:'experience'},...activityDetails.map(a=>({key:a.key,folder:'activities'}))]
export const openProject=i=>dispatchEvent(new CustomEvent('project',{detail:i}))
const lock={draggable:false,onContextMenu:e=>e.preventDefault()}
export default function ProjectViewer(){
  const [i,set]=useState(null),[pics,setPics]=useState([]),[zoom,setZoom]=useState(null)
  useEffect(()=>{const open=e=>{setZoom(null);set(e.detail)};addEventListener('project',open);return()=>removeEventListener('project',open)},[])
  useEffect(()=>{
    setPics([]);if(i===null)return
    let live=true
    Promise.all([1,2,3,4,5,6].map(n=>new Promise(done=>{const m=new Image(),src=`./${info[i].folder||'projects'}/${info[i].key}${n}.jpg`;m.onload=()=>done(src);m.onerror=()=>done(null);m.src=src})))
      .then(a=>live&&setPics(a.filter(Boolean)))
    return()=>{live=false}
  },[i])
  useEffect(()=>{const k=e=>{if(e.key==='Escape')zoom?setZoom(null):set(null)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[zoom])
  if(i===null||i===EXP)return null
  const [name,desc,stack]=items[i],{github,live,key,folder='projects'}=info[i]
  return <>
    <div className="modal" onClick={()=>set(null)}>
      <div className="box pbox" role="dialog" aria-modal="true" aria-label={name} onClick={e=>e.stopPropagation()}>
        <div className="mh"><b>{name}</b><button onClick={()=>set(null)}>Close ✕</button></div>
        <p>{desc}</p>{i===EXP?<ul>{experience.slice(1).map(t=><li key={t}>{t}</li>)}</ul>:stack&&<small>{stack}</small>}
        {i<EXP&&<div className="plinks">
          {github?<a className="btn" href={github} target="_blank" rel="noreferrer">GitHub</a>:<span>GitHub link not added yet</span>}
          {live?<a className="btn" href={live} target="_blank" rel="noreferrer">Live demo</a>:<span>Hosting link not added yet</span>}
        </div>}
        <ProjectVideo key={folder+key} folder={folder} file={key} title={name}/>
        {pics.length?<div className="thumbs">{pics.map((s,n)=><button key={s} onClick={()=>setZoom(s)}><img src={s} alt={`${name} screenshot ${n+1}`} {...lock}/></button>)}</div>
        :<p className="note">No screenshots yet: add public/{folder}/{key}1.jpg</p>}
      </div>
    </div>
    {zoom&&<div className="modal top" onClick={()=>setZoom(null)}>
      <div className="box" onClick={e=>e.stopPropagation()}>
        <div className="mh"><b>{name}</b><button autoFocus onClick={()=>setZoom(null)}>Close ✕</button></div>
        <img src={zoom} alt={name+' screenshot'} {...lock}/>
      </div>
    </div>}
  </>
}
