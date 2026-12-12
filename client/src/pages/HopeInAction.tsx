import { useEffect, useRef, useState } from "react";
import { Link, useRoute } from "wouter";
import { ArrowDownRight, ArrowLeft, ArrowRight, BookOpen, Camera, ChevronLeft, ChevronRight, Heart, Link2, Search, Share2, Sparkles, Sun, Users, Wrench, X } from "lucide-react";
import { Dialog, DialogContent, IconButton } from "@mui/material";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { stories, categories, featuredSlugs, initiatives, storyDate, type Story, type StoryCategory } from "@/data/hopeStories";
import "./hope-in-action.css";

const categoryIcons = { partnerships: Users, education: BookOpen, initiatives: Sparkles, community: Heart, faith: Sun, infrastructure: Wrench };
const sortedStories = [...stories].sort((a,b) => b.date.localeCompare(a.date));
// Dedicated initiatives remain accessible below the archive without duplicate cards.
const initiativeSlugs = new Set(initiatives.map(item=>item.slug));
const archiveStories = sortedStories.filter(story=>!initiativeSlugs.has(story.slug));
const archiveCategories = (Object.keys(categories) as StoryCategory[]).filter(category=>archiveStories.some(story=>story.category===category));
const graduation = stories.find(s=>s.slug==="graduations-2026");
const featured = featuredSlugs.map(slug => stories.find(s => s.slug === slug)!).filter(Boolean);
const copy = {
  es: { brand: "Hope en Acción", eyebrow: "Historias que nos unen", intro: "Personas, logros y momentos que dan vida a nuestra misión.", explore: "Explorar todas las historias", read: "Leer historia", archive: "Historias de 2026", all: "Todas", allMonths: "Todos los meses", month: "Mes", category: "Categoría", empty: "No hay historias en esta selección.", initiatives: "Iniciativas de Hope", initiativesIntro: "Proyectos que forman parte de nuestra vida institucional.", back: "Todas las historias", artwork: "Material gráfico", openArtwork: "Ver imagen completa", gallery: "Momentos del día", close: "Cerrar fotografía", missing: "Historia no disponible", photo: "Vida educativa en Hope · fotografía institucional", featured: "Historias destacadas", search: "Buscar historias", results: "historias", reset: "Limpiar filtros", previous: "Fotografía anterior", next: "Siguiente fotografía", photos: "fotografías", related: "Otras historias", yearbook: "Memoria 2026", graduationCaption: "Graduaciones 2026 · New Hope Opportunities", showPhotos: "Ver galería", share: "Compartir", copyLink: "Copiar enlace", copied: "Enlace copiado", copyError: "No se pudo copiar. Puedes copiar la dirección del navegador." },
  en: { brand: "Hope in Action", eyebrow: "Stories that bring us together", intro: "People, achievements and moments that bring our mission to life.", explore: "Explore all stories", read: "Read story", archive: "Stories from 2026", all: "All", allMonths: "All months", month: "Month", category: "Category", empty: "No stories in this selection.", initiatives: "Hope initiatives", initiativesIntro: "Projects that are part of our institutional life.", back: "All stories", artwork: "Visual materials", openArtwork: "View full image", gallery: "Moments from the day", close: "Close photograph", missing: "Story not available", photo: "Education at Hope · institutional photograph", featured: "Featured stories", search: "Search stories", results: "stories", reset: "Clear filters", previous: "Previous photograph", next: "Next photograph", photos: "photographs", related: "More stories", yearbook: "2026 in review", graduationCaption: "Graduations 2026 · New Hope Opportunities", showPhotos: "View gallery", share: "Share", copyLink: "Copy link", copied: "Link copied", copyError: "Unable to copy. You can copy the address from your browser." },
};
const hrefFor = (story: Story) => "/hope-in-action/" + story.slug;

function StoryCard({ story, lead = false }: { story: Story; lead?: boolean }) {
  const { language } = useLanguage();
  const t = copy[language], Icon = categoryIcons[story.category];
  const image = story.gallery?.[0] ?? story.artwork?.[0];
  const isArtwork = !story.gallery?.length && !!story.artwork?.length;
  return <Link href={hrefFor(story)} className={"hia-card" + (lead ? " hia-card-lead" : "")}>
    {image && <div className="hia-card-visual"><img className={"hia-card-image"+(isArtwork?" hia-card-artwork":"")+(story.slug==="westmont-college"?" hia-westmont-cover":"")} src={image.src} alt={image.alt[language]} loading="lazy" decoding="async" />{(story.gallery?.length ?? 0)>1 && <span className="hia-photo-count"><Camera size={15} aria-hidden="true"/> {story.gallery?.length} <span className="sr-only">{t.photos}</span></span>}</div>}
    {!image && <div className="hia-card-no-photo" aria-hidden="true"><Icon size={42}/><span>NHO / 2026</span></div>}
    <div className="hia-card-content">
      <div className="hia-meta"><Icon size={17} aria-hidden="true" /> {categories[story.category][language]}</div>
      <time dateTime={story.date}>{storyDate(story.date,language)}</time>
      <h3>{story.title[language]}</h3>
      <p>{story.body[language]}</p>
      <span className="hia-read">{t.read} <ArrowRight size={17} aria-hidden="true" /></span>
    </div>
  </Link>;
}

export function HopeInActionHome() {
  const { language } = useLanguage();
  const t = copy[language];
  return <section className="hia-root hia-home" aria-labelledby="hia-home-title">
    <div className="hia-wrap">
      <div className="hia-header hia-home-heading">
        <div><span className="hia-kicker"><Sun size={19} aria-hidden="true" /> {t.eyebrow}</span><h2 id="hia-home-title">{t.brand}<span>.</span></h2><p>{t.intro}</p></div>
        <Link className="hia-button" href="/hope-in-action">{t.explore}<ArrowRight size={20} aria-hidden="true" /></Link>
      </div>
      <div className="hia-edition"><span>{t.featured}</span><span>{t.yearbook}</span></div>
      <div className="hia-feature-grid">{featured.map((story,i) => <StoryCard key={story.slug} story={story} lead={i===0} />)}</div>
    </div>
  </section>;
}

export function HopeInActionPage() {
  const { language } = useLanguage();
  const t = copy[language];
  const [initial] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem("nho-hia-filters") ?? "{}") as {category?: string; month?: string; query?: string}; }
    catch { return {} as {category?: string;month?:string;query?:string}; }
  });
  const [category,setCategory] = useState<StoryCategory | "all">(() => initial.category && archiveCategories.includes(initial.category as StoryCategory) ? initial.category as StoryCategory : "all");
  const [month,setMonth] = useState(() => initial.month && archiveStories.some(s=>s.date.length>=7&&s.date.startsWith(initial.month!)) ? initial.month : "all");
  const [query,setQuery] = useState(typeof initial.query==="string" ? initial.query : "");
  useEffect(()=>{try{sessionStorage.setItem("nho-hia-filters",JSON.stringify({category,month,query}));}catch{}},[category,month,query]);
  const normalize=(value:string)=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const reset=()=>{setCategory("all");setMonth("all");setQuery("");};
  const months = [...new Set(archiveStories.filter(s=>s.date.length>=7).map(s=>s.date.slice(0,7)))];
  const filtered = archiveStories.filter(s=>(category==="all" || category===s.category) && (month==="all" || s.date.startsWith(month)) && normalize(s.title[language]+" "+s.body[language]+" "+(s.details??[]).map(d=>d[language]).join(" ")+" "+categories[s.category][language]).includes(normalize(query.trim())));
  useEffect(()=>{ const old=document.title; document.title=t.brand+" | New Hope Opportunities"; return ()=>{document.title=old;}; },[t.brand]);
  return <><main className="hia-root">
    <div className="hia-wrap">
      <section className="hia-hero">
        <div className="hia-hero-copy"><span className="hia-kicker"><Sun size={20} aria-hidden="true"/> {t.eyebrow}</span><h1>{t.brand}<span>.</span></h1><p>{t.intro}</p><a href="#hope-stories" className="hia-button">{t.archive}<ArrowDownRight size={20} aria-hidden="true"/></a></div>
        <figure className="hia-hero-photo">{graduation?.gallery?.[0] && <img src={graduation.gallery[0].src} alt={t.graduationCaption} fetchPriority="high" decoding="async"/>}<figcaption><span>{t.graduationCaption}</span><Link href="/hope-in-action/graduations-2026">{t.read} <ArrowRight size={16} aria-hidden="true"/></Link></figcaption></figure>
      </section>
      <section id="hope-stories" className="hia-section" aria-labelledby="hia-archive-title">
        <div className="hia-header"><div><span className="hia-kicker">2026</span><h2 id="hia-archive-title">{t.archive}</h2></div><label className="hia-select">{t.month}<select value={month} onChange={e=>setMonth(e.target.value)}><option value="all">{t.allMonths}</option>{months.map(m=><option key={m} value={m}>{new Intl.DateTimeFormat(language==="es"?"es-HN":"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(m+"-01T12:00:00Z"))}</option>)}</select></label></div>
        <div className="hia-search-row"><label className="hia-search"><Search size={19} aria-hidden="true"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search} aria-label={t.search}/>{query&&<button type="button" aria-label={t.reset} onClick={()=>setQuery("")}><X size={18}/></button>}</label><span className="hia-results" role="status" aria-live="polite">{filtered.length} {t.results}</span></div>
        <div className="hia-filters" role="group" aria-label={t.category}>
          <button type="button" aria-pressed={category==="all"} onClick={()=>setCategory("all")}>{t.all}</button>
          {archiveCategories.map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{categories[c][language]}</button>)}
        </div>
        <div className="hia-archive-grid">{filtered.map(s=><StoryCard key={s.slug} story={s}/>)}</div>
        {!filtered.length && <div className="hia-empty"><p>{t.empty}</p><button type="button" className="hia-read" onClick={reset}>{t.reset}</button></div>}
      </section>
      <section className="hia-section hia-initiatives" aria-labelledby="hia-initiatives-title"><span className="hia-kicker"><Sparkles size={18} aria-hidden="true"/> NHO</span><h2 id="hia-initiatives-title">{t.initiatives}</h2><p>{t.initiativesIntro}</p><div className="hia-archive-grid">{initiatives.map((item,i)=>{const project=stories.find(s=>s.slug===item.slug);const image=project?.artwork?.[0]??project?.gallery?.[0];return <article className="hia-initiative" key={item.title.es}>{image&&<img className={"hia-initiative-photo"+(project?.artwork?.length?" hia-card-artwork":"")} src={image.src} alt={image.alt[language]} loading="lazy" decoding="async"/>}<span className="hia-number">0{i+1}</span><h3>{item.title[language]}</h3><p>{item.body[language]}</p>{item.slug&&<Link className="hia-read" href={"/hope-in-action/"+item.slug}>{t.read}<ArrowRight size={17} aria-hidden="true"/></Link>}</article>})}</div></section>
    </div>
  </main><Footer language={language}/></>;
}

export function HopeStoryPage() {
  const { language }=useLanguage();
  const t=copy[language];
  const [,params]=useRoute("/hope-in-action/:slug");
  const story=stories.find(s=>s.slug===params?.slug);
  const [photo,setPhoto]=useState<number|null>(null);
  const [shareStatus,setShareStatus]=useState<"copied"|"error"|null>(null);
  useEffect(()=>setShareStatus(null),[story?.slug]);
  const copyStoryLink=async()=>{try{await navigator.clipboard.writeText(window.location.href);setShareStatus("copied");}catch{setShareStatus("error");}};
  const shareStory=async()=>{if(!story)return;try{if(navigator.share){await navigator.share({title:story.title[language],url:window.location.href});}else{await copyStoryLink();}}catch(e){if(!(e instanceof Error&&e.name==="AbortError"))await copyStoryLink();}};
  useEffect(()=>{setPhoto(null);},[story?.slug]);
  useEffect(()=>{const old=document.title; document.title=(story?.title[language]??t.missing)+" | New Hope Opportunities";return ()=>{document.title=old;};},[story,language,t.missing]);
  const selected=photo===null?undefined:story?.gallery?.[photo];
  const count=story?.gallery?.length??0;
  const touchStart=useRef<number|null>(null);
  const move=(delta:number)=>{if(count>1)setPhoto(current=>current===null?null:(current+delta+count)%count);};
  const related=story?sortedStories.filter(s=>s.slug!==story.slug&&s.category===story.category).slice(0,3):[];
  return <><main className="hia-root"><div className="hia-wrap hia-article">
    <Link href="/hope-in-action" className="hia-read"><ArrowLeft size={18} aria-hidden="true"/>{t.back}</Link>
    {story?<article>
      <header className="hia-article-header"><span className="hia-kicker">{categories[story.category][language]}</span><time dateTime={story.date}>{storyDate(story.date,language)}</time><h1>{story.title[language]}</h1><div className="hia-rule"/><p>{story.body[language]}</p><div className="hia-share-actions"><button type="button" onClick={shareStory}><Share2 size={18} aria-hidden="true"/>{t.share}</button><button type="button" onClick={copyStoryLink}><Link2 size={18} aria-hidden="true"/>{t.copyLink}</button><span role="status" aria-live="polite">{shareStatus==="copied"?t.copied:shareStatus==="error"?t.copyError:""}</span></div></header>
      {!!story.details?.length&&<div className="hia-story-details">{story.details.map((paragraph,i)=><p key={i}>{paragraph[language]}</p>)}</div>}
      {story.gallery?.[0]&&<button type="button" className="hia-article-cover" onClick={()=>setPhoto(0)} aria-label={t.showPhotos}><img src={story.gallery[0].src} alt={story.gallery[0].alt[language]} decoding="async"/><span><Camera size={19} aria-hidden="true"/> {t.showPhotos} · {count}</span></button>}
      {!!story.gallery?.length&&<section className="hia-article-gallery" aria-label={t.gallery}><div className="hia-gallery-head"><h2>{t.gallery}</h2><span>{count} {t.photos}</span></div><div className="hia-gallery">{story.gallery.map((img,i)=><button type="button" key={img.src} onClick={()=>setPhoto(i)} aria-label={img.alt[language]}><img src={img.src} alt={img.alt[language]} loading="lazy" decoding="async"/></button>)}</div></section>}
      {!!story.artwork?.length&&<section className="hia-article-gallery" aria-label={t.artwork}><h2>{t.artwork}</h2><div className="hia-artwork-grid">{story.artwork.map(item=><figure key={item.src}><a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={t.openArtwork+": "+item.alt[language]}><img src={item.src} alt={item.alt[language]} loading="lazy" decoding="async"/></a><figcaption>{item.alt[language]} <a href={item.src} target="_blank" rel="noopener noreferrer">{t.openArtwork} ↗</a></figcaption></figure>)}</div></section>}
      {!!related.length&&<section className="hia-section" aria-label={t.related}><h2>{t.related}</h2><div className="hia-related">{related.map(s=><StoryCard key={s.slug} story={s}/>)}</div></section>}
    </article>:<h1>{t.missing}</h1>}
    <Dialog open={!!selected} onClose={()=>setPhoto(null)} maxWidth="lg" fullWidth aria-label={t.gallery} onKeyDown={e=>{if(e.key==="ArrowLeft"){e.preventDefault();move(-1);}if(e.key==="ArrowRight"){e.preventDefault();move(1);}}}><DialogContent sx={{position:"relative",p:0,background:"#181818",color:"#fff"}}><div className="hia-lightbox-top"><span aria-live="polite">{photo!==null?photo+1:0} / {count}</span><IconButton aria-label={t.close} onClick={()=>setPhoto(null)} sx={{color:"#fff",minWidth:44,minHeight:44}}><X/></IconButton></div>{selected&&<div className="hia-lightbox-stage" onTouchStart={e=>{touchStart.current=e.touches[0]?.clientX??null;}} onTouchEnd={e=>{const start=touchStart.current;touchStart.current=null;const end=e.changedTouches[0]?.clientX;if(start!==null&&end!==undefined&&Math.abs(end-start)>55)move(end<start?1:-1);}}><img className="hia-modal-image" src={selected.src} alt={selected.alt[language]}/></div>}<div className="hia-lightbox-bottom"><IconButton disabled={count<2} aria-label={t.previous} onClick={()=>move(-1)} sx={{color:"#fff",minWidth:44,minHeight:44}}><ChevronLeft/></IconButton><span>{selected?.alt[language]}</span><IconButton disabled={count<2} aria-label={t.next} onClick={()=>move(1)} sx={{color:"#fff",minWidth:44,minHeight:44}}><ChevronRight/></IconButton></div></DialogContent></Dialog>
  </div></main><Footer language={language}/></>;
}
