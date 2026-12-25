
import {motion, useScroll, useTransform} from 'framer-motion';
import {useEffect, useRef, useState} from 'react';

const C='https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
const gifs=`248bfc5d-56db-4239-9b8b-55d078c89c70 42da50f7-535b-49bc-a72a-0138b2f15755 7ada20e6-bbc6-453e-b6a4-680482f45f83 3bf83841-dc08-4ce8-8854-b34e6bbe7dd9 f5d2e3bf-2320-43f8-94ec-8b451f0537d8 2a92fa81-1507-4698-b82e-641a8e1ebd54 12228a3b-6b4d-4054-87b2-0b7b2e21a464 55e16004-e636-4340-8194-9719ea9f0033 1185e3d2-9101-42b5-bee0-54c53c1e2c66 7e8cae29-2041-43ae-ae70-4aa1ca292eba 18674b94-060b-4a3b-9fd4-5d25a0951ace ef3346bf-f2a4-4657-8941-0b7dbf781c0e f43de64a-7d88-4b0b-b9cb-d93ae4378f7d 02e9b7cc-3194-4206-b4d5-6280cce7170f 8dd2ab4a-166c-4c64-a6c4-57ef2c9618e3 0fcce704-0219-4d80-876f-fe1effbef7b5 78f09194-6f98-4b51-8bf2-555b3d613e5a ec416072-5508-4057-81b3-db72b42c510c c95010ee-ded7-45ac-82ca-b76f4e742dd7 c77626df-fc94-46d4-a032-069923d39ef0 5f31a038-b188-4d05-81e9-1427fc36609b`.split(' ').map(id=>C+id+'.webp');

const h=(f)=>`https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260412_'+f+'.png')}&w=1280&q=85`;
const projects=[
 {name:'Nextlevel Studio',cat:'Client',img:['055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db','055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8','055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327'].map(h)},
 {name:'Aura Brand Identity',cat:'Personal',img:['055654_911201c5-36d9-4bc6-bac7-331adfce159f','055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1','055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea'].map(h)},
 {name:'Solaris Digital',cat:'Client',img:['055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f','060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b','055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee'].map(h)},
];
const services=[
 ['3D Modeling','Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.'],
 ['Rendering','High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.'],
 ['Motion Design','Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.'],
 ['Branding','Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.'],
 ['Web Design','Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.'],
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
  <a id="contact-btn" href="mailto:hello@example.com" className="inline-block shrink-0 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
    style={{background:'linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)',
    boxShadow:'0px 4px 4px rgba(181,1,167,0.25), 4px 4px 12px #7721B1 inset',outline:'2px solid white',outlineOffset:'-3px'}}>Contact Me</a>
);

const LiveProjectButton=()=>(
  <button className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors">Live Project</button>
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
   {['About','Price','Projects','Contact'].map(l=><a key={l} href={'#'+l.toLowerCase()} className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200">{l}</a>)}
  </FadeIn>
  <div className="overflow-hidden">
          <FadeIn delay={0.15} y={40}><h1 className="hero-heading w-full whitespace-nowrap text-center font-black uppercase tracking-tight leading-none text-[11vw] sm:text-[12vw] md:text-[12.5vw] lg:text-[13vw] mt-6 sm:mt-4 md:-mt-5">Hi, i&apos;m Azimjon</h1></FadeIn>
  </div>
  <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0">
   <FadeIn delay={0.6}><Magnet><img className="w-full" alt="" src={B+'d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png'}/></Magnet></FadeIn>
  </div>
  <div className="relative z-20 mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
   <FadeIn delay={0.35} y={20}><p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]" style={{fontSize:'clamp(0.75rem,1.4vw,1.5rem)'}}>a 3d creator driven by crafting striking and unforgettable projects</p></FadeIn>
   <FadeIn delay={0.5} y={20}><ContactButton/></FadeIn>
  </div>
 </section>
);

function Marquee(){
 const ref=useRef(null);
 const [o,set]=useState(0);
 useEffect(()=>{
  const f=()=>{if(ref.current){const top=ref.current.getBoundingClientRect().top+window.scrollY;set((window.scrollY-top+window.innerHeight)*0.3)}};
  f();window.addEventListener('scroll',f,{passive:true});
  return ()=>window.removeEventListener('scroll',f);
 },[]);
 return <section ref={ref} className="pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3 overflow-hidden">
  {[gifs.slice(0,11),gifs.slice(11)].map((row,r)=>(
   <div key={r} className="flex justify-center gap-3" style={{transform:`translateX(${r?-(o-200):o-200}px)`,willChange:'transform'}}>
    {[...row,...row,...row].map((src,i)=><img key={i} src={src} alt="" loading="lazy" className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover"/>)}
   </div>))}
 </section>;
}

const decor=[
 ['moon_icon.11395d36.png','w-[120px] sm:w-[160px] md:w-[210px] top-[4%] left-[1%] sm:left-[2%] md:left-[4%]',0.1,-80],
 ['p59_1.4659672e.png','w-[100px] sm:w-[140px] md:w-[180px] bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]',0.25,-80],
 ['lego_icon-1.703bb594.png','w-[120px] sm:w-[160px] md:w-[210px] top-[4%] right-[1%] sm:right-[2%] md:right-[4%]',0.15,80],
 ['Group_134-1.2e04f3ce.png','w-[130px] sm:w-[170px] md:w-[220px] bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]',0.3,80],
];

const About=()=>(
 <section id="about" className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 gap-16 sm:gap-20 md:gap-24">
  {decor.map(([f,c,d,x])=><div key={f} className={'absolute pointer-events-none '+c}><FadeIn delay={d} x={x} y={0} duration={0.9}><img src={D+f} alt="" className="w-full"/></FadeIn></div>)}
  <div className="relative flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
   <FadeIn y={40}><h2 className={'hero-heading '+title} style={big}>About me</h2></FadeIn>
   <AnimatedText className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]" style={{fontSize:'clamp(1rem,2vw,1.35rem)'}}
    text="With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"/>
  </div>
  <ContactButton/>
 </section>
);

const Services=()=>(
 <section id="price" className={'bg-white text-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 '+round}>
  <h2 className={title+' mb-16 sm:mb-20 md:mb-28'} style={big}>Services</h2>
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
 const img='w-full object-cover '+radius;
 return <div className="h-[85vh] sticky top-24 md:top-32">
  <motion.article style={{scale,top:i*28}} className={'relative origin-top border-2 border-[#D7E2EA] bg-[#0C0C0C] text-[#D7E2EA] p-4 sm:p-6 md:p-8 '+radius}>
   <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6">
    <span className="font-black leading-none" style={num}>0{i+1}</span>
    <div className="mr-auto"><p className="uppercase font-light opacity-60">{p.cat}</p><h3 className="uppercase font-medium text-lg sm:text-2xl md:text-3xl">{p.name}</h3></div>
    <LiveProjectButton/>
   </div>
   <div className="grid grid-cols-[2fr_3fr] gap-3 sm:gap-4">
    <div className="flex flex-col gap-3 sm:gap-4">
     <img src={p.img[0]} alt="" loading="lazy" className={img} style={{height:'clamp(130px,16vw,230px)'}}/>
     <img src={p.img[1]} alt="" loading="lazy" className={img} style={{height:'clamp(160px,22vw,340px)'}}/>
    </div>
    <div className="relative"><img src={p.img[2]} alt={p.name} loading="lazy" className={'absolute inset-0 h-full '+img}/></div>
   </div>
  </motion.article>
 </div>;
}

export default function App(){
 const stack=useRef(null);
 const {scrollYProgress}=useScroll({target:stack,offset:['start start','end end']});
 return <main className="bg-[#0C0C0C]" style={{overflowX:'clip'}}>
  <Hero/><Marquee/><About/><Services/>
  <section id="projects" className={'relative z-10 bg-[#0C0C0C] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 py-20 '+round}>
   <h2 className={'hero-heading mb-16 '+title} style={big}>Project</h2>
   <div ref={stack}>{projects.map((p,i)=><Card key={p.name} p={p} i={i} progress={scrollYProgress}/>)}</div>
  </section>
  <footer id="contact" className="flex justify-center py-20"><ContactButton/></footer>
 </main>;
}
