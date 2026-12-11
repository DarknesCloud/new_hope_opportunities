import { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import { ArrowDownRight, ArrowLeft, ArrowRight, BookOpen, Heart, Sparkles, Sun, Users, Wrench, X } from "lucide-react";
import { Dialog, DialogContent, IconButton } from "@mui/material";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { stories, categories, featuredSlugs, initiatives, storyDate, type Story, type StoryCategory } from "@/data/hopeStories";
import educationPhoto from "@/assets/photos/pillar-education.webp";
import "./hope-in-action.css";

const categoryIcons = { partnerships: Users, education: BookOpen, initiatives: Sparkles, community: Heart, faith: Sun, infrastructure: Wrench };
const sortedStories = [...stories].sort((a,b) => b.date.localeCompare(a.date));
const featured = featuredSlugs.map(slug => stories.find(s => s.slug === slug)!).filter(Boolean);
const copy = {
  es: { brand: "Hope en Acción", eyebrow: "Historias que nos unen", intro: "Personas, logros y momentos que dan vida a nuestra misión.", explore: "Explorar todas las historias", read: "Leer historia", archive: "Historias de 2026", all: "Todas", allMonths: "Todos los meses", month: "Mes", category: "Categoría", empty: "No hay historias en esta selección.", initiatives: "Iniciativas de Hope", initiativesIntro: "Proyectos que forman parte de nuestra vida institucional.", back: "Todas las historias", gallery: "Momentos del día", close: "Cerrar fotografía", missing: "Historia no disponible", photo: "Vida educativa en Hope · fotografía institucional", featured: "Historias destacadas" },
  en: { brand: "Hope in Action", eyebrow: "Stories that bring us together", intro: "People, achievements and moments that bring our mission to life.", explore: "Explore all stories", read: "Read story", archive: "Stories from 2026", all: "All", allMonths: "All months", month: "Month", category: "Category", empty: "No stories in this selection.", initiatives: "Hope initiatives", initiativesIntro: "Projects that are part of our institutional life.", back: "All stories", gallery: "Moments from the day", close: "Close photograph", missing: "Story not available", photo: "Education at Hope · institutional photograph", featured: "Featured stories" },
};
const hrefFor = (story: Story) => "/hope-in-action/" + story.slug;

function StoryCard({ story, lead = false }: { story: Story; lead?: boolean }) {
  const { language } = useLanguage();
  const t = copy[language], Icon = categoryIcons[story.category];
  const image = story.gallery?.[0];
  return <Link href={hrefFor(story)} className={"hia-card" + (lead ? " hia-card-lead" : "")}>
    {image && <img className="hia-card-image" src={image.src} alt={image.alt[language]} loading="lazy" />}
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
      <div className="hia-header">
        <div><span className="hia-kicker"><Sun size={19} aria-hidden="true" /> {t.eyebrow}</span><h2 id="hia-home-title">{t.brand}<span>.</span></h2><p>{t.intro}</p></div>
        <Link className="hia-button" href="/hope-in-action">{t.explore}<ArrowRight size={20} aria-hidden="true" /></Link>
      </div>
      <div className="hia-feature-grid">{featured.map((story,i) => <StoryCard key={story.slug} story={story} lead={i===0} />)}</div>
    </div>
  </section>;
}

export function HopeInActionPage() {
  const { language } = useLanguage();
  const t = copy[language];
  const [category,setCategory] = useState<StoryCategory | "all">("all");
  const [month,setMonth] = useState("all");
  const months = [...new Set(sortedStories.filter(s=>s.date.length>=7).map(s=>s.date.slice(0,7)))];
  const filtered = sortedStories.filter(s=>(category==="all" || category===s.category) && (month==="all" || s.date.startsWith(month)));
  useEffect(()=>{ const old=document.title; document.title=t.brand+" | New Hope Opportunities"; return ()=>{document.title=old;}; },[t.brand]);
  return <><main className="hia-root">
    <div className="hia-wrap">
      <section className="hia-hero">
        <div className="hia-hero-copy"><span className="hia-kicker"><Sun size={20} aria-hidden="true"/> {t.eyebrow}</span><h1>{t.brand}<span>.</span></h1><p>{t.intro}</p><a href="#hope-stories" className="hia-button">{t.archive}<ArrowDownRight size={20} aria-hidden="true"/></a></div>
        <figure><img src={educationPhoto} alt={t.photo}/><figcaption>{t.photo}</figcaption></figure>
      </section>
      <section id="hope-stories" className="hia-section" aria-labelledby="hia-archive-title">
        <div className="hia-header"><div><span className="hia-kicker">2026</span><h2 id="hia-archive-title">{t.archive}</h2></div><label className="hia-select">{t.month}<select value={month} onChange={e=>setMonth(e.target.value)}><option value="all">{t.allMonths}</option>{months.map(m=><option key={m} value={m}>{new Intl.DateTimeFormat(language==="es"?"es-HN":"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(m+"-01T12:00:00Z"))}</option>)}</select></label></div>
        <div className="hia-filters" role="group" aria-label={t.category}>
          <button type="button" aria-pressed={category==="all"} onClick={()=>setCategory("all")}>{t.all}</button>
          {(Object.keys(categories) as StoryCategory[]).map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{categories[c][language]}</button>)}
        </div>
        <div className="hia-archive-grid">{filtered.map(s=><StoryCard key={s.slug} story={s}/>)}</div>
        {!filtered.length && <p role="status" className="hia-empty">{t.empty}</p>}
      </section>
      <section className="hia-section hia-initiatives" aria-labelledby="hia-initiatives-title"><span className="hia-kicker"><Sparkles size={18} aria-hidden="true"/> NHO</span><h2 id="hia-initiatives-title">{t.initiatives}</h2><p>{t.initiativesIntro}</p><div className="hia-archive-grid">{initiatives.map((item,i)=><article className="hia-initiative" key={item.title.es}><span className="hia-number">0{i+1}</span><h3>{item.title[language]}</h3><p>{item.body[language]}</p>{item.slug&&<Link className="hia-read" href={"/hope-in-action/"+item.slug}>{t.read}<ArrowRight size={17} aria-hidden="true"/></Link>}</article>)}</div></section>
    </div>
  </main><Footer language={language}/></>;
}

export function HopeStoryPage() {
  const { language }=useLanguage();
  const t=copy[language];
  const [,params]=useRoute("/hope-in-action/:slug");
  const story=stories.find(s=>s.slug===params?.slug);
  const [photo,setPhoto]=useState<number|null>(null);
  useEffect(()=>{setPhoto(null);},[story?.slug]);
  useEffect(()=>{const old=document.title; document.title=(story?.title[language]??t.missing)+" | New Hope Opportunities";return ()=>{document.title=old;};},[story,language,t.missing]);
  const selected=photo===null?undefined:story?.gallery?.[photo];
  return <><main className="hia-root"><div className="hia-wrap hia-article">
    <Link href="/hope-in-action" className="hia-read"><ArrowLeft size={18} aria-hidden="true"/>{t.back}</Link>
    {story?<article>
      <header className="hia-article-header"><span className="hia-kicker">{categories[story.category][language]}</span><time dateTime={story.date}>{storyDate(story.date,language)}</time><h1>{story.title[language]}</h1><div className="hia-rule"/><p>{story.body[language]}</p></header>
      {!!story.gallery?.length&&<section aria-label={t.gallery}><h2>{t.gallery}</h2><div className="hia-gallery">{story.gallery.map((img,i)=><button type="button" key={img.src} onClick={()=>setPhoto(i)} aria-label={img.alt[language]}><img src={img.src} alt={img.alt[language]} loading="lazy"/></button>)}</div></section>}
    </article>:<h1>{t.missing}</h1>}
    <Dialog open={!!selected} onClose={()=>setPhoto(null)} maxWidth="lg" fullWidth aria-label={t.gallery}><DialogContent sx={{position:"relative",p:1,background:"#242424"}}><IconButton aria-label={t.close} onClick={()=>setPhoto(null)} sx={{position:"absolute",top:8,right:8,color:"#fff",background:"#242424"}}><X/></IconButton>{selected&&<img className="hia-modal-image" src={selected.src} alt={selected.alt[language]}/>}</DialogContent></Dialog>
  </div></main><Footer language={language}/></>;
}
