import {useState,useEffect} from 'react'
import {speak,stop} from './audio.js'
export default function Voice(){
  const [on,set]=useState(false)
  const play=()=>{set(true);speak(()=>set(false))}
  useEffect(()=>{if(navigator.userActivation?.hasBeenActive)play();return()=>stop()},[])
  return <button className="voice" onClick={()=>on?(stop(),set(false)):play()}>{on?'Stop voice':'Hear my intro'}</button>
}