import {useState} from 'react'
import {createRoot} from 'react-dom/client'
import Intro from './Intro.jsx'
import Photo from './Photo.jsx'
import ContactPhoto from './ContactPhoto.jsx'
import Art from './Art.jsx'
import Stars from './Stars.jsx'
import Voice from './Voice.jsx'
import CertViewer,{openCert} from './CertViewer.jsx'
import {skills,projects,certs,education,interests,experience,soft,activities,languages} from './data.js'
import ProjectViewer,{openProject,EXP} from './ProjectViewer.jsx'
import {autoBgm} from './audio.js'
import Nav from './Nav.jsx'
import ExperienceViewer from './ExperienceViewer.jsx'
import './style.css'
const tilt=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg)`}
const reset=e=>e.currentTarget.style.transform=''
const Card=({children})=><article className="card" onPointerMove={tilt} onPointerLeave={reset}>{children}</article>
const List=({items})=><ul>{items.map(i=><li key={i}>{i}</li>)}</ul>
const pages=[
  ['projects','Projects',<div className="grid">{projects.map(([n,d,t],i)=><Card key={n}><h3>{n}</h3><p>{d}</p><small>{t}</small><br/><button className="link" onClick={()=>openProject(i)}>View details</button></Card>)}</div>],
  ['skills','Skills',<div className="grid">{Object.entries(skills).map(([k,v])=><Card key={k}><h3>{k}</h3><p>{v}</p></Card>)}</div>],
  ['interest','Area of interest',<List items={interests}/>],
  ['experience','Experience',<><List items={experience}/><button className="link" onClick={()=>openProject(EXP)}>View details</button></>],
  ['certifications','Certifications',<ul>{certs.map((c,i)=><li key={c}><button className="link" onClick={()=>openCert(i)}>{c}</button></li>)}</ul>],
  ['journey','Education',education.map(([a,b])=><div key={a}><h3>{a}</h3><p>{b}</p></div>)],
  ['soft','Soft skills',<List items={soft}/>],
  ['activities','Activities',<ul>{activities.map((a,i)=><li key={a}><button className="link" onClick={()=>openProject(EXP+1+i)}>{a}</button></li>)}</ul>],
  ['languages','Languages',<List items={languages}/>],
  ['contact','Contact',<><p>Trichy, Tamil Nadu. +91 81484 75976</p><p><a href="mailto:haarishk2646@gmail.com">haarishk2646@gmail.com</a><br/><a href="https://linkedin.com/in/mohamed-haarish-k-4b848125a">LinkedIn</a><br/><a href="https://github.com/Haarish145">GitHub</a></p></>]]
function App(){
  const [ready,set]=useState(false)
  if(!ready)return <Intro done={()=>set(true)}/>
  return <><CertViewer names={certs}/><ProjectViewer/><ExperienceViewer/><Stars/><Voice/><main>
    <Nav links={[['home','Home'],...pages]}/>
    <header id="home"><div><h1>Mohamed Haarish K</h1><p>Computer Science graduate seeking an entry-level SAP or Java developer role. SAP and AWS certified.</p>
      <a className="btn" href="mailto:haarishk2646@gmail.com">Hire me</a></div><div className="hero"><Photo/></div></header>
    {pages.map(([id,title,body],i)=><section key={id} id={id} className={'page'+(i%2?' flip':'')}>{id==='contact'?<ContactPhoto/>:<Art type={id}/>}<div><h2>{title}</h2>{body}</div></section>)}
  </main></>
}
autoBgm()
createRoot(document.getElementById('root')).render(<App/>)
