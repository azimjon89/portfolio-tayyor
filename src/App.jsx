
import {motion, useScroll, useTransform} from 'framer-motion';
import {useEffect, useRef, useState} from 'react';

const projects=[
 {name:'Azim Food',cat:'Fast-Food Website',accent:'#FF6B35',type:'fastfood'},
 {name:'Azim Market',cat:'Online Marketplace',accent:'#7B5CF6',type:'market'},
 {name:'Creative Portfolio',cat:'Responsive Web Design',accent:'#7CAEFF',type:'portfolio'},
];
const services=[
 ['HTML','Semantik va toza HTML tuzilmasi bilan zamonaviy sahifalar yaratish.'],
 ['CSS','Moslashuvchan, chiroyli va barcha ekranlarga mos dizaynlarni tayyorlash.'],
 ['JavaScript','Sahifaga interaktivlik, animatsiya va foydali funksiyalar qo‘shish.'],
 ['Responsive Design','Mobil, planshet va kompyuterlar uchun qulay adaptiv saytlar.'],
 ['Web Projects','Shaxsiy portfolio, landing page va kichik frontend loyihalarni yaratish.'],
];

function FadeIn({children,as='div',delay=0,duration=0.7,x=0,y=30,className}){
  const [M]=useState(()=>motion.create(as));
  return <M className={className} initial={{opacity:0,x,y}} whileInView={{opacity:1,x:0,y:0}}
    viewport={{once:true,margin:'50px',amount:0}} transition={{delay,duration,ease:[0.25,0.1,0.25,1]}}>{children}</M>;
}

function Magnet({children,padding=150,strength=3}){
  const ref=useRef(null);
  const [s,set]=useState({x:0,y:0,on:false});
  useEffect(()=>{
    const move=(e)=>{
      if(!ref.current)return;
      const r=ref.current.getBoundingClientRect();
      const x=e.clientX-(r.left+r.width/2), y=e.clientY-(r.top+r.height/2);
      const on=Math.abs(x)<r.width/2+padding && Math.abs(y)<r.height/2+padding;
      set(on?{x:x/strength,y:y/strength,on}:{x:0,y:0,on});
    };
    window.addEventListener('mousemove',move);
    return ()=>window.removeEventListener('mousemove',move);
  },[padding,strength]);
  return <div ref={ref} style={{transform:`translate3d(${s.x}px,${s.y}px,0)`,
    transition:s.on?'transform 0.3s ease-out':'transform 0.6s ease-in-out',willChange:'transform'}}>{children}</div>;
}

const ContactButton=()=>(
  <a id="contact-btn" href="#contact" className="inline-block shrink-0 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
    style={{background:'linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)',
    boxShadow:'0px 4px 4px rgba(181,1,167,0.25), 4px 4px 12px #7721B1 inset',outline:'2px solid white',outlineOffset:'-3px'}}>Bog‘lanish</a>
);

const LiveProjectButton=({onClick})=>(
  <button onClick={onClick} className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors">Live Project</button>
);

function Char({c,p,range}){
  const opacity=useTransform(p,range,[0.2,1]);
  return <span className="relative inline-block"><span className="invisible">{c}</span>
    <motion.span style={{opacity}} className="absolute left-0 top-0">{c}</motion.span></span>;
}

function AnimatedText({text,className,style}){
  const ref=useRef(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start 0.8','end 0.2']});
  const words=text.split(' ');
  let i=0;
  return <p ref={ref} className={className} style={style} aria-label={text}>
    {words.map((w,k)=><span key={k} aria-hidden><span className="inline-block whitespace-nowrap">
      {[...w].map((c,j)=>{const n=i++;return <Char key={j} c={c} p={scrollYProgress} range={[n/text.length,(n+1)/text.length]}/>})}
    </span> </span>)}
  </p>;
}

const B='https://shrug-person-78902957.figma.site/_components/v2/';
const D=B+'ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/';
const big={fontSize:'clamp(3rem,12vw,160px)'};
const num={fontSize:'clamp(3rem,10vw,140px)'};
const title='font-black uppercase leading-none tracking-tight text-center';
const round='rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]';
const radius='rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

const Hero=()=>(
 <section className="relative h-screen flex flex-col" style={{overflowX:'clip'}}>
  <FadeIn as="nav" y={-20} className="relative z-20 flex justify-between px-6 md:px-10 pt-6 md:pt-8">
   {[['Haqida','about'],['Ko‘nikmalar','price'],['Loyihalar','projects'],['Bog‘lanish','contact']].map(([l,id])=><a key={id} href={'#'+id} className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200">{l}</a>)}
  </FadeIn>
  <div className="overflow-hidden">
   <FadeIn delay={0.15} y={40}><h1 className="hero-heading w-full whitespace-nowrap text-center font-black uppercase tracking-tight leading-none text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5">Azim — Web Creator</h1></FadeIn>
  </div>
  <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0">
   <FadeIn delay={0.6}><Magnet><img className="w-full" alt="Azim 3D obrazi" src={B+'d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png'}/></Magnet></FadeIn>
  </div>
  <div className="relative z-20 mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
   <FadeIn delay={0.35} y={20}><p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]" style={{fontSize:'clamp(0.75rem,1.4vw,1.5rem)'}}>yosh dasturchi, HTML, CSS va JavaScriptni o‘rganmoqda</p></FadeIn>
   <FadeIn delay={0.5} y={20}><ContactButton/></FadeIn>
  </div>
 </section>
);

function ProjectVisual({type='dashboard',accent='#9DFFB3',className=''}) {
 if(type==='fastfood') return <div className={'relative overflow-hidden bg-[#FFF3E8] text-[#24160F] '+className}>
  <div className="absolute top-4 sm:top-7 left-4 sm:left-7 right-4 sm:right-7 flex items-center justify-between">
   <span className="font-black text-lg sm:text-2xl">AZIM<span style={{color:accent}}>FOOD</span></span>
   <div className="flex gap-2 text-[8px] sm:text-xs font-bold"><span>MENU</span><span className="opacity-50">ABOUT</span><span className="rounded-full px-3 py-1 text-white" style={{background:accent}}>BUY</span></div>
  </div>
  <div className="absolute left-5 sm:left-10 top-[28%] w-[47%]">
   <p className="text-[8px] sm:text-sm font-bold uppercase tracking-[0.25em]" style={{color:accent}}>Fresh & tasty</p>
   <p className="font-black text-[24px] sm:text-[46px] leading-[0.9] mt-2">BEST BURGER<br/>IN THE CITY</p>
   <button className="mt-3 sm:mt-5 rounded-full px-4 sm:px-6 py-2 text-[8px] sm:text-xs text-white font-bold" style={{background:accent}}>ORDER NOW</button>
  </div>
  <motion.div animate={{y:[0,-10,0],rotate:[-3,2,-3]}} transition={{duration:3,repeat:Infinity,ease:'easeInOut'}} className="absolute right-[5%] bottom-[4%] w-[43%] h-[68%] rounded-full" style={{background:'radial-gradient(circle at 50% 45%,#FFCE73 0 15%,#C96A28 16% 30%,#F2A51A 31% 43%,#7A3E1D 44% 58%,#F0A126 59% 70%,#9D4C20 71% 100%)',boxShadow:'0 25px 40px #9D4C2044'}}>
   <div className="absolute left-[22%] top-[38%] w-[56%] h-[18%] rounded-full bg-[#F5EFA3] rotate-6"/>
  </motion.div>
 </div>;
 if(type==='market') return <div className={'relative overflow-hidden bg-[#F6F7FB] text-[#181825] '+className}>
  <div className="absolute top-0 inset-x-0 h-[18%] bg-white flex items-center px-4 sm:px-7 gap-3">
   <span className="font-black text-[11px] sm:text-xl" style={{color:accent}}>azim<span className="text-[#181825]">market</span></span>
   <div className="flex-1 h-7 sm:h-10 rounded-lg bg-[#F0F1F5] border border-[#E2E4EA] text-[7px] sm:text-xs text-[#8B8D99] flex items-center px-3">Mahsulotlarni qidirish</div>
   <span className="text-[8px] sm:text-xs font-bold">Savat</span>
  </div>
  <div className="absolute left-4 sm:left-7 right-4 sm:right-7 top-[23%] h-[22%] rounded-xl sm:rounded-2xl overflow-hidden" style={{background:`linear-gradient(120deg,${accent},#A79BF5)`}}>
   <p className="absolute left-4 sm:left-7 top-[20%] text-white font-black text-[15px] sm:text-3xl leading-none">YANGI QIYMATLAR</p>
   <div className="absolute right-[8%] -bottom-[18%] w-[22%] aspect-square rounded-full bg-[#FFF0A8] shadow-[0_0_40px_white]"/>
  </div>
  <div className="absolute left-4 sm:left-7 right-4 sm:right-7 bottom-[8%] grid grid-cols-4 gap-2 sm:gap-4">
   {[['01','Telefon','#9C8CFF'],['02','Kiyim','#FFB6A7'],['03','Texnika','#A9D6FF'],['04','Uy','#FFCF73']].map(([n,label,c])=><motion.div whileHover={{y:-8}} key={n} className="rounded-lg sm:rounded-xl bg-white p-2 sm:p-3 shadow-sm">
    <div className="h-12 sm:h-32 rounded-md sm:rounded-lg mb-2" style={{background:c}}/><p className="text-[7px] sm:text-xs font-bold">{label}</p><p className="text-[7px] sm:text-sm font-black" style={{color:accent}}>from 49k</p>
   </motion.div>)}
  </div>
 </div>;
 if(type==='game') return <div className={'relative overflow-hidden bg-[#171A24] '+className}>
  <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(135deg,#252A38_25%,transparent_25%),linear-gradient(225deg,#252A38_25%,transparent_25%)] bg-[length:28px_28px]"/>
  <div className="absolute left-[12%] bottom-[20%] w-16 h-16 sm:w-20 sm:h-20 rounded-lg rotate-12" style={{background:accent,boxShadow:`0 0 40px ${accent}55`}}><div className="absolute inset-2 border-2 border-[#171A24] rounded-md"/></div>
  <div className="absolute right-[14%] top-[24%] w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#FF6B6B] shadow-[0_0_30px_#FF6B6B55]"/>
  <div className="absolute left-1/2 top-[18%] -translate-x-1/2 text-white text-sm sm:text-xl font-black tracking-widest">SCORE 2480</div>
 </div>;
 if(type==='portfolio') return <div className={'relative overflow-hidden bg-[#E9ECF3] text-[#171A24] '+className}>
  <div className="absolute top-5 left-5 right-5 flex justify-between items-center text-[8px] sm:text-xs font-bold uppercase tracking-widest"><span>Azim.</span><span className="opacity-40">Work / About</span></div>
  <div className="absolute left-5 top-[28%] w-[46%]"><p className="text-[10px] sm:text-sm opacity-50">Digital designer</p><p className="font-black text-[22px] sm:text-[38px] leading-[0.9] mt-2">IDEAS INTO<br/><span style={{color:accent}}>WEBSITES.</span></p></div>
  <div className="absolute right-[6%] bottom-[8%] w-[38%] h-[58%] rounded-t-full border-[8px] sm:border-[12px] border-[#171A24]" style={{background:`linear-gradient(135deg,${accent},#FFFFFF)`}}/>
 </div>;
 return <div className={'bg-[#EDEFF5] p-3 sm:p-5 '+className}><div className="h-full rounded-xl bg-white text-[#171A24] flex overflow-hidden shadow-xl">
  <div className="w-[24%] border-r border-[#DDE1EA] p-3 flex flex-col gap-3"><span className="w-8 h-8 rounded-lg" style={{background:accent}}/>
   {[0,1,2,3].map((n)=><span key={n} className="h-2 rounded-full bg-[#DDE1EA]" style={{width:`${55+n*10}%`}}/>)}
  </div>
  <div className="flex-1 p-3 sm:p-5"><p className="text-[9px] sm:text-sm font-bold">Welcome back, Azim</p>
   <div className="grid grid-cols-3 gap-2 mt-3">{[64,42,78].map((n,i)=><div key={i} className="h-16 sm:h-24 rounded-lg bg-[#F3F4F8] p-2"><p className="text-[7px] sm:text-xs opacity-50">Progress</p><p className="font-black text-sm sm:text-xl">{n}%</p><div className="h-1 mt-2 bg-[#DDE1EA] rounded-full"><div className="h-1 rounded-full" style={{width:`${n}%`,background:accent}}/></div></div>)}</div>
   <div className="mt-3 h-[35%] rounded-lg p-3" style={{background:`linear-gradient(135deg,${accent}33,#F3F4F8)`}}><div className="h-full border-b-2 border-l-2 border-[#C6CBD7] rounded-bl-lg"/></div>
  </div>
 </div></div>;
}

function Marquee(){
 const ref=useRef(null);
 const [o,set]=useState(0);
 useEffect(()=>{
  const f=()=>{if(ref.current){const top=ref.current.getBoundingClientRect().top+window.scrollY;set((window.scrollY-top+window.innerHeight)*0.3)}};
  f();window.addEventListener('scroll',f,{passive:true});
  return ()=>window.removeEventListener('scroll',f);
 },[]);
 return <section ref={ref} className="pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3 overflow-hidden">
  {[projects,projects.slice().reverse()].map((row,r)=>(
   <div key={r} className="flex justify-center gap-3" style={{transform:`translateX(${r?-(o-200):o-200}px)`,willChange:'transform'}}>
    {[...row,...row,...row].map((p,i)=><ProjectVisual key={i} type={p.type} accent={p.accent} className="w-[420px] h-[270px] shrink-0 rounded-2xl"/>)}
   </div>))}
 </section>;
}

const decor=[
 ['&lt;/&gt;','w-[110px] sm:w-[150px] md:w-[190px] aspect-square rounded-[32px] bg-[#9DFFB3] text-[#171A24] grid place-items-center text-3xl sm:text-5xl font-black top-[4%] left-[1%] sm:left-[2%] md:left-[4%]',0.1,-80],
 ['JS','w-[100px] sm:w-[140px] md:w-[180px] aspect-square rounded-[32px] bg-[#FFD166] text-[#171A24] grid place-items-center text-3xl sm:text-5xl font-black bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]',0.25,-80],
 ['{ }','w-[110px] sm:w-[150px] md:w-[190px] aspect-square rounded-[32px] bg-[#7CAEFF] text-[#171A24] grid place-items-center text-2xl sm:text-4xl font-black top-[4%] right-[1%] sm:right-[2%] md:right-[4%]',0.15,80],
 ['01','w-[120px] sm:w-[160px] md:w-[200px] aspect-square rounded-[32px] border-2 border-[#D7E2EA] text-[#D7E2EA] grid place-items-center text-3xl sm:text-5xl font-black bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]',0.3,80],
];

const About=()=>(
 <section id="about" className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 gap-16 sm:gap-20 md:gap-24">
  {decor.map(([f,c,d,x])=><div key={f} className={'absolute pointer-events-none '+c}><FadeIn delay={d} x={x} y={0} duration={0.9}>{f}</FadeIn></div>)}
  <div className="relative flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
   <FadeIn y={40}><h2 className={'hero-heading '+title} style={big}>Haqida</h2></FadeIn>
   <AnimatedText className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]" style={{fontSize:'clamp(1rem,2vw,1.35rem)'}}
    text="Men Azimman — yosh veb-dasturchi va frontend yo‘nalishini o‘rganayapman. HTML, CSS va JavaScript bilan zamonaviy, tez va qulay saytlar yarataman. Har bir loyihada yangi narsa o‘rganib, o‘z ko‘nikmalarimni yaxshilashga intilaman."/>
  </div>
  <ContactButton/>
 </section>
);

const Services=()=>(
 <section id="price" className={'bg-white text-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 '+round}>
  <h2 className={title+' mb-16 sm:mb-20 md:mb-28'} style={big}>Ko‘nikmalar</h2>
  <div className="max-w-5xl mx-auto">
   {services.map(([n,d],i)=><FadeIn key={n} delay={i*0.1} className="flex items-center gap-5 sm:gap-10 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)]">
    <span className="font-black leading-none" style={num}>0{i+1}</span>
    <div className="flex flex-col gap-2"><h3 className="font-medium uppercase" style={{fontSize:'clamp(1rem,2.2vw,2.1rem)'}}>{n}</h3>
     <p className="font-light leading-relaxed max-w-2xl opacity-60" style={{fontSize:'clamp(0.85rem,1.6vw,1.25rem)'}}>{d}</p></div>
   </FadeIn>)}
  </div>
 </section>
);

function Card({p,i,progress}){
 const scale=useTransform(progress,[i/projects.length,1],[1,1-(projects.length-1-i)*0.03]);
 const [open,setOpen]=useState(false);
 return <div className="h-[85vh] sticky top-24 md:top-32">
  <motion.article style={{scale,top:i*28}} className={'relative origin-top border-2 border-[#D7E2EA] bg-[#0C0C0C] text-[#D7E2EA] p-4 sm:p-6 md:p-8 '+radius}>
   <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6">
    <span className="font-black leading-none" style={num}>0{i+1}</span>
    <div className="mr-auto"><p className="uppercase font-light opacity-60">{p.cat}</p><h3 className="uppercase font-medium text-lg sm:text-2xl md:text-3xl">{p.name}</h3></div>
    <LiveProjectButton onClick={()=>setOpen(true)}/>
   </div>
   <ProjectVisual type={p.type} accent={p.accent} className={'h-[clamp(360px,58vh,620px)] '+radius}/>
  </motion.article>
  {open&&<div className="fixed inset-0 z-[100] bg-[#0C0C0C]/95 p-3 sm:p-6 flex flex-col" role="dialog" aria-modal="true">
   <div className="flex items-center justify-between mb-3 text-[#D7E2EA]">
    <p className="font-bold uppercase tracking-widest">{p.name}</p>
    <button onClick={()=>setOpen(false)} className="w-10 h-10 rounded-full border border-[#D7E2EA] text-xl hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors" aria-label="Loyihani yopish">×</button>
   </div>
   <ProjectVisual type={p.type} accent={p.accent} className="flex-1 rounded-[24px] sm:rounded-[40px]"/>
  </div>}
 </div>;
}

export default function App(){
 const stack=useRef(null);
 const {scrollYProgress}=useScroll({target:stack,offset:['start start','end end']});
 return <main className="bg-[#0C0C0C]" style={{overflowX:'clip'}}>
  <Hero/><Marquee/><About/><Services/>
  <section id="projects" className={'relative z-10 bg-[#0C0C0C] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 py-20 '+round}>
   <h2 className={'hero-heading mb-16 '+title} style={big}>Loyihalar</h2>
   <div ref={stack}>{projects.map((p,i)=><Card key={p.name} p={p} i={i} progress={scrollYProgress}/>)}</div>
  </section>
  <footer id="contact" className="flex flex-col items-center gap-6 px-5 py-20 text-center">
   <h2 className={'hero-heading '+title} style={{fontSize:'clamp(2.5rem,8vw,100px)'}}>Birgalikda ishlaymizmi?</h2>
   <p className="text-[#D7E2EA] opacity-70">Azim — yosh frontend dasturchi</p>
   <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
    <a href="https://t.me/KHAN1777" target="_blank" rel="noreferrer" className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors">@KHAN1777</a>
    <a href="tel:+998505819444" className="inline-block rounded-full text-white font-medium tracking-wide px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base"
      style={{background:'linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)',
      boxShadow:'0px 4px 4px rgba(181,1,167,0.25), 4px 4px 12px #7721B1 inset',outline:'2px solid white',outlineOffset:'-3px'}}>+998 50 581 94 44</a>
   </div>
  </footer>
 </main>;
}
