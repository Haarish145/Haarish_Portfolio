import {useEffect,useState} from 'react'
import {createPortal} from 'react-dom'


export default function ProjectVideo({folder,file,title}){
  const [found,setFound]=useState([]),[playing,setPlaying]=useState(null)
  const list=[1,2,3].map(n=>`./${folder}/${file}${n}.mp4`)

  useEffect(()=>{
    if(!playing)return
    const esc=e=>{if(e.key==='Escape'){e.stopPropagation();setPlaying(null)}}
    addEventListener('keydown',esc,true)
    return()=>removeEventListener('keydown',esc,true)
  },[playing])

  return <>
    {list.map(src=><video key={src} src={src} preload="metadata" hidden
      onLoadedMetadata={()=>setFound(f=>f.includes(src)?f:[...f,src])}/>)}
    <div className="plinks">
      {[...found].sort().map((src,n)=>
        <button key={src} className="btn" onClick={()=>setPlaying(src)}>▶ Demo video {n+1}</button>)}
    </div>
    {playing&&createPortal(
      <div className="modal top" onClick={e=>{e.stopPropagation();setPlaying(null)}}>
        <div className="box" onClick={e=>e.stopPropagation()}>
          <div className="mh"><b>{title}</b><button onClick={()=>setPlaying(null)}>Close ✕</button></div>
          <video className="player" src={playing} controls autoPlay playsInline
            controlsList="nodownload" onContextMenu={e=>e.preventDefault()}/>
        </div>
      </div>,document.body)}
  </>
}