{ // A live four-bar linkage: the page's picture is the subject itself.
const c=document.getElementById('hero'),g=c.getContext('2d'),r=[4,1.5,3.6,3],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let t=.8,drag=false,last=0,w,h,k;
const solve=a=>{const A=[r[1]*Math.cos(a),r[1]*Math.sin(a)],dx=r[0]-A[0],dy=-A[1],d=Math.hypot(dx,dy),p=(r[2]**2-r[3]**2+d*d)/(2*d),q=Math.sqrt(Math.max(0,r[2]**2-p*p));
 const B=[A[0]+(p*dx-q*dy)/d,A[1]+(p*dy+q*dx)/d],z=Math.atan2(B[1]-A[1],B[0]-A[0])+.62;return{A,B,P:[A[0]+3.1*Math.cos(z),A[1]+3.1*Math.sin(z)]}};
const path=[];for(let i=0;i<=180;i++)path.push(solve(i*Math.PI/90).P);
const all=[...path,[-1.5,-1.5],[4.6,0],[1.5,1.5]],x0=Math.min(...all.map(p=>p[0]))-.5,x1=Math.max(...all.map(p=>p[0]))+.5,y0=-2.1,y1=Math.max(...all.map(p=>p[1]),3)+.5;
const S=p=>[(p[0]-(x0+x1)/2)*k+w/2,h/2-(p[1]-(y0+y1)/2)*k];
function size(){const d=devicePixelRatio||1;w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);k=Math.min(w/(x1-x0),h/(y1-y0));draw()}
function bar(a,b,col,wd){[a,b]=[S(a),S(b)];g.lineCap='round';g.lineWidth=wd;g.strokeStyle='#0b1433';g.beginPath();g.moveTo(a[0]+3,a[1]+5);g.lineTo(b[0]+3,b[1]+5);g.globalAlpha=.35;g.stroke();g.globalAlpha=1;g.strokeStyle=col;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
function pin(p,R){p=S(p);g.fillStyle='#fff';g.strokeStyle='#0b1433';g.lineWidth=2.5;g.beginPath();g.arc(p[0],p[1],R,0,7);g.fill();g.stroke()}
function base(p){const[x,y]=S(p),u=k*.42;g.fillStyle='#8fa4f5';g.beginPath();g.moveTo(x,y);g.lineTo(x-u,y+u*1.5);g.lineTo(x+u,y+u*1.5);g.fill();g.fillStyle='#fff';g.fillRect(x-u*1.5,y+u*1.5,u*3,3)}
function draw(){const{A,B,P}=solve(t),T=k*.27;g.clearRect(0,0,w,h);
 g.strokeStyle='#ffd23f';g.lineWidth=2.5;g.setLineDash([2,7]);g.lineCap='round';g.beginPath();path.forEach((p,i)=>g[i?'lineTo':'moveTo'](...S(p)));g.stroke();g.setLineDash([]);
 base([0,0]);base([r[0],0]);bar([r[0],0],B,'#6fe0c5',T);
 g.fillStyle='#ff8a5c';g.beginPath();[A,B,P].forEach((p,i)=>g[i?'lineTo':'moveTo'](...S(p)));g.closePath();g.lineJoin='round';g.lineWidth=T;g.strokeStyle='#ff8a5c';g.stroke();g.fill();
 g.fillStyle='#e56f42';const m=[A,B,P].reduce((s,p)=>[s[0]+p[0]/3,s[1]+p[1]/3],[0,0]);g.beginPath();g.arc(...S(m),k*.28,0,7);g.fill();
 bar([0,0],A,'#ffffff',T);for(const p of[[0,0],[r[0],0],A,B])pin(p,k*.13);const e=S(P);g.fillStyle='#ffd23f';g.beginPath();g.arc(...e,k*.15,0,7);g.fill()}
const aim=e=>{const b=c.getBoundingClientRect(),o=S([0,0]);t=Math.atan2(o[1]-(e.clientY-b.top),e.clientX-b.left-o[0]);draw()};
c.addEventListener('pointerdown',e=>{drag=true;c.setPointerCapture(e.pointerId);aim(e)});c.addEventListener('pointermove',e=>drag&&aim(e));for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>drag=false);
new ResizeObserver(size).observe(c);size();
if(!still)requestAnimationFrame(function f(n){if(!drag&&!document.hidden){t+=Math.min(.05,(n-last)/1000)*.9;draw()}last=n;requestAnimationFrame(f)});
}
