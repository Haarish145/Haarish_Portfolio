import {useEffect,useRef,useState} from 'react'
import Earth from './Earth.jsx'
import {openCert} from './CertViewer.jsx'
import {openProject,EXP} from './ProjectViewer.jsx'
const apps=[['🔐','ControlTower AI'],['🛡️','Insurance'],['🎙️','MediVoice']]
const tech=['Java','SAP CAP','Spring Boot','React','Hibernate','MySQL','FastAPI','Docker','Python']
const books=[['B.E. CSE','2026'],['HSC','2021'],['SSLC','2019']]
const badges=['ABAP Cloud','SAP CAP','SAP Gen AI','Joule Studio','AWS Cloud','Data Analysis']
export default function Art({type}){
  const ref=useRef(),[on,set]=useState(false)
  useEffect(()=>{const o=new IntersectionObserver(([e])=>set(e.isIntersecting),{threshold:.4});o.observe(ref.current);return()=>o.disconnect()},[])
  return <div ref={ref} className="art">{on&&<>
    {type==='projects'&&<div className="spin3d">{apps.map(([i,n],k)=><button key={n} className="app" style={{'--k':k}} onClick={()=>openProject(k)}><em>{i}</em>{n}<s/><s/></button>)}</div>}
    {type==='skills'&&<><div className="nucleus">{'</>'}</div><div className="spin3d">{tech.map((t,k)=><span key={t} className="chip" style={{'--k':k}}>{t}</span>)}</div></>}
    {type==='certifications'&&<><div className="trophy">🏆</div><div className="spin3d">{badges.map((b,k)=><button key={b} className="medal" style={{'--k':k}} onClick={()=>openCert(k)}><em>★</em>{b}</button>)}</div></>}
    {type==='interest'&&<div className="radar"><i/>{[['SAP','🧩'],['Java','☕'],['DBMS','🗄️']].map(([n,e],k)=><span key={n} style={{'--k':k}}><em>{e}</em>{n}</span>)}</div>}
    {type==='experience'&&<div className="laptop" role="button" tabIndex={0} aria-label="Open experience details" onClick={()=>openProject(EXP)} onKeyDown={e=>e.key==='Enter'&&openProject(EXP)}><div className="screen">{[1,2,3,4,5].map(k=><p key={k} style={{'--k':k}}>✓ Task {k} completed</p>)}</div><div className="base"/><div className="award">🏅</div></div>}
    {type==='soft'&&<div className="hive">{[['💬','Communication'],['🔄','Adaptability'],['🎯','Focus'],['🤝','Collaboration'],['🧭','Decisions']].map(([e,n],k)=><span key={n} style={{'--k':k}}><em>{e}</em>{n}</span>)}</div>}
    {type==='activities'&&<div className="fan">{[['⚡','Hackathon'],['📊','Power BI + Tableau'],['🤖','Data Visualization and Gen AI Powered Data Analytics']].map(([e,n],k)=><button key={n} style={{'--k':k}} onClick={()=>openProject(EXP+1+k)}><em>{e}</em>{n}</button>)}</div>}
    {type==='languages'&&<Earth/>}
    {type==='journey'&&<div className="school"><div className="cap">🎓</div>{books.map(([n,y],k)=><div key={n} className="book" style={{'--k':k}}><b>{n}</b><span>{y}</span></div>)}</div>}
  </>}</div>
}
