export const radii=[22,28,35,43,52,63,75,89,104,120,138]
export const clamp=(x,r)=>Math.max(r,Math.min(600-r,x))
export function ball(k,x,y){
 return {k,x,y,r:radii[k],vx:0,vy:0,age:0,hit:false}
}
function draw(n){
 const v=Math.random()*(n<5?85:100)
 return v<35?0:v<65?1:v<85?2:v<95?3:4
}
export function start(lesson=false){
 return {balls:lesson?[ball(0,220,778),ball(1,275,772)]:[],x:lesson?220:300,k:lesson?0:draw(0),next:lesson?0:draw(1),score:0,count:0,danger:0,tick:0,last:-100,chain:0,cool:0,high:0,found:[]}
}
export function drop(s){
 if(s.cool||s.danger>=120||s.falling?.y<0)return
 const r=radii[s.k], x=clamp(s.x,r)
 if(s.balls.some(b=>Math.hypot(b.x-x,b.y+r)<r+b.r))return false
 const b=ball(s.k,x,-r)
 s.balls.push(b);s.falling=b;s.cool=27;s.chain=0;s.count++
 s.k=s.next;s.next=draw(s.count+1);s.x=clamp(x,radii[s.k])
 return b
}
export function step(s,merge){
 s.tick++;if(s.cool)s.cool--
 const a=s.balls
 for(const b of a){
  b.age++;b.vy=Math.min(1500,b.vy*.993+30);b.vx*=.993
  b.x+=b.vx/60;b.y+=b.vy/60
 }
 const used=new Set(),born=[]
 for(let pass=0;pass<9;pass++){
  for(let i=0;i<a.length;i++){
   const b=a[i]
   if(used.has(b))continue
   for(let j=i+1;j<a.length;j++){
    const c=a[j],r=b.r+c.r,dx=c.x-b.x,dy=c.y-b.y
    if(Math.abs(dx)>r||Math.abs(dy)>r||used.has(c))continue
    const d=Math.hypot(dx,dy)
    if(d>r)continue
    b.hit=c.hit=true
    if(b.k===c.k){
     used.add(b);used.add(c)
     const k=b.k+1,x=(b.x+c.x)/2,y=(b.y+c.y)/2
     if(k<11){
      const n=ball(k,clamp(x,radii[k]),Math.min(y,800-radii[k]))
      n.hit=true;n.vx=(b.vx+c.vx)/2;n.vy=Math.min(300,(b.vy+c.vy)/2)
      born.push(n)
     }
     s.chain=s.tick-s.last<=48?s.chain+1:1;s.last=s.tick
     const pts=10*2**(k-1)*Math.min(3,.5+s.chain*.5)
     s.score+=pts;merge(k,x,y,pts);break
    }
    const nx=d?dx/d:1,ny=d?dy/d:0,w=c.r**2/(b.r**2+c.r**2)
    const push=r-d, impulse=Math.max(0,1.1*((b.vx-c.vx)*nx+(b.vy-c.vy)*ny))
    b.x-=nx*push*w;b.y-=ny*push*w;c.x+=nx*push*(1-w);c.y+=ny*push*(1-w)
    b.vx-=nx*impulse*w;b.vy-=ny*impulse*w;c.vx+=nx*impulse*(1-w);c.vy+=ny*impulse*(1-w)
   }
   if(b.y+b.r>=800){b.hit=true;b.y=800-b.r;b.vy=Math.min(0,-b.vy*.1);b.vx*=.95}
   if(b.x!==clamp(b.x,b.r)){b.x=clamp(b.x,b.r);b.vx*=-.2}
  }
 }
 if(used.size)s.balls=a.filter(b=>!used.has(b)).concat(born)
 if(s.falling&&(s.falling.y>=0||used.has(s.falling)))s.falling=null
 s.danger=s.balls.some(b=>(b.hit||b.age>=72)&&b.y-b.r<110)?s.danger+1:0
}
