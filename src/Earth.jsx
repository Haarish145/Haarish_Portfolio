import {useEffect,useRef,useState} from 'react'
import IndiaMap from './IndiaMap.jsx'
const LAT=10.8*Math.PI/180,LON=78.7*Math.PI/180,TILT=.3
const vs='attribute vec2 a;varying vec2 q;void main(){q=a;gl_Position=vec4(a,0.,1.);}'
const fs=`precision highp float;varying vec2 q;uniform sampler2D day,night,cloud;uniform float lon,time;
const float PI=3.14159265,R=.85,T=${TILT};
void main(){
  vec2 s=q/R;float d=length(s);
  if(d>1.){float a=pow(max(0.,1.-(d-1.)/.17),3.);gl_FragColor=vec4(vec3(.3,.7,1.)*a,a);return;}
  vec3 n=vec3(s,sqrt(1.-d*d));
  float y=n.y*cos(T)+n.z*sin(T),z=-n.y*sin(T)+n.z*cos(T);
  vec2 uv=vec2((atan(n.x,z)+lon)/(2.*PI)+.5,.5-asin(clamp(y,-1.,1.))/PI);
  float light=dot(n,normalize(vec3(-.5,.35,.75))),l=smoothstep(-.15,.5,light);
  float c=texture2D(cloud,uv+vec2(time*.004,0.)).r;
  vec3 col=mix(texture2D(night,uv).rgb*1.6,texture2D(day,uv).rgb*(.35+max(light,0.)),l);
  col=mix(col,vec3(.15+.9*l),c*.7);
  col+=vec3(.25,.55,1.)*pow(1.-n.z,2.5);
  gl_FragColor=vec4(col,1.);
}`
export default function Earth(){
  const ref=useRef(),pin=useRef(),[map,setMap]=useState(false)
  useEffect(()=>{
    const c=ref.current,gl=c.getContext('webgl')
    if(!gl){c.style.background='url(./earth-day.jpg) center/cover';c.style.borderRadius='50%';pin.current.style.cssText='left:66%;top:52%';return}
    const pr=gl.createProgram()
    for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(pr,s)}
    gl.linkProgram(pr);gl.useProgram(pr)
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
    const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
    let alive=true,raf,loaded=0,lon=LON-1.6,speed=.03,drag=null,last
    ;['day','night','cloud'].forEach((name,i)=>{
      const img=new Image()
      img.onload=()=>{
        if(!alive)return
        gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img)
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT)
        gl.uniform1i(gl.getUniformLocation(pr,name),i);loaded++
      }
      img.src=`./earth-${name==='cloud'?'clouds':name}.jpg`
    })
    const uLon=gl.getUniformLocation(pr,'lon'),uTime=gl.getUniformLocation(pr,'time')
    const draw=t=>{
      const dt=Math.min(.05,(t-(last??t))/1000);last=t
      if(loaded===3){
        if(drag===null){speed+=(.12-speed)*.02;lon+=speed*dt}
        gl.uniform1f(uLon,lon);gl.uniform1f(uTime,t/1000);gl.drawArrays(gl.TRIANGLES,0,3)
        const d=LON-lon,x=Math.cos(LAT)*Math.sin(d),y=Math.sin(LAT),z=Math.cos(LAT)*Math.cos(d)
        const py=y*Math.cos(TILT)-z*Math.sin(TILT),pz=y*Math.sin(TILT)+z*Math.cos(TILT)
        Object.assign(pin.current.style,{left:50+x*42.5+'%',top:50-py*42.5+'%',opacity:pz>.15?1:0,visibility:pz>.15?'visible':'hidden'})
      }
      raf=requestAnimationFrame(draw)
    }
    raf=requestAnimationFrame(draw)
    const down=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)}
    const move=e=>{if(drag!==null){lon-=(e.clientX-drag)*.008;drag=e.clientX}}
    const up=()=>{drag=null}
    c.addEventListener('pointerdown',down);c.addEventListener('pointermove',move);c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)
    return()=>{alive=false;cancelAnimationFrame(raf);c.removeEventListener('pointerdown',down);c.removeEventListener('pointermove',move);c.removeEventListener('pointerup',up);c.removeEventListener('pointercancel',up)}
  },[])
  return <div className="earth">
    <canvas ref={ref} width="700" height="700" role="img" aria-label="Rotating Earth with a marker on Trichy. Drag to spin."/>
    <button ref={pin} type="button" className="pin" aria-label="Open the map of Trichy" onClick={()=>setMap(true)}>Trichy</button>
    <span>வணக்கம்</span><span>Hello</span>
    {map&&<IndiaMap onClose={()=>{setMap(false);requestAnimationFrame(()=>pin.current.focus({preventScroll:true}))}}/>}
  </div>
}
