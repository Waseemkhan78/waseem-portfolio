import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as THREE from 'three';
import { ArrowDown, ArrowUpRight, Menu, X, Mail, Phone, Sparkles, Check, Send, Globe2, Code2, Building2, Megaphone, Workflow } from 'lucide-react';
import './style.css';

// Brand icons were removed from lucide-react, so they are defined inline with matching styling.
const iconProps = { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const Linkedin = (props) => (
  <svg {...iconProps} {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);
const Instagram = (props) => (
  <svg {...iconProps} {...props}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const PHONE = '923056006933';
const EMAIL = 'waseemkhansahib1@gmail.com';

function OrbScene() {
  const mount = useRef(null);
  useEffect(() => {
    const host = mount.current; if (!host) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, host.clientWidth / host.clientHeight, .1, 100);
    camera.position.set(0, 0, 8);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0xffffff, 1.25));
    const key = new THREE.PointLight(0x9d78ff, 24, 30); key.position.set(3, 3, 5); scene.add(key);
    const rim = new THREE.PointLight(0x43d9c5, 18, 25); rim.position.set(-4, -2, 2); scene.add(rim);
    const group = new THREE.Group(); scene.add(group);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.45, 2), new THREE.MeshPhysicalMaterial({ color: 0x8c69ff, metalness: .72, roughness: .17, transmission: .12, thickness: 1.2, clearcoat: 1, emissive: 0x24104b, emissiveIntensity: .3 }));
    group.add(core);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x9f8cff, metalness: .9, roughness: .22 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.05, .025, 12, 160), ringMat); ring1.rotation.x = 1.05; ring1.rotation.y = .3; group.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.35, .012, 8, 160), new THREE.MeshStandardMaterial({ color: 0x4fe0d0, metalness: .85, roughness: .2 })); ring2.rotation.x = .3; ring2.rotation.y = 1.1; group.add(ring2);
    const dots = new THREE.Group();
    for (let i=0;i<90;i++){ const a=Math.random()*Math.PI*2, b=Math.acos(2*Math.random()-1), r=2.8+Math.random()*1.2; const p=new THREE.Mesh(new THREE.SphereGeometry(.018+Math.random()*.018,8,8),new THREE.MeshBasicMaterial({color:i%3===0?0x4fe0d0:0xc5b7ff})); p.position.set(r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a),r*Math.cos(b)); dots.add(p); }
    group.add(dots);
    const star = new THREE.Mesh(new THREE.TorusKnotGeometry(.45,.09,100,12,2,5), new THREE.MeshPhysicalMaterial({color:0xd8d0ff,metalness:.85,roughness:.16,clearcoat:1})); star.position.set(2.15,.55,.2); group.add(star);
    let frame, pointerX=0, pointerY=0, targetX=0, targetY=0;
    const onMove=e=>{const r=host.getBoundingClientRect();targetX=((e.clientX-r.left)/r.width-.5)*.5;targetY=((e.clientY-r.top)/r.height-.5)*.35;};
    const resize=()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);};
    host.addEventListener('pointermove',onMove); window.addEventListener('resize',resize);
    const animate=()=>{frame=requestAnimationFrame(animate);pointerX+=(targetX-pointerX)*.035;pointerY+=(targetY-pointerY)*.035;group.rotation.y+=.0025;group.rotation.x=Math.sin(Date.now()*.00035)*.08+pointerY;group.rotation.y+=pointerX*.01;star.rotation.x+=.006;star.rotation.y+=.008;renderer.render(scene,camera);};
    animate();
    return ()=>{cancelAnimationFrame(frame);host.removeEventListener('pointermove',onMove);window.removeEventListener('resize',resize);renderer.dispose();host.removeChild(renderer.domElement);};
  }, []);
  return <div className="orb-scene" ref={mount} aria-label="Animated 3D abstract sculpture"/>;
}

const services = [
  {n:'01',icon:Building2,title:'Real Estate Virtual Assistant',desc:'Reliable back-office support that keeps property operations moving.',items:['Property research & data entry','Lead generation & prospect lists','CRM cleanup and pipeline support','Listing and admin coordination']},
  {n:'02',icon:Megaphone,title:'Social Media Management',desc:'Consistent, purposeful social presence built around your audience.',items:['Content calendars & scheduling','Post and caption planning','Community management','Performance tracking']},
  {n:'03',icon:Globe2,title:'AI Website Building',desc:'Modern, responsive websites designed to make businesses look their best.',items:['Landing pages & business sites','Responsive UI implementation','AI-assisted design workflows','Website updates and optimization']},
  {n:'04',icon:Workflow,title:'Vibe Coding & AI Automation',desc:'Turning ideas into useful digital tools with AI-assisted development.',items:['Interactive dashboards','AI-assisted prototypes','Workflow automation concepts','Frontend experiments']},
];
const projects = [
  {type:'Real Estate',title:'Investor Lead Research',desc:'A structured prospect research workflow for real-estate investor outreach.',tag:'Research system',num:'01'},
  {type:'Social Media',title:'Content Operations Hub',desc:'A sample content planning and publishing workflow for a growing brand.',tag:'Social workflow',num:'02'},
  {type:'Web Design',title:'Modern Business Landing Page',desc:'A responsive, conversion-focused web concept with clear calls to action.',tag:'Web experience',num:'03'},
  {type:'Automation',title:'AI Workflow Dashboard',desc:'A dashboard concept for organizing tasks, status and operational visibility.',tag:'Dashboard concept',num:'04'}
];

function App(){
 const [menu,setMenu]=useState(false),[filter,setFilter]=useState('All'),[sent,setSent]=useState(false);
 const categories=['All','Real Estate','Social Media','Web Design','Automation'];
 const shown=projects.filter(p=>filter==='All'||p.type===filter);
 const sendContact=e=>{e.preventDefault();const d=new FormData(e.currentTarget);const subject=encodeURIComponent('Portfolio enquiry — '+d.get('name'));const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nService: ${d.get('service')}\n\n${d.get('message')}`);window.location.href=`mailto:${EMAIL}?subject=${subject}&body=${body}`;setSent(true);};
 return <div>
  <header className="nav"><a className="brand" href="#home"><span className="brand-mark">W.</span><span>WASEEM KHAN<small>DIGITAL CREATIVE</small></span></a><nav className={menu?'nav-links open':'nav-links'}>{[['About','#about'],['Services','#services'],['Work','#work'],['Contact','#contact']].map(([x,y])=><a key={x} href={y} onClick={()=>setMenu(false)}>{x}</a>)}<a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a></nav><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button></header>
  <main>
   <section className="hero" id="home"><div className="hero-grid"></div><div className="hero-copy"><div className="eyebrow"><span className="pulse"></span> INDEPENDENT DIGITAL PROFESSIONAL <span className="line"></span> PAKISTAN</div><h1>Ideas into<br/><em>digital</em> reality<span className="dot">.</span></h1><p className="hero-intro">I’m Waseem Khan — helping businesses move forward with real estate support, social media, AI-powered websites and creative development.</p><div className="hero-actions"><a className="btn primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Discover more <ArrowDown size={15}/></a></div><div className="hero-meta"><div><strong>04</strong><span>CORE SERVICES</span></div><div><strong>AI ×</strong><span>HUMAN CREATIVITY</span></div><div><strong>24/7</strong><span>GLOBAL COLLABORATION</span></div></div></div><div className="hero-visual"><div className="visual-orbit"></div><OrbScene/><div className="floating-card card-top"><span className="mini-icon"><Sparkles size={15}/></span><span>Creative technology<small>Built for what’s next</small></span></div><div className="floating-card card-bottom"><span className="status-dot"></span><span>Available for projects<small>Let’s build something useful</small></span></div><div className="vertical-note">DESIGN · BUILD · AUTOMATE</div></div><a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a></section>
   <section className="ticker"><div>BUILD WITH PURPOSE <b>✳</b> THINK BEYOND TEMPLATES <b>✳</b> MAKE IDEAS REAL <b>✳</b> BUILD WITH PURPOSE <b>✳</b> THINK BEYOND TEMPLATES <b>✳</b></div></section>
   <section className="section about" id="about"><div className="section-label">01 / ABOUT</div><div className="about-content"><p className="kicker">A PRACTICAL CREATIVE PARTNER</p><h2>Digital work should feel <span>thoughtful, useful</span> and a little unexpected.</h2><div className="about-bottom"><p>I bring together virtual assistance, digital marketing and AI-assisted website development to help people and businesses turn busywork and big ideas into clear outcomes. My approach is curious, organized and focused on making things work beautifully.</p><a className="circle-link" href="#contact">LET'S CONNECT <ArrowUpRight size={19}/></a></div></div></section>
   <section className="section services" id="services"><div className="section-head"><div><div className="section-label">02 / WHAT I DO</div><h2>Services built around<br/><span>your next move.</span></h2></div><p>Flexible digital support — from day-to-day operations to the first version of your next big idea.</p></div><div className="service-grid">{services.map(s=><article className="service-card" key={s.n}><div className="service-top"><span>{s.n} / 04</span><s.icon size={25}/></div><h3>{s.title}</h3><p>{s.desc}</p><ul>{s.items.map(i=><li key={i}><Check size={14}/>{i}</li>)}</ul><a href="#contact" aria-label={`Discuss ${s.title}`}><ArrowUpRight/></a></article>)}</div></section>
   <section className="work section" id="work"><div className="section-head"><div><div className="section-label">03 / SELECTED WORK</div><h2>Ideas taking <span>shape.</span></h2></div><p>Concept projects and example workflows. More live case studies can be added as projects launch.</p></div><div className="filters">{categories.map(c=><button className={filter===c?'active':''} onClick={()=>setFilter(c)} key={c}>{c}</button>)}</div><div className="project-grid">{shown.map((p,i)=><article className={`project-card project-${p.num}`} key={p.num}><div className="project-art"><div className="art-glow"></div><div className="art-window"><div className="window-dots"><i/><i/><i/></div><div className="art-lines"><b/><b/><b/></div><div className="art-orb">{p.num}</div></div><span className="project-index">{p.num}</span></div><div className="project-info"><div><span>{p.tag}</span><h3>{p.title}</h3><p>{p.desc}</p></div><ArrowUpRight/></div></article>)}</div></section>
   <section className="process section"><div className="section-label">04 / HOW I WORK</div><h2>From first thought<br/>to <span>finished experience.</span></h2><div className="steps">{[['01','Understand','We define the goal, audience and what success should look like.'],['02','Shape','I map the structure, content and simplest effective approach.'],['03','Build','I create, test and refine the experience with practical tools.'],['04','Improve','We review, polish and plan the next useful iteration.']].map(s=><div className="step" key={s[0]}><span>{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</div></section>
   <section className="contact section" id="contact"><div className="contact-left"><div className="section-label">05 / GET IN TOUCH</div><p className="kicker">HAVE A PROJECT IN MIND?</p><h2>Let’s make<br/><em>something</em><br/>matter<span>.</span></h2><p className="contact-copy">Have a project, a question or an idea you want to explore? Send a message and let’s start a conversation.</p><div className="contact-links"><a href={`mailto:${EMAIL}`}><Mail size={17}/>{EMAIL}</a><a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer"><Phone size={17}/>+92 305 6006933</a></div></div><form className="contact-form" onSubmit={sendContact}><label>Your name<input required name="name" placeholder="How should I call you?"/></label><label>Email address<input required type="email" name="email" placeholder="you@company.com"/></label><label>What do you need?<select name="service"><option>Real Estate Virtual Assistance</option><option>Social Media Management</option><option>AI Website Building</option><option>Vibe Coding & Automation</option><option>Something else</option></select></label><label>Tell me about it<textarea required name="message" rows="4" placeholder="A little about your project..."/></label><button className="btn primary submit" type="submit">Send enquiry <Send size={16}/></button>{sent&&<p className="form-note">Your email app should open with the enquiry drafted. You can also contact me directly on WhatsApp.</p>}<p className="form-note">This form opens your email app — no data is stored on this website.</p></form></section>
  </main><footer><a className="brand" href="#home"><span className="brand-mark">W.</span><span>WASEEM KHAN<small>DIGITAL CREATIVE</small></span></a><p>Independent by nature. Digital by design.</p><div className="socials"><a href={`mailto:${EMAIL}`} aria-label="Email"><Mail/></a><a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a></div><span className="copyright">© {new Date().getFullYear()} WASEEM KHAN</span></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
