// Parametric illustration, independent of the scientific simulation data.
const vertex = `#version 300 es
 precision highp float;
 uniform vec2 size;
 uniform vec2 rot;
 uniform float clock;
 uniform float field;
 uniform bool paper;
 uniform int mode;

 out vec3 light;
 out float softness;
 float hash(float x){
  vec3 v=fract(vec3(x)*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
 }
 mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 vec3 spectrum(vec3 a,vec3 b,vec3 c,vec3 d,float u){
   return mix(mix(a,b,smoothstep(.08,.45,u)),mix(c,d,smoothstep(.7,.96,u)),smoothstep(.44,.75,u));
 }
 void main(){
  int id=gl_VertexID;
  float i=float(id);
  float j=float(id/672);
  float r=hash(i+3.);
  float r2=hash(i+386790.);
  float r3=hash(i+18531.);
  float strand=hash(j+509.);
  float s=(mode==0||mode==4) ? 2.*(j+.35)/248.-1. : 2.*r2-1.;
  float tx=clock*.17;
  float u=mode==0 ? (float(id%672)+r*.45)/672.+strand : r;
  if(mode==4){s=-1.+2.*i/(512.*152.); u=i/512.;}
  float a=(u+tx*.104*(1.+.38*s))*6.2831853;
  float k=field-1.;
  float wob=sin(tx+.3*k);
  float b=2.82*s+2.*a-.85+.91*k+.42*wob;
  float swirl=sin(3.*a+1.94*k+.77*s-.27*wob);
  float rad=.942+.124*sin(3.*a-.83+k+.4*wob)+.073*cos(2.*a-.88-tx*.38)+.17*cos(b)+.055*sin(4.*a+s*3.8+k+.53*wob);
  float dep=sin(b)*.23+.18*cos(2.*a+1.2*s+k+.39*wob)+.064*sin(3.*a-1.42*s);
  vec3 p=vec3(cos(a)*rad+.043*sin(4.*a+s),sin(a)*rad*.803+dep*.85+swirl*.045,dep*.91+.29*sin(a+2.*s+k)+.12*cos(3.*a+.3*tx));
  // The three families share coordinates, so the surface can change continuously.
  vec3 lissa=vec3(1.07*cos(a)+.204*cos(a)*cos(2.68*s+2.*a+tx),.64*sin(2.*a)+.22*sin(2.68*s+2.*a+tx),.42*sin(a)+.20*cos(2.68*s+2.*a+tx));
  vec3 fan=vec3(cos(a),sin(a),0.)*(.915+.18*cos(5.*a+.7*s+tx)+.135*cos(2.9*s+2.*a)) + vec3(.05*sin(2.*a),.14*sin(3.*a+2.7*s),.3*cos(5.*a+1.7*s-tx));
  p=mix(p,lissa*.976,smoothstep(0.,1.,k));
  p=mix(p,fan,.85*smoothstep(0.,1.,-k));
  p.xz=turn(rot.x+.21*sin(tx*.62)+.04*k)*p.xz;
  p.yz=turn(rot.y+.18*sin(tx*.72))*p.yz;
  p.xy=turn(-.48+.45*k-.38*k*k+.135*sin(tx*.59))*p.xy;
  p.xy+=vec2(-.112*(1.-abs(k)),-.043*(1.-abs(k)));
  float zscale=1./(1.-.105*p.z);
  vec2 v=p.xy*zscale;
  float screen=min(size.x,size.y*.98);
  float px=screen/940.;
  float weight=pow(r3,5.);
  float intensity=.25+weight*1.93;
  float filament=.23+1.1*pow(strand,5.);
  float gleam=pow(max(0.,cos(a*2.-tx*2.1+6.4*s)),9.);
  float depth=.68+.32*p.z;
  float speck=0.;
  float strength=1.;
  float diameter=1.;
  if(mode==0){
    speck=.004*weight;
    strength=1.05*intensity*filament*(.83+.5*gleam);
    diameter=1.28+.55*weight;
  }else if(mode==1){
    speck=.011+pow(r3,4.)*.5;
    strength=.146+.84*pow(hash(i+199.),6.);
    diameter=1.3+2.45*pow(hash(i+32.),3.);
  }else{
    strength=mode==2?.062:.026;
    diameter=mode==2?29.:118.;
    speck=.01;
  }
  if(mode==4){diameter=1.;strength=.136+.38*pow(abs(cos(477.*s)),2.);}
  v+=speck*vec2(hash(i+34000.)-.5,hash(i+3504.)-.5);
  float f=.54+.546*v.y+.076*s+.055*sin(a*3.+tx*.75);
  vec3 amber=spectrum(vec3(.235,.405,1.),vec3(.69,.336,1.),vec3(1.,.412,.206),vec3(1.,.65,.284),f);
  amber=mix(amber,vec3(1.,.78,.42),.72*exp(-pow(abs(v.x+.29)*2.,2.))*smoothstep(.52,.87,f));
  vec3 teal=spectrum(vec3(.1,.85,.54),vec3(.17,1.,.8),vec3(.08,.58,1.),vec3(.36,.37,1.),f);
  vec3 ice=spectrum(vec3(.316,.16,1.),vec3(.28,.519,1.),vec3(.315,.843,1.),vec3(.37,.38,1.),f);
  vec3 tint=mix(mix(amber,teal,max(-k,0.)),ice,max(k,0.));
  // Light mode uses absorption on a white field, dark mode adds emitted light.
  if(paper){
    vec3 sun=spectrum(vec3(.1,.32,1.),vec3(.60,.27,1.),vec3(1.,.29,.36),vec3(1.,.57,.05),f);
    vec3 jade=spectrum(vec3(.04,.78,.52),vec3(.02,.80,.76),vec3(.02,.43,1.),vec3(.29,.31,1.),f);
    vec3 blue=spectrum(vec3(.39,.14,.99),vec3(.19,.36,1.),vec3(.09,.61,1.),vec3(.31,.19,.98),f);
    tint=vec3(1.)-mix(mix(sun,jade,max(-k,0.)),blue,max(k,0.));
    strength*=mode==4?1.25:mode==0?1.12:.9;
  }
  float resolution=clamp(px,.63,2.18);
  float pointSize=max(1.25,diameter*resolution);
  light=tint*depth*strength*min(1.,pow(px*diameter/pointSize,2.));
  gl_PointSize=pointSize;
  softness=mode==4?0.:mode>=2?10.:3.;
  gl_Position=vec4(v*vec2(1.,-1.)*screen*.636/size,0.,1.);
 }`
const fragment = `#version 300 es
 precision mediump float;
 in vec3 light;
 in float softness;
 out vec4 frag;
 void main(){
  vec2 p=gl_PointCoord*2.-1.;
  if(softness==0.){frag=vec4(light,1.);return;}
  frag=vec4(light*exp(-dot(p,p)*softness),1.);
 }`

function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false })
  if (!gl) return null
  const program = gl.createProgram()
  if (!program) return null
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return null
    }
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  const params = Object.fromEntries(
    ["size", "clock", "field", "rot", "mode", "paper"].map((name) => [
      name,
      gl.getUniformLocation(program, name),
    ]),
  )
  gl.enable(gl.BLEND)
  // Surface samples, stray particles, two glow radii, and continuous contour lines.
  const counts = [672 * 248, 58000, 15000, 2400, 512 * 152]
  return {
    draw(time: number, field: number, x: number, y: number, light: boolean) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(params.size, canvas.width, canvas.height)
      gl.uniform1f(params.field, field)
      gl.uniform1f(params.clock, time)
      gl.uniform2f(params.rot, x, y)
      gl.uniform1i(params.paper, light ? 1 : 0)
      if (light) {
        gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_COLOR)
        gl.clearColor(1, 1, 1, 1)
      } else {
        gl.blendFunc(gl.ONE, gl.ONE)
        gl.clearColor(0, 0, 0, 1)
      }
      gl.clear(gl.COLOR_BUFFER_BIT)
      for (let i = 0; i < counts.length; i++) {
        gl.uniform1i(params.mode, i)
        gl.drawArrays(i === 4 ? gl.LINE_STRIP : gl.POINTS, 0, counts[i])
      }
    },
    dispose() {
      gl.useProgram(null)
      gl.deleteProgram(program)
    },
  }
}

type Frame = { scene: number; light: boolean; playing: boolean }

export function animateOrbit(
  canvas: HTMLCanvasElement,
  initial: Frame,
  onReady: (ready: boolean) => void,
) {
  const media = matchMedia("(prefers-reduced-motion: reduce)")
  let renderer: ReturnType<typeof createRenderer> = null
  let options = initial
  let angle = 0,
    elevation = 0,
    time = 0,
    last = 0,
    raf = 0,
    visible = false
  let field = initial.scene,
    source = field,
    progress = 1
  let press: { x: number; y: number; id: number } | undefined

  function draw() {
    if (!renderer || !visible) return
    const size = Math.min(
      1440,
      Math.max(560, Math.round(canvas.clientWidth * Math.max(1.35, devicePixelRatio))),
    )
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = size
      canvas.height = size
    }
    renderer.draw(time, field, angle, elevation, options.light)
  }

  function tick(now: number) {
    if (now - last < 30) {
      raf = requestAnimationFrame(tick)
      return
    }
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0
    last = now
    if (options.playing) time += 0.84 * dt
    if (progress < 1) {
      progress = Math.min(1, progress + dt / 1.13)
      const a = progress ** 3 * (progress * (progress * 6 - 15) + 10)
      field = source + (options.scene - source) * a
    }
    draw()
    if (options.playing || progress < 1) raf = requestAnimationFrame(tick)
  }

  function schedule() {
    cancelAnimationFrame(raf)
    if (!renderer || !visible || document.hidden || document.querySelector("dialog[open]")) return
    last = 0
    draw()
    if (options.playing || progress < 1) raf = requestAnimationFrame(tick)
  }

  function init() {
    if (!renderer) renderer = createRenderer(canvas)
    onReady(Boolean(renderer))
    schedule()
  }
  function lost(e: Event) {
    e.preventDefault()
    cancelAnimationFrame(raf)
    renderer = null
    onReady(false)
  }
  function start(e: PointerEvent) {
    if (!renderer || !e.isPrimary || e.button !== 0) return
    press = { id: e.pointerId, x: e.clientX, y: e.clientY }
    canvas.setPointerCapture(e.pointerId)
  }
  function move(e: PointerEvent) {
    if (press?.id !== e.pointerId) return
    angle += ((e.clientX - press.x) * 4) / canvas.clientWidth
    elevation += ((e.clientY - press.y) * 3) / canvas.clientWidth
    press.x = e.clientX
    press.y = e.clientY
    if (!options.playing) schedule()
  }
  function reset() {
    angle = elevation = 0
    schedule()
  }
  const events = new AbortController()
  const { signal } = events
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !renderer) init()
    else schedule()
  })
  intersection.observe(canvas)
  const resize = new ResizeObserver(schedule)
  resize.observe(canvas)
  canvas.addEventListener("pointerdown", start, { signal })
  canvas.addEventListener("pointermove", move, { signal })
  canvas.addEventListener(
    "lostpointercapture",
    () => {
      press = undefined
    },
    { signal },
  )
  canvas.addEventListener("dblclick", reset, { signal })
  canvas.addEventListener("webglcontextlost", lost, { signal })
  canvas.addEventListener("webglcontextrestored", init, { signal })
  document.addEventListener("visibilitychange", schedule, { signal })
  document.addEventListener("toggle", schedule, { signal, capture: true })

  return {
    update(next: Frame) {
      if (next.scene !== options.scene) {
        source = field
        progress = visible && next.playing && !media.matches ? 0 : 1
        angle = elevation = 0
      }
      if (!next.playing) progress = 1
      if (progress === 1) field = next.scene
      options = next
      schedule()
    },
    dispose() {
      events.abort()
      intersection.disconnect()
      resize.disconnect()
      cancelAnimationFrame(raf)
      renderer?.dispose()
    },
  }
}
