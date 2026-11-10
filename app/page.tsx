'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Fuel, Gauge, Heart, LayoutDashboard, MapPin, Menu, MessageCircle, Search, Settings2, ShieldCheck, SlidersHorizontal, X } from 'lucide-react'

type Vehicle = {
  id:string; make:string; model:string; trim:string; year:number; price:number; mileage:string;
  transmission:string; fuel:string; body:string; condition:string; location:string;
  status:'Available'|'Reserved'|'Sold'; image:string; featured?:boolean; description:string
}
const initialVehicles:Vehicle[] = [
  {id:'aym-001',make:'Mercedes-Benz',model:'GLE 450',trim:'4MATIC AMG Line',year:2022,price:98500000,mileage:'18,400 km',transmission:'Automatic',fuel:'Petrol',body:'SUV',condition:'Foreign used',location:'Abuja',status:'Available',featured:true,image:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=85',description:'A refined luxury SUV with confident road presence, a composed ride and a beautifully appointed cabin.'},
  {id:'aym-002',make:'Toyota',model:'Land Cruiser Prado',trim:'TX-L',year:2021,price:112000000,mileage:'31,200 km',transmission:'Automatic',fuel:'Petrol',body:'SUV',condition:'Foreign used',location:'Abuja',status:'Available',featured:true,image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=85',description:'A capable, comfortable SUV selected for long-distance confidence and everyday versatility.'},
  {id:'aym-003',make:'Lexus',model:'RX 350',trim:'Luxury',year:2020,price:67500000,mileage:'42,000 km',transmission:'Automatic',fuel:'Petrol',body:'SUV',condition:'Foreign used',location:'Lagos',status:'Available',image:'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1600&q=85',description:'Quiet luxury, thoughtful comfort and the effortless usability that define the RX range.'},
  {id:'aym-004',make:'BMW',model:'X5',trim:'xDrive40i',year:2022,price:89500000,mileage:'24,600 km',transmission:'Automatic',fuel:'Petrol',body:'SUV',condition:'Foreign used',location:'Abuja',status:'Reserved',image:'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=85',description:'A driver-focused luxury SUV with a strong balance of performance, space and technology.'},
  {id:'aym-005',make:'Toyota',model:'Camry',trim:'XSE',year:2021,price:42500000,mileage:'36,800 km',transmission:'Automatic',fuel:'Petrol',body:'Sedan',condition:'Foreign used',location:'Lagos',status:'Available',image:'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&w=1600&q=85',description:'A sharp-looking, dependable saloon with generous comfort for the daily drive.'},
  {id:'aym-006',make:'Range Rover',model:'Sport',trim:'HSE Dynamic',year:2020,price:108000000,mileage:'47,100 km',transmission:'Automatic',fuel:'Petrol',body:'SUV',condition:'Foreign used',location:'Abuja',status:'Available',image:'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=85',description:'Distinctive design and substantial presence, paired with a premium and capable interior.'},
]
const money = (value:number) => '₦' + new Intl.NumberFormat('en-NG').format(value)
const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g,'') || ''

export default function Page() {
  const [vehicles,setVehicles] = useState(initialVehicles)
  const [query,setQuery] = useState('')
  const [make,setMake] = useState('All makes')
  const [body,setBody] = useState('All body types')
  const [sort,setSort] = useState('featured')
  const [selected,setSelected] = useState<Vehicle|null>(null)
  const [menuOpen,setMenuOpen] = useState(false)
  const [admin,setAdmin] = useState(false)
  const [favorites,setFavorites] = useState<string[]>([])
  const [name,setName] = useState('')
  const [phone,setPhone] = useState('')
  const [inspectionDate,setInspectionDate] = useState('')
  const [inspectionMode,setInspectionMode] = useState('At the showroom')
  const [sent,setSent] = useState(false)
  const [mobileFilters,setMobileFilters] = useState(false)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;
    document.documentElement.classList.add('has-reveal');
    const selector = '.hero-content > *, .hero-index, .hero-caption, .intro-strip > *, .section-heading, .filter-bar, .vehicle-card, .inventory-disclaimer, .experience-image, .experience-copy > *, .contact-section > *, .admin-page > *, .inventory-panel, .vehicle-modal';
    const reveal = (root: ParentNode) => {
      const nodes = root.querySelectorAll<HTMLElement>(selector);
      nodes.forEach((node, index) => {
        if (node.classList.contains('reveal-pending')) return;
        node.classList.add('reveal-pending');
        if (node.matches('.vehicle-card')) node.style.setProperty('--reveal-delay', (index % 2) * 90 + 'ms');
        observer.observe(node);
      });
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    reveal(document);
    const mutations = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node instanceof HTMLElement) {
          if (node.matches(selector)) {
            node.classList.add('reveal-pending');
            observer.observe(node);
          }
          reveal(node);
        }
      }));
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
      document.documentElement.classList.remove('has-reveal');
    };
  }, []);
  const filtered = useMemo(() => {
    const list = vehicles.filter(v => v.status !== 'Sold' && (make === 'All makes' || v.make === make) && (body === 'All body types' || v.body === body) && [v.make,v.model,v.trim,String(v.year)].join(' ').toLowerCase().includes(query.toLowerCase()))
    return [...list].sort((a,b) => sort === 'price-low' ? a.price-b.price : sort === 'price-high' ? b.price-a.price : sort === 'newest' ? b.year-a.year : Number(Boolean(b.featured))-Number(Boolean(a.featured)))
  },[vehicles,query,make,body,sort])
  const openVehicle = (v:Vehicle) => {setSelected(v);setSent(false);setName('');setPhone('');setInspectionDate('');setInspectionMode('At the showroom')}
  const enquiryText = selected ? 'Hello AYM Cars, I would like to enquire about the ' + selected.year + ' ' + selected.make + ' ' + selected.model + ' ' + selected.trim + ' (' + money(selected.price) + '). My preferred inspection: ' + inspectionMode + '. ' + (inspectionDate ? 'Preferred date: ' + inspectionDate + '. ' : '') + 'Name: ' + name + '. Phone: ' + phone + '. Please share the next steps.' : ''
  const whatsappHref = waNumber && selected ? 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(enquiryText) : ''

  return <main className="aym-shell">
    <div className="announcement"><span>CURATED AUTOMOTIVE. CONSIDERED SERVICE.</span><span className="announcement-right">ABUJA <i/> LAGOS <i/> NIGERIA</span></div>
    <header className="site-header">
      <a href="#home" className="brand"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AYM <b>CARS</b><small>THE ART OF THE RIGHT DRIVE</small></span></a>
      <nav className="desktop-nav"><a href="#inventory">The collection</a><a href="#experience">Our approach</a><a href="#contact">Visit us</a></nav>
      <div className="header-actions"><button className="admin-link" onClick={()=>setAdmin(!admin)}><LayoutDashboard size={15}/>{admin?'Show showroom':'Staff access'}</button><a href="#inventory" className="header-cta">Explore collection <ArrowUpRight size={15}/></a><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></div>
    </header>
    {menuOpen&&<nav className="mobile-nav"><a onClick={()=>setMenuOpen(false)} href="#inventory">The collection</a><a onClick={()=>setMenuOpen(false)} href="#experience">Our approach</a><a onClick={()=>setMenuOpen(false)} href="#contact">Visit us</a></nav>}
    {admin ? <section className="admin-page">
      <div className="admin-heading"><div><p className="eyebrow">AYM CARS / OPERATIONS PREVIEW</p><h1>Showroom <em>overview.</em></h1><p className="muted">A local demonstration of the staff inventory workspace. Changes here are temporary and are not saved to a database.</p></div><button className="outline-button" onClick={()=>setAdmin(false)}>Back to showroom <ArrowUpRight size={16}/></button></div>
      <div className="stats-grid"><div className="stat-card"><span>Listed vehicles</span><strong>{vehicles.length}</strong><small>Across all locations</small></div><div className="stat-card"><span>Available</span><strong>{vehicles.filter(v=>v.status==='Available').length}</strong><small>Open for enquiries</small></div><div className="stat-card"><span>Reserved</span><strong>{vehicles.filter(v=>v.status==='Reserved').length}</strong><small>Pending confirmation</small></div><div className="stat-card"><span>Saved vehicles</span><strong>{favorites.length}</strong><small>In this browser session</small></div></div>
      <div className="inventory-panel"><div className="panel-title"><div><p className="eyebrow">LIVE INVENTORY / DEMO DATA</p><h2>Vehicle register</h2></div><span className="demo-chip">LOCAL PREVIEW</span></div><div className="table-wrap"><table><thead><tr><th>Vehicle</th><th>Reference</th><th>Price</th><th>Location</th><th>Availability</th><th>Update status</th></tr></thead><tbody>{vehicles.map(v=><tr key={v.id}><td><div className="table-vehicle"><img src={v.image} alt=""/><span><b>{v.year} {v.make} {v.model}</b><small>{v.trim}</small></span></div></td><td>{v.id.toUpperCase()}</td><td>{money(v.price)}</td><td>{v.location}</td><td><span className={'status-pill '+v.status.toLowerCase()}>{v.status}</span></td><td><select value={v.status} onChange={e=>setVehicles(old=>old.map(x=>x.id===v.id?{...x,status:e.target.value as Vehicle['status']}:x))}><option>Available</option><option>Reserved</option><option>Sold</option></select></td></tr>)}</tbody></table></div><p className="admin-note"><ShieldCheck size={15}/> Staff workspace preview only. Connect an authenticated backend before using this for real inventory or customer records.</p></div>
      <div className="inventory-panel"><div className="panel-title"><div><p className="eyebrow">CUSTOMER JOURNEY</p><h2>Enquiry handling</h2></div><span className="demo-chip">WORKFLOW GUIDE</span></div><div className="workflow-grid">{[['01','New enquiry','Capture vehicle interest and customer contact details.'],['02','Respond','Confirm availability and answer vehicle-specific questions.'],['03','Book inspection','Agree on location and time; send a clear confirmation.'],['04','Follow through','Record attendance, next action and sales outcome.']].map(x=><div className="workflow-step" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div></div>
    </section> : <>
      <section className="hero" id="home"><img className="hero-image" src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2400&q=90" alt="Luxury performance car on a scenic road"/><div className="hero-shade"/><div className="hero-content"><p className="eyebrow light"><span className="eyebrow-line"/> THE AYM SELECTION / 2026</p><h1>Find your<br/><em>next</em> chapter.</h1><p className="hero-copy">A considered collection of exceptional automobiles. Discover the right vehicle, then experience it in person.</p><a href="#inventory" className="hero-button">Discover the collection <ArrowDownRight size={17}/></a></div><div className="hero-index"><span>01</span><i/> CURATED FOR THE ROAD AHEAD</div><div className="hero-caption">AYM CARS — AUTOMOTIVE, RECONSIDERED.</div></section>
      <section className="intro-strip"><div><span className="eyebrow">A MORE PERSONAL WAY TO BUY</span><p>Good decisions start with <em>the right details.</em></p></div><div className="intro-right">Thoughtfully selected vehicles.<br/>Straightforward conversations.<br/>Time well spent behind the wheel.</div></section>
      <section className="collection-section" id="inventory">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> THE COLLECTION / 01</p><h2>Considered <em>choices.</em></h2><p className="section-subtitle">Explore a selection chosen for quality, character and the way you live.</p></div><div className="collection-count"><strong>{String(filtered.length).padStart(2,'0')}</strong><span>VEHICLES<br/>TO DISCOVER</span></div></div>
        <div className="filter-bar"><div className="search-field"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search make or model"/></div><div className={'filters '+(mobileFilters?'filters-open':'')}><label><span>MAKE</span><select value={make} onChange={e=>setMake(e.target.value)}><option>All makes</option>{Array.from(new Set(vehicles.map(v=>v.make))).sort().map(m=><option key={m}>{m}</option>)}</select></label><label><span>BODY TYPE</span><select value={body} onChange={e=>setBody(e.target.value)}><option>All body types</option><option>SUV</option><option>Sedan</option></select></label><label><span>SORT BY</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured first</option><option value="newest">Newest year</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div><button className="filter-toggle" onClick={()=>setMobileFilters(!mobileFilters)}><SlidersHorizontal size={16}/> Filters</button></div>
        <div className="vehicle-grid">{filtered.map((v,i)=><article className={'vehicle-card '+(v.featured?'featured-card':'')} key={v.id}><button className="vehicle-image-button" onClick={()=>openVehicle(v)} aria-label={'View '+v.year+' '+v.make+' '+v.model}><img src={v.image} alt={v.year+' '+v.make+' '+v.model} loading={i>1?'lazy':'eager'}/><span className="image-index">AYM / {v.id.slice(-3)}</span><span className={'availability '+v.status.toLowerCase()}><i/>{v.status}</span><span className="view-vehicle">Explore vehicle <ArrowUpRight size={16}/></span></button><div className="vehicle-info"><div className="vehicle-title"><div><p className="vehicle-make">{v.year} / {v.condition}</p><h3>{v.make} <em>{v.model}</em></h3><p className="vehicle-trim">{v.trim}</p></div><button className={'favorite '+(favorites.includes(v.id)?'is-favorite':'')} onClick={()=>setFavorites(old=>old.includes(v.id)?old.filter(x=>x!==v.id):[...old,v.id])} aria-label="Save vehicle"><Heart size={18} fill={favorites.includes(v.id)?'currentColor':'none'}/></button></div><div className="vehicle-meta"><span><Gauge size={14}/>{v.mileage}</span><span><Settings2 size={14}/>{v.transmission}</span><span><Fuel size={14}/>{v.fuel}</span></div><div className="vehicle-price"><strong>{money(v.price)}</strong><button onClick={()=>openVehicle(v)}>View details <ArrowRight size={15}/></button></div></div></article>)}</div>
        {filtered.length===0&&<div className="empty-state"><Search size={25}/><h3>No matching vehicles.</h3><p>Try a different search or clear one of the filters.</p><button onClick={()=>{setQuery('');setMake('All makes');setBody('All body types')}}>Clear filters</button></div>}
        <p className="inventory-disclaimer">Illustrative demonstration inventory and pricing. Vehicle details, availability and prices must be verified with AYM Cars before any purchase decision.</p>
      </section>
      <section className="experience-section" id="experience"><div className="experience-image"><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85" alt="Premium sports car detail" loading="lazy"/><span>THE AYM EXPERIENCE / 02</span></div><div className="experience-copy"><p className="eyebrow"><span className="eyebrow-line"/> THE EXPERIENCE</p><h2>Buying well<br/>should feel <em>this simple.</em></h2><p>We believe the right car deserves more than a quick scroll. Take your time with the details, ask the questions that matter, and arrange a proper look before you decide.</p><div className="experience-points"><div><span>01</span><b>Explore with clarity</b><small>Vehicle-specific details, upfront.</small></div><div><span>02</span><b>Speak to a real person</b><small>A direct conversation, no guesswork.</small></div><div><span>03</span><b>See it for yourself</b><small>Arrange an inspection before you commit.</small></div></div><a href="#contact" className="text-link">Get to know AYM <ArrowUpRight size={16}/></a></div></section>
      <section className="contact-section" id="contact"><div><p className="eyebrow light"><span className="eyebrow-line"/> START A CONVERSATION / 03</p><h2>The right car<br/>is worth a <em>closer look.</em></h2><p>Tell us what caught your eye. We’ll help you take the next step.</p></div><a href="#inventory" className="contact-button">Explore available vehicles <ArrowUpRight size={17}/></a><div className="contact-bottom"><span>ABUJA · LAGOS · NIGERIA</span><span>INSPECTIONS BY APPOINTMENT</span></div></section>
      <footer className="footer"><a href="#home" className="brand footer-brand"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AYM <b>CARS</b><small>THE ART OF THE RIGHT DRIVE</small></span></a><p>Considered automobiles. Personal service.</p><span>© 2026 AYM Cars. All rights reserved.</span></footer>
    </>}
    {selected&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className="vehicle-modal" role="dialog" aria-modal="true" aria-label={selected.make+' '+selected.model+' details'}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close details"><X/></button><div className="modal-photo"><img src={selected.image} alt={selected.make+' '+selected.model}/><span>AYM CARS / {selected.id.toUpperCase()}</span></div><div className="modal-content"><div className="modal-topline"><p className="eyebrow">VEHICLE DETAILS / {selected.year}</p><span className={'status-pill '+selected.status.toLowerCase()}>{selected.status}</span></div><h2>{selected.make}<br/><em>{selected.model}</em></h2><p className="modal-trim">{selected.trim} · {selected.condition}</p><strong className="modal-price">{money(selected.price)}</strong><p className="modal-description">{selected.description}</p><div className="spec-grid"><div><Gauge/><span>MILEAGE</span><b>{selected.mileage}</b></div><div><Settings2/><span>TRANSMISSION</span><b>{selected.transmission}</b></div><div><Fuel/><span>FUEL</span><b>{selected.fuel}</b></div><div><MapPin/><span>LOCATION</span><b>{selected.location}</b></div></div><div className="inspection-form"><p className="eyebrow">ARRANGE A CLOSER LOOK</p><h3>Request an inspection</h3>{sent?<div className="success-panel"><Check/><div><b>Your enquiry is prepared.</b><p>{waNumber?'Continue to WhatsApp to send your request to the AYM Cars team.':'WhatsApp contact is not configured on this demo. Your details have not been sent.'}</p></div></div>:<><div className="form-row"><label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" required/></label><label>Phone / WhatsApp<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+234..." required/></label></div><div className="form-row"><label>Preferred inspection date<input type="date" value={inspectionDate} onChange={e=>setInspectionDate(e.target.value)} min={new Date().toISOString().slice(0,10)}/></label><label>Inspection preference<select value={inspectionMode} onChange={e=>setInspectionMode(e.target.value)}><option>At the showroom</option><option>Discuss a convenient location</option><option>Video walkaround first</option></select></label></div><button className="submit-enquiry" disabled={!name.trim()||!phone.trim()||selected.status!=='Available'} onClick={()=>setSent(true)}>{selected.status==='Available'?'Prepare inspection request':'Currently unavailable'} <ArrowUpRight size={17}/></button></>}{sent&&waNumber&&<a className="submit-enquiry whatsapp-submit" href={whatsappHref} target="_blank" rel="noreferrer">Continue to WhatsApp <MessageCircle size={17}/></a>}</div><p className="modal-disclaimer">Demonstration listing. Confirm specification, condition, price and availability with the AYM Cars team.</p></div></div></div>}
  </main>
}
