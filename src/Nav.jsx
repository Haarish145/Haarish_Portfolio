import {useEffect,useRef,useState} from 'react'
export default function Nav({links}){
  const [show,set]=useState(false),timer=useRef(),busy=useRef(false)
  const hideLater=()=>{clearTimeout(timer.current);timer.current=setTimeout(()=>!busy.current&&set(false),2000)}
  useEffect(()=>{
    const scroll=()=>{
      if(scrollY<innerHeight*.5){set(false);return}
      set(true);hideLater()
    }
    addEventListener('scroll',scroll,{passive:true})
    return()=>{removeEventListener('scroll',scroll);clearTimeout(timer.current)}
  },[])
  const hold=()=>{busy.current=true},release=()=>{busy.current=false;hideLater()}
  const items=links.map(([id,title])=><a key={id} href={'#'+id} onClick={e=>{e.currentTarget.blur();release()}}>{title}</a>)
  return <>
    <nav>{items}</nav>
    <nav className={'float'+(show?' show':'')} onPointerEnter={hold} onPointerLeave={release} onFocus={hold} onBlur={release}>{items}</nav>
  </>
}
