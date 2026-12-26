import {useEffect,useState} from 'react'
const files=['abap','cap','genai','joule','aws','data']
export const openCert=i=>dispatchEvent(new CustomEvent('cert',{detail:i}))
export default function CertViewer({names}){
  const [i,set]=useState(null),[missing,setMissing]=useState(false)
  useEffect(()=>{
    const open=e=>{setMissing(false);set(e.detail)},key=e=>e.key==='Escape'&&set(null)
    addEventListener('cert',open);addEventListener('keydown',key)
    return()=>{removeEventListener('cert',open);removeEventListener('keydown',key)}
  },[])
  if(i===null)return null
  return <div className="modal" onClick={()=>set(null)}>
    <div className="box" role="dialog" aria-modal="true" aria-label={names[i]} onClick={e=>e.stopPropagation()}>
      <header className="mh"><b>{names[i]}</b><button autoFocus onClick={()=>set(null)}>Close ✕</button></header>
      {missing?<p>Certificate image not added yet: public/certs/{files[i]}.jpg</p>
      :<img src={`./certs/${files[i]}.jpg`} alt={names[i]+' certificate'} draggable="false" onContextMenu={e=>e.preventDefault()} onError={()=>setMissing(true)}/>}
    </div>
  </div>
}
